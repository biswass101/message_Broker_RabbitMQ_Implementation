import amqp = require('amqplib');


async function sendMail() {
    try {
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await connection.createChannel();
        const exchangeName = "mail_exchange";
        const routingKeySub = "mail_routing_key_sub";
        const routingKey = "mail_routing_key";


        const message = {
            to: "rakib@sakib.com",
            from: "biswassnaeemcse@gmail.com",
            subject: "Test Email-1",
            body: "Hello, Mr. X!"
        };


        await channel.assertExchange(exchangeName, "direct", { durable: false})
        
        await channel.assertQueue("mail_queue", { durable: false});
        await channel.assertQueue("mail_queue_sub", { durable: false});

        await channel.bindQueue("mail_queue", exchangeName, routingKey);
        await channel.bindQueue("mail_queue_sub", exchangeName, routingKeySub);

        channel.publish(exchangeName, routingKeySub, Buffer.from(JSON.stringify(message)));
        console.log("Message sent to RabbitMQ:", message);

        setTimeout(() => {
            connection.close();
        }, 500);

    } catch (error) {
        console.error("Error in sending message to RabbitMQ:", error);
    }
}

sendMail();
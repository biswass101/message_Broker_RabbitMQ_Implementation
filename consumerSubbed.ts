const amqp = require('amqplib');

async function recvMail() { 
    try {
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await connection.createChannel();

        await channel.assertQueue("mail_queue_sub", { durable: false });

        channel.consume("mail_queue_sub", (msg: any) => {
            if( msg !== null ) {
                console.log('Recv message', JSON.parse(msg.content));
                channel.ack(msg);
            }
        })
    } catch (error) {
        console.error("Error in receiving message from RabbitMQ:", error);
    }
}

recvMail();
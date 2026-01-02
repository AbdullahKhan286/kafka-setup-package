const kafka = require('../config/config.js');
const consumer = kafka.consumer({ groupId: 'demo-group' });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'topic-channel-1', fromBeginning: true });
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log({
        key: message.key.toString(),
        value: message.value.toString(),
        partition,
      });
    },
  });
};

run().catch(console.error);

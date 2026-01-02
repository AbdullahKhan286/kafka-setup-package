const kafka = require('../config/config.js');
const producer = kafka.producer();

const run = async () => {
  await producer.connect();
  await producer.send({
    topic: 'topic-channel-1',
    messages: [
      { key: '1', value: 'Hello from Node.js!' , sendBy: 'Abdullah Khan'},
    ],
  });
  console.log(':--Message sent--:');
  await producer.disconnect();
};

run().catch(console.error);

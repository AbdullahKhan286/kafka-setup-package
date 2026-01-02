import Kafka from 'kafkajs';

const kafka = new Kafka({
  clientId: 'kafka-app',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092']
});

module.exports = kafka;

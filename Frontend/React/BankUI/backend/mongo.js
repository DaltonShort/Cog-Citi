// MongoDB connection utility for backend
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_ATLAS_URI;
let client;
let db;

async function connectMongo() {
  if (db) return db;
  client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  await client.connect();
  db = client.db(); // Use default DB from URI
  return db;
}

module.exports = { connectMongo };

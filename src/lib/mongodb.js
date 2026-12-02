import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise;

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!global._mongoClientPromise && uri) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect().catch((err) => {
      console.warn("MongoDB connection warning: Could not connect to MONGODB_URI. Falling back to local data store.", err.message);
      return null;
    });
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  if (uri) {
    client = new MongoClient(uri, options);
    clientPromise = client.connect().catch((err) => {
      console.warn("MongoDB production connection warning:", err.message);
      return null;
    });
  }
}

export async function getDb() {
  if (!uri || !clientPromise) {
    return null;
  }
  try {
    const connectedClient = await clientPromise;
    if (!connectedClient) return null;
    const dbName = process.env.MONGODB_DB || 'portfolio_db';
    return connectedClient.db(dbName);
  } catch (error) {
    console.warn("Error accessing MongoDB database:", error.message);
    return null;
  }
}

export default clientPromise;

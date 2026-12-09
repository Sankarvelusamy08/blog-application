/**
 * MongoDB Connection Manager using Mongoose
 * Supports standard MongoDB / MongoDB Atlas via MONGO_URI,
 * with optional in-memory MongoDB support for testing and local dev when mongod is unavailable.
 */

const mongoose = require("mongoose");
const config = require("./config");

let memoryServer = null;
let connectionPromise = null;
let activeDbMode = "disconnected";

function isLocalMongoUri(uri) {
  return /^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(uri || "");
}

async function startInMemoryMongo() {
  const { MongoMemoryServer } = require("mongodb-memory-server");
  if (!memoryServer) {
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: "blogspace" }
    });
  }
  const uri = memoryServer.getUri();
  await mongoose.connect(uri);
  activeDbMode = "mongodb-memory";
  return mongoose.connection;
}

async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = (async () => {
    try {
      if (config.USE_MEMORY_DB) {
        const conn = await startInMemoryMongo();
        console.log(`🗄️  Connected to In-Memory MongoDB (${conn.name})`);
        return conn;
      }

      try {
        await mongoose.connect(config.MONGO_URI, {
          serverSelectionTimeoutMS: 4000
        });
        activeDbMode = "mongodb";
        console.log(`🗄️  Connected to MongoDB at ${mongoose.connection.host}/${mongoose.connection.name}`);
        return mongoose.connection;
      } catch (primaryErr) {
        const canFallbackToMemory =
          config.NODE_ENV !== "production" && isLocalMongoUri(config.MONGO_URI);

        if (!canFallbackToMemory) {
          throw primaryErr;
        }

        try {
          console.warn(
            `⚠️  MongoDB not reachable at ${config.MONGO_URI} (${primaryErr.message}). Falling back to in-memory MongoDB for development.`
          );
          const conn = await startInMemoryMongo();
          console.log(`🗄️  Connected to In-Memory MongoDB (${conn.name})`);
          return conn;
        } catch (fallbackErr) {
          throw primaryErr;
        }
      }
    } finally {
      connectionPromise = null;
    }
  })();

  return connectionPromise;
}

async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  activeDbMode = "disconnected";
}

function getDatabaseStatus() {
  const stateMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting"
  };

  const readyState = mongoose.connection.readyState;
  return {
    connected: readyState === 1,
    state: stateMap[readyState] || "unknown",
    mode: readyState === 1 ? activeDbMode : "disconnected",
    host: mongoose.connection.host || null,
    database: mongoose.connection.name || null
  };
}

module.exports = {
  connectDatabase,
  disconnectDatabase,
  getDatabaseStatus
};

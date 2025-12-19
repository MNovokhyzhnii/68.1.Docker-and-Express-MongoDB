const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/mydb";

let mongoStatus = "not connected";

async function connectMongo() {
  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    await client.db().command({ ping: 1 });
    mongoStatus = "connected";
    console.log("MongoDB connected and ping OK");
  } catch (err) {
    mongoStatus = "error";
    console.error("MongoDB connection error:", err.message);
  }
}

connectMongo();

app.get("/", (req, res) => {
  res.send(`Hello! Express is running. Mongo status: ${mongoStatus}`);
});

app.get("/health", (req, res) => {
  res.json({ ok: true, mongoStatus });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

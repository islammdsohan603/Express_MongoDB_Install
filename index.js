const express = require("express");
const { MongoClient } = require("mongodb");
require("dotenv").config();
const cors = require("cors");

const app = express();
const port = process.env.PORT || 5000;
const uri = process.env.MONGO_DB_URI;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Client
const client = new MongoClient(uri);

async function run() {
  try {
    // Connect the client to the server
    await client.connect();
    console.log("MongoDB connected successfully");

    // Database & Collection (চাইলে নাম পরিবর্তন করো)
    const database = client.db("yourDatabaseName");
    const usersCollection = database.collection("users");

    // Test route
    app.get("/", (req, res) => {
      res.send("Hello World! MongoDB is connected");
    });

    // Example: Get all users
    app.get("/users", async (req, res) => {
      console.log("your users api is running now ");
    });
  } finally {
    // await client.close(); // server চলাকালীন close করবে না
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

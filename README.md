# Express.js + MongoDB Backend Setup Guide

একজন Beginner যেন Windows কম্পিউটারে একদম শুরু থেকে **Express.js +
MongoDB** backend project তৈরি, install, configure এবং run করতে
পারে---এই README সেই উদ্দেশ্যে তৈরি।

---

## 📚 এই README-তে যা থাকছে

- Node.js কী এবং কেন দরকার
- npm কী
- Express.js কী
- MongoDB কী
- MongoDB Driver কী
- Nodemon কী
- dotenv কী
- CORS কী
- Windows-এ Node.js install
- Express.js project তৈরি
- প্রয়োজনীয় package install
- `index.js` তৈরি
- `.env` তৈরি
- MongoDB Local setup
- MongoDB Atlas setup
- MongoDB-এর সাথে Express connect করা
- `package.json` scripts
- Project run করা
- API route তৈরি করা
- MongoDB database ও collection ব্যবহার
- CRUD-এর basic example
- Common errors ও solutions
- `.gitignore` setup
- Recommended project structure
- Beginner checklist

---

# 1. Express.js + MongoDB কী?

আমরা একটি backend application তৈরি করব যেখানে:

```text
Client / Frontend
       ↓
   Express.js
       ↓
 MongoDB Driver
       ↓
    MongoDB
```

### Express.js

**Express.js** হলো Node.js-এর জন্য একটি lightweight web framework।

এর মাধ্যমে আমরা:

- Server তৈরি করতে পারি
- API তৈরি করতে পারি
- GET/POST/PATCH/DELETE request handle করতে পারি
- Middleware ব্যবহার করতে পারি
- Frontend-এর সাথে backend connect করতে পারি

### MongoDB

**MongoDB** হলো একটি NoSQL database।

এখানে data সাধারণত JSON-এর মতো document আকারে সংরক্ষণ করা হয়।

উদাহরণ:

```json
{
  "name": "Sohan",
  "email": "sohan@example.com",
  "age": 22
}
```

### MongoDB Driver

Node.js থেকে MongoDB-এর সাথে যোগাযোগ করার জন্য `mongodb` package ব্যবহার
করা যায়।

```bash
npm install mongodb
```

### Nodemon

`nodemon` development-এর সময় server automatically restart করে।

আপনি code পরিবর্তন করলে বারবার:

```bash
node index.js
```

চালাতে হয় না।

### dotenv

`.env` file থেকে environment variable পড়তে `dotenv` ব্যবহার করা হয়।

যেমন:

```env
PORT=5000
MONGO_DB_URI=your_mongodb_connection_string
```

### CORS

Frontend এবং backend আলাদা origin/port-এ চললে browser-এর cross-origin
request handle করার জন্য `cors` middleware ব্যবহার করা হয়।

---

# 2. Prerequisites

এই project শুরু করার আগে আপনার কম্পিউটারে থাকতে হবে:

- Windows
- Node.js
- npm
- VS Code
- Git (recommended)
- MongoDB Local অথবা MongoDB Atlas account

---

# 3. Node.js Install

প্রথমে Node.js install করতে হবে।

Official website:

https://nodejs.org/

Node.js install করার পর **Command Prompt / PowerShell / Git Bash** খুলুন।

Version check করুন:

```bash
node -v
```

উদাহরণ:

```text
v24.x.x
```

npm check করুন:

```bash
npm -v
```

যদি version দেখায় তাহলে Node.js এবং npm ঠিকভাবে install হয়েছে।

---

# 4. Project Folder তৈরি

ধরুন আমরা `E:` drive-এ project তৈরি করব।

```bash
E:
```

তারপর:

```bash
mkdir webDeveloperToolls
cd webDeveloperToolls
```

Backend folder:

```bash
mkdir backend
cd backend
```

অথবা VS Code দিয়ে একটি folder খুলে terminal থেকে:

```bash
cd E:\webDeveloperToolls\backend
```

---

# 5. Node.js Project Initialize

Backend folder-এর ভিতরে চালান:

```bash
npm init -y
```

এতে `package.json` তৈরি হবে।

Project structure:

```text
backend/
└── package.json
```

---

# 6. Express.js Install

Express install করুন:

```bash
npm install express
```

এখন `package.json`-এ Express dependency যোগ হবে।

---

# 7. MongoDB Driver Install

MongoDB-এর Node.js driver install করুন:

```bash
npm install mongodb
```

---

# 8. dotenv Install

Environment variable ব্যবহারের জন্য:

```bash
npm install dotenv
```

---

# 9. CORS Install

Frontend থেকে backend API call করার জন্য:

```bash
npm install cors
```

---

# 10. Nodemon Install

Development dependency হিসেবে:

```bash
npm install --save-dev nodemon
```

---

# 11. সব package একসাথে Install

চাইলে শুরুতেই:

```bash
npm install express mongodb dotenv cors
```

এবং:

```bash
npm install --save-dev nodemon
```

---

# 12. Final package list

এই project-এ সাধারণত:

```text
express
mongodb
dotenv
cors
nodemon
```

ব্যবহার হবে।

তাদের কাজ:

Package কাজ

---

`express` Backend server ও API তৈরি
`mongodb` Node.js থেকে MongoDB-এর সাথে যোগাযোগ
`dotenv` `.env` থেকে secret/config পড়া
`cors` Cross-origin request handle
`nodemon` Code পরিবর্তনের পর server restart

---

# 13. index.js তৈরি

Backend folder-এর মধ্যে:

```text
backend/
├── index.js
└── package.json
```

`index.js`:

```javascript
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_DB_URI;

const client = new MongoClient(uri);

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// MongoDB connection
async function run() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully! ✅");

    app.listen(port, () => {
      console.log(`Server running on port ${port} 🚀`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

run();
```

---

# 14. এই code-এর প্রতিটি অংশ কী কাজ করে?

## `require("express")`

```javascript
const express = require("express");
```

Express package import করে।

---

## `require("cors")`

```javascript
const cors = require("cors");
```

CORS middleware import করে।

---

## MongoDB import

```javascript
const { MongoClient } = require("mongodb");
```

MongoDB-এর Node.js driver থেকে `MongoClient` নেওয়া হচ্ছে।

---

## dotenv

```javascript
require("dotenv").config();
```

`.env` file-এর variables `process.env`-এর মাধ্যমে ব্যবহারযোগ্য করে।

---

## Express application

সঠিক:

```javascript
const app = express();
```

ভুল:

```javascript
const app = express.json();
```

`express.json()` application তৈরি করে না। এটি JSON request body parse
করার middleware।

---

# 15. Environment Variable

Port এবং MongoDB connection string code-এর মধ্যে সরাসরি না রেখে `.env`
file ব্যবহার করা ভালো।

Backend folder:

```text
backend/
├── .env
├── index.js
└── package.json
```

`.env`:

```env
PORT=5000
MONGO_DB_URI=mongodb://127.0.0.1:27017
```

MongoDB Atlas ব্যবহার করলে:

```env
PORT=5000
MONGO_DB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/
```

**নিজের username/password অন্য কারও সাথে share করবেন না।**

---

# 16. `.gitignore` তৈরি করুন

Project root-এ `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
```

কারণ `.env`-এ database password বা secret থাকতে পারে।

---

# 17. `.env.example`

Team বা GitHub-এর জন্য একটি example file রাখা ভালো:

```text
.env.example
```

এর ভিতরে:

```env
PORT=5000
MONGO_DB_URI=your_mongodb_connection_string
```

এখানে আসল password রাখবেন না।

---

# 18. MongoDB Local বনাম MongoDB Atlas

MongoDB ব্যবহারের দুটি সাধারণ উপায়:

### Option 1 --- MongoDB Local

নিজের computer-এ MongoDB Server install করে database চালানো।

Connection:

```text
mongodb://127.0.0.1:27017
```

### Option 2 --- MongoDB Atlas

Cloud-এ MongoDB database ব্যবহার করা।

Connection সাধারণত:

```text
mongodb+srv://...
```

**Beginner-এর জন্য MongoDB Atlas দিয়ে শুরু করাও সহজ**, কারণ database server
আলাদাভাবে নিজের PC-তে চালাতে হয় না।

---

# 19. MongoDB Local Setup

MongoDB Community Server install করার আগে official MongoDB website
ব্যবহার করুন:

https://www.mongodb.com/try/download/community

Windows installer দিয়ে MongoDB install করুন।

Installation-এর সময় MongoDB service হিসেবে চালু রাখার option থাকলে সেটি
রাখা সুবিধাজনক।

তারপর MongoDB Compass install করতে পারেন:

https://www.mongodb.com/products/tools/compass

Compass হলো MongoDB-এর graphical interface।

---

# 20. Local MongoDB Connection Test

`.env`:

```env
MONGO_DB_URI=mongodb://127.0.0.1:27017
```

তারপর:

```bash
npm run dev
```

সফল হলে:

```text
MongoDB connected successfully! ✅
Server running on port 5000 🚀
```

---

# 21. MongoDB Atlas Setup

MongoDB Atlas ব্যবহার করতে:

1.  MongoDB Atlas account তৈরি করুন
2.  একটি Project তৈরি করুন
3.  একটি Database/Cluster তৈরি করুন
4.  Database user তৈরি করুন
5.  Network Access-এ আপনার IP allow করুন
6.  Connect → Drivers নির্বাচন করুন
7.  Node.js connection string copy করুন
8.  `.env`-এ connection string রাখুন

Example:

```env
MONGO_DB_URI=mongodb+srv://username:password@cluster.mongodb.net/
```

### গুরুত্বপূর্ণ

Password-এ বিশেষ character থাকলে connection string encoding-এর প্রয়োজন
হতে পারে।

এবং `.env` কখনো GitHub-এ push করবেন না।

---

# 22. MongoDB Database এবং Collection

MongoDB-তে সাধারণ ধারণাটি:

```text
MongoDB Server
    ↓
Database
    ↓
Collection
    ↓
Document
```

উদাহরণ:

```text
myDatabase
    ↓
users
    ↓
{
  "name": "Sohan",
  "email": "sohan@example.com"
}
```

SQL-এর সাথে তুলনা করলে:

SQL MongoDB

---

Database Database
Table Collection
Row Document
Column Field

---

# 23. Database ও Collection ব্যবহার

MongoDB connection হওয়ার পরে:

```javascript
const database = client.db("myDatabase");
const usersCollection = database.collection("users");
```

এখানে:

```text
myDatabase
```

হলো database।

আর:

```text
users
```

হলো collection।

---

# 24. User Insert করা

Example:

```javascript
app.post("/users", async (req, res) => {
  try {
    const database = client.db("myDatabase");
    const usersCollection = database.collection("users");

    const user = req.body;

    const result = await usersCollection.insertOne(user);

    res.status(201).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Failed to create user",
      error: error.message,
    });
  }
});
```

Frontend/Postman থেকে:

```json
{
  "name": "Sohan",
  "email": "sohan@example.com"
}
```

---

# 25. সব User Get করা

```javascript
app.get("/users", async (req, res) => {
  try {
    const database = client.db("myDatabase");
    const usersCollection = database.collection("users");

    const users = await usersCollection.find().toArray();

    res.send(users);
  } catch (error) {
    res.status(500).send({
      message: "Failed to get users",
      error: error.message,
    });
  }
});
```

Browser/Postman:

```text
GET http://localhost:5000/users
```

---

# 26. একটি User Get করা

MongoDB-এর `_id` ব্যবহার করতে `ObjectId` import করা যায়:

```javascript
const { MongoClient, ObjectId } = require("mongodb");
```

তারপর:

```javascript
app.get("/users/:id", async (req, res) => {
  try {
    const database = client.db("myDatabase");
    const usersCollection = database.collection("users");

    const id = req.params.id;

    const user = await usersCollection.findOne({
      _id: new ObjectId(id),
    });

    res.send(user);
  } catch (error) {
    res.status(500).send({
      message: "Failed to get user",
      error: error.message,
    });
  }
});
```

---

# 27. User Update করা

```javascript
app.patch("/users/:id", async (req, res) => {
  try {
    const database = client.db("myDatabase");
    const usersCollection = database.collection("users");

    const id = req.params.id;

    const result = await usersCollection.updateOne(
      {
        _id: new ObjectId(id),
      },
      {
        $set: req.body,
      },
    );

    res.send(result);
  } catch (error) {
    res.status(500).send({
      message: "Failed to update user",
      error: error.message,
    });
  }
});
```

---

# 28. User Delete করা

```javascript
app.delete("/users/:id", async (req, res) => {
  try {
    const database = client.db("myDatabase");
    const usersCollection = database.collection("users");

    const id = req.params.id;

    const result = await usersCollection.deleteOne({
      _id: new ObjectId(id),
    });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      message: "Failed to delete user",
      error: error.message,
    });
  }
});
```

---

# 29. CRUD কী?

CRUD মানে:

Operation HTTP Method MongoDB Method

---

Create POST `insertOne()`
Read GET `find()`, `findOne()`
Update PATCH/PUT `updateOne()`
Delete DELETE `deleteOne()`

Backend development-এর সবচেয়ে গুরুত্বপূর্ণ basic conceptগুলোর একটি হলো CRUD।

---

# 30. package.json Scripts

`package.json`:

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  }
}
```

Development:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

---

# 31. Nodemon কীভাবে কাজ করে?

Without Nodemon:

```bash
node index.js
```

Code পরিবর্তনের পর আবার command দিতে হয়।

With Nodemon:

```bash
npm run dev
```

Code save করলে:

```text
[nodemon] restarting due to changes...
[nodemon] starting `node index.js`
```

automatically server restart হবে।

---

# 32. API Test করার Tools

API test করার জন্য ব্যবহার করতে পারেন:

- Postman
- Thunder Client
- Insomnia
- Browser (GET request-এর জন্য)

উদাহরণ:

```text
GET http://localhost:5000/
```

Response:

```text
Hello World!
```

---

# 33. Complete Beginner Project

Recommended initial structure:

```text
backend/
│
├── node_modules/
│
├── .env
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

Project বড় হলে:

```text
backend/
│
├── node_modules/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── services/
│   ├── config/
│   └── index.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

Beginner হিসেবে প্রথমে single `index.js` দিয়ে concept বুঝে পরে folder
structure ব্যবহার করা সহজ।

---

# 34. Common Errors

## Error 1: `nodmon is not recognized`

ভুল:

```bash
nodmon index.js
```

সঠিক:

```bash
npx nodemon index.js
```

অথবা:

```bash
npm run dev
```

---

## Error 2: `npm nodemon index.js`

ভুল:

```bash
npm nodemon index.js
```

সঠিক:

```bash
npx nodemon index.js
```

---

## Error 3: `npm run nodemon`

যদি:

```text
Missing script: "nodemon"
```

দেখায়, তাহলে `package.json`-এ script নেই।

ব্যবহার করুন:

```json
"scripts": {
  "dev": "nodemon index.js"
}
```

তারপর:

```bash
npm run dev
```

---

# 35. Error: `app.get is not a function`

ভুল:

```javascript
const app = express.json();
```

সঠিক:

```javascript
const app = express();
```

তারপর:

```javascript
app.use(express.json());
```

---

# 36. Error: `Cannot find module 'mongodb'`

যদি দেখেন:

```text
Error: Cannot find module 'mongodb'
```

তাহলে backend folder-এর ভিতরে:

```bash
npm install mongodb
```

তারপর:

```bash
npm run dev
```

---

# 37. Error: `Cannot find module 'express'`

চালান:

```bash
npm install express
```

---

# 38. Error: `Cannot find module 'dotenv'`

চালান:

```bash
npm install dotenv
```

---

# 39. Error: `Cannot find module 'cors'`

চালান:

```bash
npm install cors
```

---

# 40. MongoDB Connection Failed

যদি:

```text
MongoDB connection failed
```

দেখেন, এগুলো check করুন:

### Local MongoDB

MongoDB service চলছে কি না।

Connection string:

```env
MONGO_DB_URI=mongodb://127.0.0.1:27017
```

### Atlas

Check করুন:

- Username
- Password
- Cluster URL
- Database user
- Network Access
- Connection string

---

# 41. Port Check

`.env`:

```env
PORT=5000
```

তারপর:

```text
http://localhost:5000
```

Browser-এ খুলুন।

Response:

```text
Hello World!
```

---

# 42. গুরুত্বপূর্ণ Security Rules

### কখনো GitHub-এ push করবেন না:

```text
.env
```

কারণ এতে থাকতে পারে:

```text
MongoDB username
MongoDB password
JWT secret
API keys
Stripe secret
Email password
```

`.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
```

---

# 43. GitHub-এ Push করার আগে Check

চালান:

```bash
git status
```

নিশ্চিত করুন:

```text
.env
```

Git tracking-এ নেই।

যদি `.env` accidentally GitHub-এ push হয়ে যায়, শুধু file delete করলেই
যথেষ্ট নয়। Secret/password পরিবর্তন বা rotate করাও প্রয়োজন।

---

# 44. Beginner Installation Checklist

একদম শুরু থেকে এই order follow করুন:

### Step 1

Node.js install:

```bash
node -v
npm -v
```

### Step 2

Project:

```bash
mkdir backend
cd backend
npm init -y
```

### Step 3

Packages:

```bash
npm install express mongodb dotenv cors
```

### Step 4

Nodemon:

```bash
npm install --save-dev nodemon
```

### Step 5

Files:

```text
index.js
.env
.gitignore
```

### Step 6

`.env`:

```env
PORT=5000
MONGO_DB_URI=your_connection_string
```

### Step 7

`package.json`:

```json
"scripts": {
  "dev": "nodemon index.js",
  "start": "node index.js"
}
```

### Step 8

Server:

```bash
npm run dev
```

### Step 9

Browser:

```text
http://localhost:5000
```

### Step 10

Expected:

```text
Hello World!
```

---

# 45. Quick Start

যারা already Node.js জানেন, তাদের জন্য:

```bash
mkdir backend
cd backend

npm init -y

npm install express mongodb dotenv cors

npm install --save-dev nodemon
```

`package.json`:

```json
"scripts": {
  "dev": "nodemon index.js",
  "start": "node index.js"
}
```

`.env`:

```env
PORT=5000
MONGO_DB_URI=mongodb://127.0.0.1:27017
```

`index.js`:

```javascript
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_DB_URI;

const client = new MongoClient(uri);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

async function run() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully! ✅");

    app.listen(port, () => {
      console.log(`Server running on port ${port} 🚀`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

run();
```

Run:

```bash
npm run dev
```

---

# 46. Final Architecture

একটি সাধারণ Express + MongoDB backend-এর flow:

```text
                    FRONTEND
                       │
                       │ HTTP Request
                       ▼
              ┌─────────────────┐
              │   Express.js    │
              │     Server      │
              └────────┬────────┘
                       │
                  Middleware
                       │
                       ▼
                Route / API
                       │
                       ▼
              MongoDB Node Driver
                       │
                       ▼
              ┌─────────────────┐
              │     MongoDB     │
              │    Database     │
              └─────────────────┘
```

---

# 47. Beginner Learning Roadmap

এই setup শেষ করার পর এই order-এ শেখা ভালো:

```text
1. JavaScript Basics
       ↓
2. Node.js
       ↓
3. Express.js
       ↓
4. HTTP Methods
       ↓
5. REST API
       ↓
6. MongoDB
       ↓
7. CRUD
       ↓
8. Middleware
       ↓
9. Authentication
       ↓
10. JWT
       ↓
11. Validation
       ↓
12. Error Handling
       ↓
13. MVC / Clean Architecture
       ↓
14. Deployment
```

---

# 48. Important Commands Cheat Sheet

### Check Node

```bash
node -v
```

### Check npm

```bash
npm -v
```

### Initialize project

```bash
npm init -y
```

### Install Express

```bash
npm install express
```

### Install MongoDB

```bash
npm install mongodb
```

### Install dotenv

```bash
npm install dotenv
```

### Install CORS

```bash
npm install cors
```

### Install Nodemon

```bash
npm install --save-dev nodemon
```

### Run with Node

```bash
node index.js
```

### Run with Nodemon

```bash
npx nodemon index.js
```

### Run development script

```bash
npm run dev
```

### Stop server

```text
Ctrl + C
```

---

# 49. Frequently Asked Questions

## Express কি database?

না।

Express হলো backend web framework।

MongoDB হলো database।

---

## Node.js কি Express?

না।

Node.js হলো JavaScript runtime।

Express হলো Node.js-এর উপর তৈরি web framework।

---

## MongoDB কি Node.js-এর অংশ?

না।

MongoDB আলাদা database system।

Node.js থেকে MongoDB ব্যবহার করার জন্য `mongodb` package ব্যবহার করা যায়।

---

## Nodemon কি production dependency?

সাধারণত না।

Development-এর জন্য:

```bash
npm install --save-dev nodemon
```

---

## `.env` কেন ব্যবহার করব?

Configuration এবং secret value source code থেকে আলাদা রাখতে।

যেমন:

```env
PORT=5000
MONGO_DB_URI=...
```

---

# 50. Final Goal

এই README follow করার পর একজন beginner যেন:

- Node.js install করতে পারে
- Express project তৈরি করতে পারে
- Express server চালাতে পারে
- MongoDB install/connect করতে পারে
- MongoDB Atlas ব্যবহার করতে পারে
- `.env` configure করতে পারে
- Nodemon ব্যবহার করতে পারে
- API route তৈরি করতে পারে
- MongoDB CRUD করতে পারে
- GitHub-এর জন্য `.gitignore` configure করতে পারে
- Common error নিজে troubleshoot করতে পারে

এই documentation-এর মূল উদ্দেশ্য হলো **copy-paste না করে একজন beginner যেন
প্রতিটি component কেন ব্যবহার করা হচ্ছে সেটাও বুঝতে পারে।**

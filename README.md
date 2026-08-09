# Express.js + MongoDB Backend Setup Guide (Beginner Friendly)

এই গাইডটি সম্পূর্ণ বিগিনারদের জন্য তৈরি করা হয়েছে।  
আপনি যদি একেবারে নতুন হন, তাহলেও ধাপে ধাপে ফলো করলে আপনার কম্পিউটারে Express.js + MongoDB প্রজেক্ট সেটআপ করতে পারবেন।

---

## ১. প্রয়োজনীয় সফটওয়্যার ইনস্টল করুন

### ১.১ Node.js ইনস্টল করুন

1. [https://nodejs.org](https://nodejs.org) এ যান
2. **LTS** ভার্সন ডাউনলোড করুন
3. ইনস্টল করার পর টার্মিনাল/CMD খুলে চেক করুন:

```bash
node -v
npm -v
```

দুটোই ভার্সন নাম্বার দেখালে ইনস্টল সফল হয়েছে।

---

### ১.২ MongoDB ইনস্টল করুন (Local)

#### Windows:
1. [MongoDB Community Server](https://www.mongodb.com/try/download/community) থেকে ডাউনলোড করুন
2. ইনস্টল করার সময় **"Install MongoDB as a Service"** অপশনটি সিলেক্ট রাখুন
3. ইনস্টল শেষে MongoDB Compass (GUI) অপশনাল হিসেবে ইনস্টল করতে পারেন

#### macOS (Homebrew দিয়ে):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install mongodb
sudo systemctl start mongod
sudo systemctl enable mongod
```

চেক করার জন্য:
```bash
mongosh
```
MongoDB shell খুললে ইনস্টল সফল।

> **বিকল্প:** Local MongoDB ইনস্টল না করে [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud) ব্যবহার করতে পারেন। ফ্রি টয়ার আছে।

---

## ২. প্রজেক্ট ফোল্ডার তৈরি ও সেটআপ

1. আপনার পছন্দের জায়গায় একটি ফোল্ডার তৈরি করুন (উদাহরণ: `backend`)
2. টার্মিনাল খুলে সেই ফোল্ডারে যান:

```bash
cd backend
```

3. Node.js প্রজেক্ট ইনিশিয়ালাইজ করুন:

```bash
npm init -y
```

এতে `package.json` ফাইল তৈরি হবে।

---

## ৩. প্রয়োজনীয় প্যাকেজ ইনস্টল করুন

টার্মিনালে নিচের কমান্ডগুলো রান করুন:

```bash
npm install express mongodb dotenv cors
npm install --save-dev nodemon
```

### প্রতিটি প্যাকেজের কাজ:

| প্যাকেজ     | কাজ                                      |
|-------------|------------------------------------------|
| `express`   | ওয়েব সার্ভার তৈরি করার ফ্রেমওয়ার্ক      |
| `mongodb`   | MongoDB-এর সাথে কানেক্ট করার অফিসিয়াল ড্রাইভার |
| `dotenv`    | `.env` ফাইল থেকে গোপন তথ্য লোড করে      |
| `cors`      | ফ্রন্টএন্ড থেকে API কল করার অনুমতি দেয়  |
| `nodemon`   | কোড পরিবর্তন হলে সার্ভার অটো রিস্টার্ট করে (ডেভেলপমেন্টের জন্য) |

---

## ৪. প্রজেক্ট স্ট্রাকচার

আপনার ফোল্ডার এমন দেখাবে:

```
backend/
├── node_modules/
├── .env
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

---

## ৫. `.env` ফাইল তৈরি করুন

প্রজেক্ট রুটে `.env` নামে একটি ফাইল তৈরি করুন এবং নিচের মতো লিখুন:

```env
PORT=5000
MONGO_DB_URI=mongodb://localhost:27017
```

### MongoDB Atlas ব্যবহার করলে:
1. Atlas-এ প্রজেক্ট তৈরি করুন
2. Database User তৈরি করুন
3. Network Access-এ `0.0.0.0/0` অ্যাড করুন (ডেভেলপমেন্টের জন্য)
4. Connection String কপি করে `.env`-এ রাখুন:

```env
PORT=5000
MONGO_DB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

---

## ৬. `.gitignore` ফাইল তৈরি করুন

প্রজেক্ট রুটে `.gitignore` ফাইল তৈরি করে নিচের লাইনগুলো দিন:

```
node_modules/
.env
.DS_Store
```

এতে `node_modules` এবং `.env` ফাইল Git-এ আপলোড হবে না।

---

## ৭. `index.js` ফাইল লিখুন

প্রজেক্ট রুটে `index.js` ফাইল তৈরি করে নিচের কোডটি পেস্ট করুন:

```js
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

// MongoDB Client তৈরি
const client = new MongoClient(uri);

async function run() {
  try {
    // MongoDB-তে কানেক্ট করা
    await client.connect();
    console.log("✅ MongoDB connected successfully");

    // Database ও Collection সিলেক্ট করা
    const database = client.db("myDatabase");          // Database-এর নাম
    const usersCollection = database.collection("users"); // Collection-এর নাম

    // ========== Routes ==========

    // Home route
    app.get("/", (req, res) => {
      res.send("Hello World! Server is running & MongoDB is connected");
    });

    // সব ইউজার দেখার জন্য
    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    // নতুন ইউজার যোগ করার জন্য
    app.post("/users", async (req, res) => {
      const user = req.body;
      const result = await usersCollection.insertOne(user);
      res.send(result);
    });

  } finally {
    // সার্ভার চলাকালীন client.close() করবেন না
  }
}

run().catch(console.dir);

// সার্ভার চালু করা
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});
```

---

## ৮. `package.json`-এ Script যোগ করুন

`package.json` ফাইল খুলে `"scripts"` অংশে নিচের মতো করুন:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

---

## ৯. সার্ভার চালু করুন

টার্মিনালে লিখুন:

```bash
npm run dev
```

সফল হলে দেখাবে:

```
🚀 Server is running on port 5000
✅ MongoDB connected successfully
```

এখন ব্রাউজারে যান: [http://localhost:5000](http://localhost:5000)

---

## ১০. কোডের প্রতিটি অংশের ব্যাখ্যা

| কোড | অর্থ |
|-----|------|
| `require("express")` | Express লাইব্রেরি ইমপোর্ট করা |
| `const app = express()` | Express অ্যাপ তৈরি করা |
| `app.use(cors())` | অন্য ডোমেইন থেকে API কল করার অনুমতি |
| `app.use(express.json())` | JSON ডেটা রিসিভ করার জন্য |
| `new MongoClient(uri)` | MongoDB-এর সাথে কানেকশন তৈরি |
| `client.connect()` | আসলে কানেক্ট করা |
| `client.db("name")` | কোন ডাটাবেস ব্যবহার করবে |
| `collection("name")` | কোন কালেকশন (টেবিলের মতো) ব্যবহার করবে |
| `app.get()` | GET রিকোয়েস্ট হ্যান্ডল করা |
| `app.post()` | POST রিকোয়েস্ট হ্যান্ডল করা |
| `app.listen()` | সার্ভার চালু করা |

---

## ১১. সাধারণ সমস্যা ও সমাধান

| সমস্যা | কারণ | সমাধান |
|--------|------|--------|
| `app.get is not a function` | `const app = express.json()` লিখেছেন | `const app = express()` লিখুন |
| MongoDB connect হচ্ছে না | URI ভুল বা MongoDB চালু নেই | `.env` চেক করুন + MongoDB সার্ভিস চালু আছে কিনা দেখুন |
| `Cannot find module` | প্যাকেজ ইনস্টল হয়নি | `npm install` আবার রান করুন |
| Port already in use | অন্য প্রোগ্রাম একই পোর্ট ব্যবহার করছে | `.env`-এ অন্য পোর্ট দিন (যেমন 5001) |

---

## ১২. পরবর্তী ধাপ (শেখার জন্য)

- CRUD অপারেশন সম্পূর্ণ শিখুন (Create, Read, Update, Delete)
- Authentication (JWT) যোগ করুন
- Error Handling মিডলওয়্যার বানান
- Route আলাদা ফাইলে ভাগ করুন
- Environment variable-কে আরও সিকিউর রাখুন

---

## সাহায্যের জন্য

কোনো ধাপে আটকে গেলে স্ক্রিনশটসহ জিজ্ঞাসা করুন।  
শুভ কোডিং! 🚀

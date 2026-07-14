const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// MongoDB connection URL (local MongoDB server and database name = wanderlust)
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// Connecting to the MongoDB database
main()
  .then(() => {
    console.log("connected to DB"); // If connection is successful
  })
  .catch((err) => {
    console.log(err); // If there is an error while connecting
  });

// Async function to connect with MongoDB using mongoose
async function main() {
  await mongoose.connect(MONGO_URL); // Connecting to the database
}

const initDB = async ()=>{
   await Listing.deleteMany({});
    initData.data = initData.data.map((obj) =>({...obj, owner:"6894804a0a7b323126c9238a"}));
    await Listing.insertMany(initData.data);
    console.log("Data Was initialized");
}

initDB();
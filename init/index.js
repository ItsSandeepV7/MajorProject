const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("connected to db");
})
.catch((err) => {
    console.log(err);
});

async function main() {
  await mongoose.connect(MONGO_URL);

}

const initDB = async () =>{
    await Listing.deleteMany({});//pahle sara urana data delte kar rhe hai
    initData.data=initData.data.map((obj)=>({...obj, owner:"694c3a3e6aeab5136d693b9a"}));

    await Listing.insertMany(initData.data);
    console.log("data was initialised");
}

initDB();// yaha se call kar rhe hai, initDB() func ko
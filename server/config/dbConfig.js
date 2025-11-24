const mongoose = require("mongoose");
require("dotenv").config() 

async function dbConnect() {
  await mongoose.connect(process.env.DB_CONN_STR);
}

module.exports = dbConnect


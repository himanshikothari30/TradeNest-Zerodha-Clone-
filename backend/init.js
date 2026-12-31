
const mongoose = require("mongoose");
require("dotenv").config();

const { HoldingsModel } = require("./model/HoldingsModel");

const holdings = [
  { name: "BHARTIARTL", qty: 10, avg: 1250, price: 1350, net: "8.00%", day: "1.20%" },
  { name: "HDFCBANK", qty: 15, avg: 1500, price: 1600, net: "6.67%", day: "0.50%" },
  { name: "HINDUNILVR", qty: 10, avg: 2400, price: 2500, net: "4.17%", day: "0.80%" },
  { name: "INFY", qty: 20, avg: 1400, price: 1555, net: "11.07%", day: "1.60%" },
  { name: "ITC", qty: 25, avg: 400, price: 430, net: "7.50%", day: "0.40%" },
  { name: "KPITTECH", qty: 10, avg: 250, price: 266, net: "6.40%", day: "3.54%" },
  { name: "M&M", qty: 10, avg: 750, price: 780, net: "4.00%", day: "-0.01%" },
  { name: "RELIANCE", qty: 10, avg: 2000, price: 2112, net: "5.60%", day: "1.44%" },
  { name: "SBIN", qty: 20, avg: 750, price: 800, net: "6.67%", day: "0.70%" },
  { name: "SGBMAY29", qty: 5, avg: 6000, price: 6500, net: "8.33%", day: "0.30%" },
  { name: "TATAPOWER", qty: 15, avg: 350, price: 400, net: "14.29%", day: "1.10%" },
  { name: "TCS", qty: 10, avg: 3000, price: 3195, net: "6.50%", day: "-0.25%" },
  { name: "WIPRO", qty: 20, avg: 550, price: 578, net: "5.09%", day: "0.32%" }
];

async function init() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    await HoldingsModel.deleteMany({});
    await HoldingsModel.insertMany(holdings);

    console.log("13 holdings inserted successfully!");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

init();

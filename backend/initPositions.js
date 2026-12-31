const mongoose = require("mongoose");
require("dotenv").config();

const { PositionsModel } = require("./model/PositionsModel");

const positions = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "-1.24%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 312.35,
    price: 315.55,
    net: "1.02%",
    day: "0.50%",
    isLoss: false,
  },
];

async function initPositions() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    await PositionsModel.deleteMany({});
    await PositionsModel.insertMany(positions);

    console.log("2 positions inserted successfully!");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

initPositions();
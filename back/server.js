import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import express from "express";
import mongoDb from "./config/db.js";
import cors from "cors";
import { User } from "./model/User.js";
import { Order } from "./model/Order.js";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/user", async (req, res, next) => {
  try {
    console.log(req.body);
    const createUser = await User.create(req.body);
    console.log("createUser", createUser);
    res.send({ message: "user created", createUser });
  } catch (error) {
    next(error);
  }
});

app.post("/order", async (req, res, next) => {
  try {
    const orderData = {
      product: "mobile",
      price: 10000,
      userId: "6b2031a38eb545a8849fec63",
    };
    const createOrder = await Order.create(orderData);
    console.log("createOrder", createOrder);
    res.send({ message: "user created", createOrder });
  } catch (error) {
    next(error);
  }
});

// get all order
app.get("/order", async (req, res, next) => {
  try {
    const getOrders = await Order.find().populate("userId", "name email");
    console.log("getOrders", getOrders);
    res.send({ message: "order get", getOrders });
  } catch (error) {
    next(error);
  }
});

// all order of one user
app.get("/user/:userId/orders", async (req, res, next) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId,
    }).populate("userId");

    console.log("orders", orders);
    res.send({ orders });
  } catch (error) {
    next(error);
  }
});

// one user all order
app.get("/user/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("orders");
    console.log("user", user);
    res.send({ user });
  } catch (error) {
    next(error);
  }
});

// common middelware for error handling
app.use((err, req, res, next) => {
  console.log("err", err);
  res.status(500).send({ message: "something went wrong", err });
});

const runServer = async () => {
  try {
    await mongoDb();
    app.listen(3000, () => {
      console.log("app are listen on 3000 port");
    });
  } catch (error) {
    console.log("failed to connect Mongo DB", error);
  }
};

runServer();

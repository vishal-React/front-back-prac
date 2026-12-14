import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import express from "express";
import mongoDb from "./config/db.js";
import cors from "cors";
import { User } from "./model/User.js";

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

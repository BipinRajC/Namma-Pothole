import "dotenv/config";
import { putObject } from "./utils/s3Connection.js";
import { connectToMongoDB, newComplaint } from "./utils/mongoConnection.js";
import {
  connectToRedis,
  setSession,
  getSession,
} from "./utils/redisConnection.js";
import express from "express";

const app = express();

app.get("/redisTest", async (req, res) => {
  const sessionId = req.query.sessionId;
  const session = await getSession(sessionId);
  if (session) {
    return res.json({ session, message: "Session Found" });
  }

  const sessionData = { language: "Kannada", state: 0 };
  if (!setSession(sessionId, sessionData)) {
    return res.json({ error: "Failed to set session" });
  } else {
    return res.json({ session: sessiondata, message: "new session set" });
  }
});

async function startServer() {
  await connectToMongoDB();
  await connectToRedis();
  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });

  // const url = await putObject("test-image.jpeg", "test-image.jpeg");
  // const complaint = {
  //   phoneNumber: "1234567890",
  //   latitude: 12.9716,
  //   longitude: 77.5946,
  //   imageUrl: url,
  // };
  // const createdComplaint = await newComplaint(complaint);
  // console.log(createdComplaint);
}

startServer();

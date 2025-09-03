import "dotenv/config";
import { putObject } from "./utils/s3Connection.js";
import { connectToMongoDB, newComplaint } from "./utils/mongoConnection.js";

async function main() {
  await connectToMongoDB();

  const url = await putObject("test-image.jpeg", "test-image.jpeg");
  const complaint = {
    phoneNumber: "1234567890",
    latitude: 12.9716,
    longitude: 77.5946,
    imageUrl: url,
  };
  const createdComplaint = await newComplaint(complaint);
  console.log(createdComplaint);
}

main();

import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import fs from "fs";
import "dotenv/config";

const s3Client = new S3Client({
  region: process.env.AWS_S3_BUCKET_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});

async function getObjectURL(key) {
  const command = new GetObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: key,
  });

  const url = getSignedUrl(s3Client, command);
  return url;
}

async function putObject(fileName, filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET,
    Key: fileName,
    Body: fileBuffer,
    ContentType: "image/jpeg",
  });

  try {
    const response = await s3Client.send(command);
    console.log(response);

    const url = await getObjectURL(fileName);
    return url;
  } catch (err) {
    console.log("Error", err);
    return "FAILED";
  }
}

async function main() {
  const url = await putObject("test-image.jpeg", "test-image.jpeg");
  console.log(url);
}

main();

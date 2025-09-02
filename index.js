import "dotenv/config";
import { putObject } from "./utils/s3Connection.js";

async function main() {
  const url = await putObject("test-image.jpeg", "test-image.jpeg");
  console.log(url);
}

main();

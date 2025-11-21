import dotenv from "dotenv";
dotenv.config();

// loading environment values
export const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
export const PORT = process.env.PORT || 5000;

if (!GITHUB_TOKEN) {
  console.error("Missing GITHUB_TOKEN in .env");
  process.exit(1);
}

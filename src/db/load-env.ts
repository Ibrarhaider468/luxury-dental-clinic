import { config } from "dotenv";
import { resolve } from "path";

// Next.js uses .env.local; standalone scripts must load it explicitly.
config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

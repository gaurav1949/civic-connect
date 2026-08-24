import pg from "pg"
import dotenv from "dotenv"
dotenv.config()
export const pool=new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "civic_connect",
  password: "postgres",
  port: 5432,
})
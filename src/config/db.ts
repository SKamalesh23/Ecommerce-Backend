import { Pool } from "pg";

class Database {
  private static instance: Pool;

  static getInstance(): Pool {
    // console.log("Connecting to the database...");
    // console.log("DB_HOST:", process.env.DB_HOST);
    // console.log("DB_NAME:", process.env.DB_NAME);   
    if (!Database.instance) {
      Database.instance = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT),
      });
    }
    return Database.instance;
  }
}

export default Database;
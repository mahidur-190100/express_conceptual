// pool createtion for connection database


import { Pool } from "pg";

import config from ".";


export const pool = new Pool({
    connectionString: config.connection_string,
})

export const initDB = async()=>{
    try {
        await pool.query(
            // create schema 
     `
     CREATE TABLE IF NOT EXISTS users(
     id SERIAL PRIMARY KEY,
     name VARCHAR(100) NOT NULL,
     email VARCHAR(150) UNIQUE NOT NULL,
     password VARCHAR(255) NOT NULL,
     role VARCHAR(25) CHECK (role IN('admin','member')) DEFAULT 'member'

     );
    `
        )
        
    } catch (error) {
        
    }
}
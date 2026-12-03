// const express = require('express');
// const app = express()
// const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)


// })


import express from "express";
import cors from "cors"
import authRouter from "./modules/auth/auth.router";
import { loginRouter } from "./modules/login/login.route";
import bookRouter from "./modules/books/book.route";

const app = express()

//cors apply

app.use(cors({origin: "http://localhost:3000"}))
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res)=>{
    res.send({
        success: true,
        message:"Server connect"
    })
} )

app.use("/api/auth",authRouter);
app.use("/api/auth",loginRouter)
app.use("/api/auth",bookRouter);

export default app;
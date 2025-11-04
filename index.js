// const express = require('express');
import express from 'express';
// const database = require('./config/db');
// import database from "./config/db.js";
import userRouter from './routers/userRouter.js';
import productRouter from './routers/productRouter.js';
import adminRouter from './routers/adminRoute.js';
import orderRouter from "./routers/orderRouter.js";
import cors from 'cors';

import dotenv from 'dotenv';
dotenv.config();
const app = express();
const port = 3000;

// app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Mount user router under /api/users
app.use('/api/users', userRouter);

//PRODUCT ROUTER
app.use('/api/products', productRouter);

// admin router
app.use('/api/admin', adminRouter);

// order router
 app.use('/api/orders', orderRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

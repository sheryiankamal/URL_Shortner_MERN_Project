import express from 'express';
const app =express();

import cookieParser from 'cookie-parser';
import cors from 'cors'

import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import connect from './src/config/db.js';
connect();

import shortUrl from './src/routes/shortUrl.route.js'
import authRoute from './src/routes/auth.route.js';
import userRoute from './src/routes/user.route.js';
import { redirectFromShortUrl } from './src/controller/shortUrl.controller.js';
import { attachUser } from './src/utils/attachUser.js';

const corsOptions = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials : true,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(attachUser);

app.use('/api/create',shortUrl);
app.use('/api/auth',authRoute);
app.use('/api/user',userRoute);
app.get('/:id',redirectFromShortUrl);


app.listen(3000);
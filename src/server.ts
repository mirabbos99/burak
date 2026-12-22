// Architectural pattern: MVC , DI , MVP

// MVC = MODEL VIEW CONTROLLER

// Design pattern: Middleware , Decotar

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose'
mongoose.connect(process.env.MONGO_URL as string, {})
.then(data => {
    console.log('MongoDB connection succed');
    const PORT = process.env.PORT ?? 3003;
})
.catch(err => console.log('ERROR on connection on MongoDB', err))
// console.log("PORT:",process.env.PORT)
// console.log("MONGO_URL:",process.env.MONGO_URL)
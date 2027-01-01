// Architectural pattern: MVC , DI , MVP

// MVC = MODEL VIEW CONTROLLER

// Design pattern: Middleware , Decotar

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose'
import app from "./app";

mongoose.connect(process.env.MONGO_URL as string, {})
.then(data => {
    console.log('MongoDB connection succed');
    const PORT = process.env.PORT ?? 3003; 
    app.listen(PORT, function() {
        console.info(`The serves is runnig succefully on portt: ${PORT}`);
        console.info(`Admin project on http://localhost:${PORT}/admin \n`)
    })
})
.catch(err => console.log('ERROR on connection on MongoDB', err))
// console.log("PORT:",process.env.PORT)
// console.log("MONGO_URL:",process.env.MONGO_URL)
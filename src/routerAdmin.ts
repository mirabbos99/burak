 import express from 'express';
const routerAdmin = express.Router();
import restaurantController from './controllers/restaurant.controller';
// Restaurant Controller
routerAdmin.get('/',restaurantController.goHome);

routerAdmin
.get('/login',restaurantController.getLogin)
.post('/login/process',restaurantController.processLogin);

routerAdmin.get
('/signup',restaurantController.getSignup)
.post("/signup",restaurantController.processSignup);


// Product Controller
// User Controller

export default routerAdmin;   
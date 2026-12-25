 import express,{Request, Response} from 'express';
import  {T} from '../libs /types/common';

const memberController: T = {};
memberController.goHome = ( req: Request, res: Response) ={
    try{
        res.send('Home Page');
    }
    catch(error){
        console.log("Error,goHome:",error)
    }
};
memberController.getLogin = ( req: Request, res: Response) ={
    try{
        res.send('Login Page');
    }
    catch(error){
        console.log("Error,Login Page'",error)
    }
};
memberController.getSignup = ( req: Request, res: Response) ={
    try{
       res.send('Signup Page');
    }
    catch(error){
        console.log("Error,Signup Page:",error)
    }
};
export default memberController;
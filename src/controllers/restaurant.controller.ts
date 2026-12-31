 import express,{Request, Response} from 'express';
import  { T } from '../libs/types/common';
import MemberService from "../models/Member.service";
import { loginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";
const restaurantController: T = {};
restaurantController.goHome = ( req: Request, res: Response) =>{
    try{
        console.log("goHome")
        res.send('Home Page');
    }
    catch(error){
        console.log("Error,goHome:",error)
    }
};

restaurantController.getSignup = ( req: Request, res: Response) =>{
    try{
        console.log("getSignup")
       res.send('Signup Page');
    }
    catch(error){
        console.log("Error,Signup Page:",error)
    }
};
   
restaurantController.getLogin = ( req: Request, res: Response) =>{
    try{
        console.log("getLogin")
        res.send('Login Page');
    }
    catch(error){
        console.log("Error,Login Page'",error)
    }
};


restaurantController.processSignup = async ( req: Request, res: Response) =>{
    try{
        
        console.log("processSignup")
        console.log("req.body:",req.body);
        const newMember: MemberInput = req.body;
        newMember.memberType = MemberType.RESTAURANT;

        const memberService = new MemberService();
        const result = await memberService.processSignup(newMember); 
       // TODO: SESSIONS integration
        res.send(result);
    }
    catch(error){
        console.log("Error,processSignup:",error)
        res.send(error);
    }
};

restaurantController.processLogin = async ( req: Request, res: Response) =>{
    try{
        
        console.log("processLogin");
        console.log("req.body:",req.body)
        const input: loginInput = req.body;

        const memberService = new MemberService();
        const result = await memberService.processLogin(input);
       // TODO: SESSIONS integration
        res.send(result);
    }
    catch(error){
        console.log("Error,processLogin:",error)
        res.send(error)
    }
};



export default restaurantController;
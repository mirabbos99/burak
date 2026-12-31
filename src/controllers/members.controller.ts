 import express,{Request, Response} from 'express';
import  {T} from '../libs/types/common';
import MemberService from '../models/Member.service';
import { loginInput, Member, MemberInput } from '../libs/types/member';
import Errors from '../libs/Error';

const memberService = new MemberService();

//React
const memberController: T = {};



memberController.signup = async ( req: Request, res: Response) =>{
    try{
        
        console.log("signup")
        console.log("req.body:",req.body);
        const input: MemberInput = req.body,
         result: Member = await memberService.signup(input); 
        res.json({member: result });
        // TODO: TOKENS AUTHENTICATION
    }
    catch(error){
        console.log("Error,signup:",error)
        if(error instanceof Errors) res.status(error.code).json(error);
        else res.status(Errors.standard.code).json(Errors.standard);
        // res.json({member: result });

    }
};

memberController.login = async ( req: Request, res: Response) =>{
    try{
        
        console.log("login");
        console.log("req.body:",req.body)
        const input: loginInput = req.body,
         result = await memberService.login(input);

      res.json({member: result });
       // TODO: TOKENS AUTHENTICATION
    }catch(error){
        console.log("Error,login:",error)
        if(error instanceof Errors) res.status(error.code).json(error);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

export default memberController;
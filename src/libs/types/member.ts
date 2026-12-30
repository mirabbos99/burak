import { MemberStatus, MemberType } from "../enums/member.enum";
import { ObjectId } from "mongoose";

export interface Member {
    _id: ObjectId;
    memberType: MemberType;
    MemberStatus​: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPassword?: string;
    memberAdress?: string;
    memberDesc?: string;
    memberimage?: string;
    memberPoints: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface MemberInput {
    memberType?: MemberType;
    MemberStatus?​: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPassword: string;
    memberAdress?: string;
    memberDesc?: string;
    memberimage?: string;
    memberPoints?: number;

}

export interface loginInput {
    memberNick: string;
    memberPassword: string;
    
}
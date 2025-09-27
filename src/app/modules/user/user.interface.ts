import { Types } from "mongoose";

export interface IPreviousPasswords {
  password: string;
  createdAt: Date;
}

export interface IUser {
  email: string;
  password: string;
  name: string;
  profileImage: string;
  address: string;
  number: string;
  role: string;
  previousPasswords: IPreviousPasswords[];
  status: boolean;
}

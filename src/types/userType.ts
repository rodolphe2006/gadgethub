import { Timestamp } from "firebase/firestore";

export type UserType = {
  id: string;
  role: "admin" | "user";
  name: string;
  phone: string;
  createdAt: Timestamp;
};

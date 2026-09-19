import { Timestamp } from "firebase/firestore";

export type UserType = {
  id: string;
  role: "admin" | "customer";
  name: string | null;
  phone: string | null;
  createdAt: Timestamp;
};

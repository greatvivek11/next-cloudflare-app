import { getRequestContext } from "@cloudflare/next-on-pages";
import { drizzle } from 'drizzle-orm/d1';
import { users } from "../../db/schema";

export interface User {
    id: number,
    name: string
    email: string
}

export const GetUsers = async () => {
    const db = drizzle(getRequestContext().env.MY_DB);
    const result = await db.select().from(users).all();
    return result;
}
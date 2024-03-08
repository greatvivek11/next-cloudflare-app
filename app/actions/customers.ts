import { getRequestContext } from "@cloudflare/next-on-pages";
import { drizzle } from 'drizzle-orm/d1';
import { customers } from "../../db/schema";

export interface Customer {
    CustomerId: number,
    CompanyName: string
    ContactName: string
}

export const GetCustomers = async () => {
    const db = drizzle(getRequestContext().env.MY_DB);
    const result = await db.select().from(customers).all();
    return result;
}
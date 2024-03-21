'use server'
import { getRequestContext } from "@cloudflare/next-on-pages";
import { eq, like } from "drizzle-orm";
import { drizzle } from 'drizzle-orm/d1';
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { customers, customers_dev } from "../../db/schema";
import { Cookie_AddedCustomerResponse, Route_Customers } from "../constants";
import { Customer } from "./model";
import { SetCookie } from "./state";

export interface ActionResponse{
    success: boolean,
    message: string
}

const customers_table_schema = process.env.ENV === 'development' ? customers_dev : customers;

export const GetCustomers = async (keyword?: string) => {
    const db = drizzle(getRequestContext().env.MY_DB);
    try {
        if(keyword) {
            const result = await db.select().from(customers).where(like(customers.ContactName, `%${keyword}%`));
            return result as unknown as Customer[];
        }
        const result = await db.select().from(customers_table_schema).all();
        return result as unknown as Customer[];   
    } catch (error) {
        console.error(error);
    }
}

export const AddCustomer = async (formData: FormData) => {
    const schema = z.object({
        CompanyName: z.string().min(1),
        ContactName: z.string().min(1),
    });
    const parse = schema.safeParse({
        CompanyName: formData.get('CompanyName'),
        ContactName: formData.get('ContactName')
    });
    let response: ActionResponse = {message:"Failed to parse customer", success: false};
    if (!parse.success) {
        return response;
    }

    const data = parse.data;
    const db = drizzle(getRequestContext().env.MY_DB);

    try {
        await db.insert(customers_table_schema)
            .values({
                CompanyName: data.CompanyName,
                ContactName: data.ContactName
            }).run();

        revalidatePath(Route_Customers);

        response = {success: true, message: `Added customer ${data.ContactName}`};
        return response;
    } 
    catch (e) {
        response = {success: false, message: "Failed to add customer"}
        return response;
    }
    finally{
        SetCookie(Cookie_AddedCustomerResponse, JSON.stringify(response));
    }
}

export const UpdateCustomer = async (formData: FormData) => {
    const schema = z.object({
        CustomerId: z.number().min(1).max(2147483647),
        CompanyName: z.string().min(1),
        ContactName: z.string().min(1),
    });
    const parse = schema.safeParse(
        {
            CustomerId: parseInt(formData.get('CustomerId')?.toString()!) as number,
            CompanyName: formData.get('CompanyName'),
            ContactName: formData.get('ContactName')
        }
    );

    if (!parse.success) {
        console.log(parse.error);
        return { message: "Failed to parse customer" };
    }

    const data = parse.data;
    const db = drizzle(getRequestContext().env.MY_DB);

    try {
        await db.update(customers_table_schema)
            .set({
                CompanyName: data.CompanyName,
                ContactName: data.ContactName
            })
            .where(eq(customers.CustomerId, data.CustomerId as number))
            .run();
        revalidatePath(Route_Customers);
        return { message: `Updated customer ${data.ContactName}` };
    } catch (e) {
        console.error(e);
        return { message: "Failed to update customer" };
    }
}

export const DeleteCustomer = async (formData: FormData) => {
    const schema = z.object({
        CustomerId: z.number().min(1).max(2147483647),
    });
    const parse = schema.safeParse({
        CustomerId: parseInt(formData.get('CustomerId')?.toString()!) as number,
    });

    if (!parse.success) {
        return { message: "Failed to parse customer" };
    }

    const data = parse.data;
    const db = drizzle(getRequestContext().env.MY_DB);

    try {
        await db.delete(customers_table_schema)
            .where(eq(customers.CustomerId, data.CustomerId as number))
            .run();
        revalidatePath(Route_Customers);
        return { message: `Deleted customer ${data.CustomerId}` };
    } catch (e) {
        return { message: "Failed to delete customer" };
    }
}
'use server';
import { db } from '@/db/db';
import { Customers } from '@/db/schema';
import { eq, like } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { Route_Customers } from '../../app/constants';
import type { Customer } from './Customer';

export interface ActionResponse {
  success: boolean;
  message?: string;
}

export const GetCustomers = async (keyword?: string): Promise<Customer[] | undefined> => {
  const start = Date.now();
  try {
    if (keyword) {
      return await db
        .select()
        .from(Customers)
        .where(like(Customers.ContactName, `%${keyword}%`));
    }
    const customers = await db.select().from(Customers).all();
    console.log(`GetCustomers-DB took ${Date.now() - start}ms`);
    return customers;
  } catch (error) {
    console.error(error);
    return undefined;
  } finally {
    console.log(`GetCustomers took ${Date.now() - start}ms`);
  }
};

export const AddCustomer = async (prevState: unknown, formData: FormData): Promise<ActionResponse> => {
  const zschema = z.object({
    CompanyName: z.string().min(1),
    ContactName: z.string().min(1),
  });
  const parse = zschema.safeParse({
    CompanyName: formData.get('CompanyName'),
    ContactName: formData.get('ContactName'),
  });
  if (!parse.success) return { message: 'Failed to parse customer payload', success: false };
  const data = parse.data;
  const start = Date.now();
  try {
    const exists = await db.query.Customers.findFirst({
      columns: { CustomerId: true },
      where: eq(Customers.CompanyName, data.CompanyName),
    });

    if (exists) return { success: false, message: 'Customer already exists' };

    await db
      .insert(Customers)
      .values({
        CompanyName: data.CompanyName,
        ContactName: data.ContactName,
      })
      .run();
    console.log(`AddCustomer-DB took ${Date.now() - start}ms`);
    revalidatePath(Route_Customers);
    return { success: true, message: `Added customer ${data.ContactName}` };
  } catch (e) {
    console.error(e);
    return { success: false, message: `Failed to add customer in DB - ${e}` };
  } finally {
    console.log(`AddCustomer took ${Date.now() - start}ms`);
  }
};

export const UpdateCustomer = async (customer: Customer): Promise<ActionResponse> => {
  const zschema = z.object({
    CustomerId: z.number().min(1).max(2147483647),
    CompanyName: z.string().min(1),
    ContactName: z.string().min(1),
  });
  const parse = zschema.safeParse({
    CustomerId: customer.CustomerId,
    CompanyName: customer.CompanyName,
    ContactName: customer.ContactName,
  });
  if (!parse.success) {
    console.log(parse.error);
    return { success: false, message: 'Failed to parse customer' };
  }
  const data = parse.data;
  const start = Date.now();
  try {
    await db
      .update(Customers)
      .set({
        CompanyName: data.CompanyName,
        ContactName: data.ContactName,
      })
      .where(eq(Customers.CustomerId, data.CustomerId as number))
      .run();
    console.log(`UpdateCustomer-DB took ${Date.now() - start}ms`);
    revalidatePath(Route_Customers);
    return { success: true, message: `Updated customer ${data.ContactName}` };
  } catch (e) {
    console.error(e);
    return { success: false, message: 'Failed to update customer' };
  } finally {
    console.log(`UpdateCustomer took ${Date.now() - start}ms`);
  }
};

export const DeleteCustomer = async (customerId: number): Promise<ActionResponse> => {
  const zschema = z.object({
    CustomerId: z.number().min(1).max(2147483647),
  });
  const parse = zschema.safeParse({
    CustomerId: customerId,
  });
  if (!parse.success) {
    return { success: false, message: 'Failed to parse customer' };
  }
  const data = parse.data;
  const start = Date.now();
  try {
    await db
      .delete(Customers)
      .where(eq(Customers.CustomerId, data.CustomerId as number))
      .run();
    console.log(`DeleteCustomer-DB took ${Date.now() - start}ms`);
    revalidatePath(Route_Customers);
    return { success: true, message: `Deleted customer ${data.CustomerId}` };
  } catch (e) {
    console.error(e);
    return { success: false, message: 'Failed to delete customer' };
  } finally {
    console.log(`DeleteCustomer took ${Date.now() - start}ms`);
  }
};

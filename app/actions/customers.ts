import { getRequestContext } from "@cloudflare/next-on-pages";

export interface Customer {
    CustomerId: number,
    CompanyName: string
    ContactName: string
}

export const GetCustomers = async () => {
    const {results} =  await getRequestContext().env.MY_DB
        .prepare("SELECT * FROM Customers")
        .all();
        return results;
}

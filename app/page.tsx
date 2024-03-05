export const runtime = "edge"
import { Customer, GetCustomers } from "./actions/customers";

export default async function Home() {
  const customers = await GetCustomers() as unknown as Customer[];

  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl mb-4">My Cloudflare NextJs App</h1>
        <ul>
          {customers?.map((customer) => {
            return <li key={customer.CustomerId}>{customer.CompanyName}</li>
          })}
        </ul>
      </div>
    </>
  );
}

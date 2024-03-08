import { Customer, GetCustomers } from "./actions/customers";
import { GetUsers, User } from "./actions/users";

export const runtime = "edge";

export default async function Home() {

  const customers = await GetCustomers() as unknown as Customer[];
  const users = await GetUsers() as unknown as User[];

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-3xl my-4">My Cloudflare NextJs App</h1>
        <div className="flex flex-row">
          <div className="flex flex-col items-center p-4">
            <h2 className="text-2xl p-2">Customers</h2>
            <table about="customers">
              <thead>
                <tr>
                   <th className="px-2">CustomerId</th>
                   <th className="px-2">CompanyName</th>
                   <th className="px-2">ContactName</th>
                </tr>
              </thead>
              <tbody>
                {customers?.map((customer) =>
                  <tr key={customer.CustomerId}>
                     <td className="px-2">{customer.CustomerId}</td>
                     <td className="px-2">{customer.CompanyName}</td>
                     <td className="px-2">{customer.ContactName}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div style={{ borderLeft: '1px solid black', height: '300px' }}></div>
          <div className="flex flex-col items-center p-4">
            <h2 className="text-2xl p-2">Users</h2>
            <table about="users">
              <thead>
                <tr>
                   <th className="px-2">UserId</th>
                   <th className="px-2">UserName</th>
                   <th className="px-2">Email</th>
                </tr>
              </thead>
              <tbody>
                {users?.map((user) =>
                  <tr key={user.id}>
                     <td className="px-2">{user.id}</td>
                     <td className="px-2">{user.name}</td>
                     <td className="px-2">{user.email}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

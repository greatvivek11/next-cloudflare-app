import React from 'react'
import { GetUsers, User } from '../actions/users';
import Link from 'next/link';

export const runtime = "edge";

const Users = async () => {
  const users = await GetUsers() as unknown as User[];

  return (
    <>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 m-4 rounded float-right'><Link href={"/"}>Home</Link></button>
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
    </>
  )
}

export default Users
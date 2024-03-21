import Link from "next/link";

export default async function Home() {
  return (
    <div className="h-full flex flex-col justify-center items-center">
      {process.env.ENV}
      <h1>My Cloudflare NextJs App</h1>
      <Link href={"/customers"} className="text-xl text-white hover:underline hover:text-black">Customers</Link>
      <Link href={"/users"} className="text-xl text-white hover:underline hover:text-black">Users</Link>
    </div>
  );
}

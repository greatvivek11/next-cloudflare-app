import { getEnvValue } from '@/lib/env';
import Link from 'next/link';
import { Route_Customers } from './constants';

export default async function Home() {
  return (
    <div className="h-full flex flex-col container justify-center items-center">
      <p className="text-sm fixed bottom-4 right-4">
        {getEnvValue('ENV')} - {getEnvValue('VERSION')}
      </p>
      <h1>My Cloudflare NextJs App</h1>
      <Link href={Route_Customers} className="text-xl">
        Customers
      </Link>
    </div>
  );
}

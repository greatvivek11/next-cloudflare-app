import { GetCustomers } from '@/app/actions/customers';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const results = await GetCustomers();
  return NextResponse.json(results);
}

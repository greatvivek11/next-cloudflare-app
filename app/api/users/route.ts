import { GetUsers } from '@/app/actions/users';
import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const results = await GetUsers();
  return NextResponse.json(results);
}

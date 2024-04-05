import 'dotenv/config';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { db } from './db';
import { Customers, Users } from './schema';

const customers = [
  { CompanyName: 'Test Company 1', ContactName: 'Test Contact 1' },
  { CompanyName: 'Test Company 2', ContactName: 'Test Contact 2' },
  { CompanyName: 'Test Company 3', ContactName: 'Test Contact 3' },
  { CompanyName: 'Test Company 4', ContactName: 'Test Contact 4' },
];

const users = [
  { name: 'Test Name 1', email: 'xyz@gmail.com' },
  { name: 'Test Name 2', email: 'abc@gmail.com' },
  { name: 'Test Name 3', email: 'pqr@gmail.com' },
  { name: 'Test Name 4', email: 'mno@gmail.com' },
];

(() => {
  migrate(db, { migrationsFolder: './drizzle' }).then(async () => {
    await db.insert(Customers).values(customers).run();
    await db.insert(Users).values(users).run();
  });
})();

import 'dotenv/config';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { db } from './db';
import { Customers, Users } from './schema';
import { eq } from 'drizzle-orm';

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

const seedDB = async () => {
  for (const customer of customers) {
    const exists = await db.query.Customers.findFirst({
      columns: { CustomerId: true },
      where: eq(Customers.CompanyName, customer.CompanyName),
    });
    if (exists) continue;
    await db.insert(Customers).values(customer).run();
  }
  for (const user of users) {
    const exists = await db.query.Users.findFirst({
      columns: { id: true },
      where: eq(Users.name, user.name),
    });
    if (exists) continue;
    await db.insert(Users).values(user).run();
  }
};

const migrations = () => {
  migrate(db, { migrationsFolder: './drizzle' }).then(async () => await seedDB());
};

migrations();

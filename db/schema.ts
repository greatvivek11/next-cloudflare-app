import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const Users = sqliteTable('users', {
  id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
  name: text('name').notNull(),
  email: text('email').unique(),
});

export const Customers = sqliteTable('customers', {
  CustomerId: integer('CustomerId', { mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
  CompanyName: text('CompanyName').notNull().unique(),
  ContactName: text('ContactName'),
});

export type InsertUser = typeof Users.$inferInsert;
export type SelectUser = typeof Users.$inferSelect;

export type InsertCustomers = typeof Customers.$inferInsert;
export type SelectCustomers = typeof Customers.$inferSelect;

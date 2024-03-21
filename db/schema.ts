import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable('users', {
    id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
    name: text('name').notNull(),
    email: text('email').unique(),
});

export const customers = sqliteTable('customers', {
    CustomerId: integer('CustomerId', { mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
    CompanyName: text('CompanyName').notNull().unique(),
    ContactName: text('ContactName'),
});

export const customers_dev = sqliteTable('customers_dev', {
    CustomerId: integer('CustomerId', { mode: 'number' }).primaryKey({ autoIncrement: true }).notNull(),
    CompanyName: text('CompanyName').notNull().unique(),
    ContactName: text('ContactName'),
});
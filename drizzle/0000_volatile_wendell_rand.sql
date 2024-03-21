DROP TABLE IF EXISTS `customers`;
CREATE TABLE IF NOT EXISTS `customers` (
	`CustomerId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`CompanyName` text NOT NULL,
	`ContactName` text
);
--> statement-breakpoint
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `customers_CompanyName_unique` ON `customers` (`CompanyName`);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `users_email_unique` ON `users` (`email`);
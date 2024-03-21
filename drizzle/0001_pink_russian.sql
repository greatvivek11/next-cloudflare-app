CREATE TABLE IF NOT EXISTS `customers_dev` (
	`CustomerId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`CompanyName` text NOT NULL,
	`ContactName` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `customers_dev_CompanyName_unique` ON `customers_dev` (`CompanyName`);
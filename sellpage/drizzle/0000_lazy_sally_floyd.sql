CREATE TABLE `early_access_signups` (
	`id` text PRIMARY KEY NOT NULL,
	`full_name` text NOT NULL,
	`contact` text NOT NULL,
	`normalized_contact` text NOT NULL,
	`business_name` text NOT NULL,
	`business_model` text NOT NULL,
	`branch_count` integer NOT NULL,
	`daily_orders` text NOT NULL,
	`telegram_username` text,
	`consent` integer DEFAULT true NOT NULL,
	`source` text DEFAULT 'unknown' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `early_access_contact_unique` ON `early_access_signups` (`normalized_contact`);--> statement-breakpoint
CREATE INDEX `early_access_created_at_idx` ON `early_access_signups` (`created_at`);
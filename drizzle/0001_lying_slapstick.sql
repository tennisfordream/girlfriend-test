CREATE TABLE `test_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`run_id` int NOT NULL,
	`test_name` varchar(255) NOT NULL,
	`companion_name` varchar(255) NOT NULL,
	`status` varchar(10) NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`duration` int NOT NULL,
	`details` text,
	`error_message` text,
	`screenshot_url` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `test_results_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`total_tests` int NOT NULL,
	`passed` int NOT NULL,
	`failed` int NOT NULL,
	`total_duration` int NOT NULL,
	`success` boolean NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `test_runs_id` PRIMARY KEY(`id`)
);

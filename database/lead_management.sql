-- Adminer 5.3.0 MySQL 8.4.3 dump

SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `lead_statuses`;
CREATE TABLE `lead_statuses` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `lead_statuses` (`id`, `name`, `is_active`, `created_at`, `updated_at`) VALUES
(1,	'New',	1,	'2026-12-22 12:39:01',	'2026-12-23 12:26:14'),
(2,	'Contacted',	1,	'2026-12-22 12:39:01',	'2026-12-22 12:39:01'),
(3,	'Interested',	1,	'2026-12-22 12:39:01',	'2026-12-22 12:39:01'),
(4,	'Follow-up',	1,	'2026-12-22 12:39:01',	'2026-12-23 12:25:35'),
(5,	'Converted',	0,	'2026-12-22 12:39:01',	'2026-12-23 12:31:26'),
(6,	'Not Interested',	0,	'2026-12-22 12:39:01',	'2026-12-23 12:29:16'),
(9,	'Test-1',	0,	'2026-12-23 16:50:46',	'2026-12-23 16:50:55');

DROP TABLE IF EXISTS `lead_updates`;
CREATE TABLE `lead_updates` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `lead_id` int unsigned NOT NULL,
  `status_id` int unsigned NOT NULL,
  `message` text COLLATE utf8mb4_general_ci,
  `next_interaction_date` date DEFAULT NULL,
  `created_by` int unsigned NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `lead_id` (`lead_id`),
  KEY `status_id` (`status_id`),
  KEY `created_by` (`created_by`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `lead_updates` (`id`, `lead_id`, `status_id`, `message`, `next_interaction_date`, `created_by`, `created_at`, `updated_at`) VALUES
(1,	1,	2,	'Called the client',	'2026-12-25',	1,	'2026-12-22 15:48:06',	'2026-12-22 15:48:06'),
(2,	15,	5,	'Test-1',	'0000-00-00',	1,	'2026-12-23 07:47:39',	'2026-12-23 07:47:39'),
(3,	15,	1,	'Test-2',	'2026-12-30',	1,	'2026-12-23 07:48:30',	'2026-12-23 07:48:30'),
(4,	15,	4,	'Test-3',	'2026-12-31',	1,	'2026-12-23 07:48:54',	'2026-12-23 07:48:54'),
(5,	15,	6,	'test-4',	'2026-12-31',	1,	'2026-12-23 07:53:03',	'2026-12-23 07:53:03'),
(6,	18,	4,	'test-5',	'2026-12-31',	2,	'2026-12-23 08:03:32',	'2026-12-23 08:03:32'),
(7,	21,	4,	'test-6\r\n',	'2026-12-26',	1,	'2026-12-23 15:25:15',	'2026-12-23 15:25:15'),
(10,	36,	5,	'test-7',	'2026-12-26',	3,	'2026-12-23 16:42:09',	'2026-12-23 16:42:09');

DROP TABLE IF EXISTS `leads`;
CREATE TABLE `leads` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `country_code` varchar(10) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_general_ci NOT NULL,
  `status_id` int unsigned NOT NULL,
  `created_by` int unsigned NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `country_code_phone` (`country_code`,`phone`),
  KEY `status_id` (`status_id`),
  KEY `created_by` (`created_by`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `leads` (`id`, `name`, `country_code`, `phone`, `status_id`, `created_by`, `created_at`, `updated_at`) VALUES
(1,	'Vishal KUmar',	'+91',	'9876543210',	2,	1,	'2026-12-22 15:43:50',	'2026-12-22 15:48:06'),
(2,	'TEST-1',	'+91',	'9879879879',	1,	1,	'2026-12-23 07:13:36',	'2026-12-23 07:13:36'),
(3,	'Test-2',	'+91',	'9898989898',	3,	1,	'2026-12-23 07:14:37',	'2026-12-23 07:14:37'),
(4,	'Test-3',	'+91',	'9898989891',	3,	1,	'2026-12-23 07:14:37',	'2026-12-23 07:14:37'),
(5,	'Test-4',	'+91',	'9898989899',	3,	1,	'2026-12-23 07:14:37',	'2026-12-23 07:14:37'),
(6,	'Test-5',	'+91',	'9893989891',	3,	1,	'2026-12-23 07:14:37',	'2026-12-23 07:14:37'),
(7,	'Test-6',	'+91',	'9893989892',	3,	1,	'2026-12-23 07:14:37',	'2026-12-23 07:14:37'),
(12,	'Test-7',	'+91',	'9879877899',	4,	1,	'2026-12-23 07:18:34',	'2026-12-23 07:18:34'),
(13,	'Test-8',	'+91',	'0980980989',	5,	1,	'2026-12-23 07:18:54',	'2026-12-23 07:18:54'),
(14,	'test-9',	'+91',	'8766788767',	5,	1,	'2026-12-23 07:19:14',	'2026-12-23 07:19:14'),
(15,	'test-10',	'+91',	'6758678567',	6,	1,	'2026-12-23 07:19:39',	'2026-12-23 07:53:03'),
(17,	'test-11',	'+91',	'8787878778',	5,	1,	'2026-12-23 08:00:44',	'2026-12-23 08:01:22'),
(18,	'user-test-1',	'+91',	'8765567887',	4,	2,	'2026-12-23 08:03:03',	'2026-12-23 08:03:32'),
(20,	'user-2-test-2',	'+91',	'9870987098',	1,	2,	'2026-12-23 08:52:01',	'2026-12-23 08:52:16'),
(21,	'csv-user-2-test-2',	'91',	'9810987098',	4,	1,	'2026-12-23 09:10:58',	'2026-12-23 15:25:31'),
(22,	'csv-user-lead',	'91',	'6563657676',	1,	1,	'2026-12-23 09:10:58',	'2026-12-23 09:10:58'),
(23,	'csv-user-test-1',	'91',	'8764567887',	4,	1,	'2026-12-23 09:10:58',	'2026-12-23 09:10:58'),
(24,	'csv-test-11',	'91',	'8787578778',	5,	1,	'2026-12-23 09:10:58',	'2026-12-23 09:10:58'),
(25,	'csv-test-10',	'91',	'6758678567',	6,	1,	'2026-12-23 09:10:58',	'2026-12-23 09:10:58'),
(26,	'test-n-1',	'+91',	'7657675776',	2,	1,	'2026-12-23 15:25:57',	'2026-12-23 15:25:57'),
(27,	'test-2',	'+91',	'8675867864',	3,	1,	'2026-12-23 15:39:09',	'2026-12-23 15:39:09'),
(28,	'test-33',	'+91',	'9999911111',	2,	1,	'2026-12-23 15:40:38',	'2026-12-23 15:40:38'),
(31,	'csv-user-2-test-2',	'91',	'9811987098',	1,	1,	'2026-12-23 16:02:29',	'2026-12-23 16:02:29'),
(32,	'csv-user-2-test-2',	'91',	'9819987098',	1,	1,	'2026-12-23 16:03:03',	'2026-12-23 16:03:03'),
(33,	'csv-user-lead',	'91',	'6568757676',	1,	1,	'2026-12-23 16:03:03',	'2026-12-23 16:03:03');

DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `version` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `class` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `group` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `namespace` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `time` int NOT NULL,
  `batch` int unsigned NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `migrations` (`id`, `version`, `class`, `group`, `namespace`, `time`, `batch`) VALUES
(1,	'2026-12-22-122340',	'App\\Database\\Migrations\\CreateUserTable',	'default',	'App',	1797942634,	1),
(2,	'2026-12-22-122430',	'App\\Database\\Migrations\\CreateLeadStatusesTable',	'default',	'App',	1797942634,	1),
(3,	'2026-12-22-122547',	'App\\Database\\Migrations\\CreateLeadsTable',	'default',	'App',	1797942634,	1),
(4,	'2026-12-22-122656',	'App\\Database\\Migrations\\CreateLeadUpdatesTable',	'default',	'App',	1797942634,	1);

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `role` enum('admin','user') COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'user',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `is_active`, `created_at`, `updated_at`) VALUES
(1,	'Admin User',	'admin@example.com',	'$2y$10$l.Oz1Ehe6ceYy8jXOcI1x.9db92g4vfoBaWpn4s0l.Tnt/93ZuG2i',	'admin',	1,	'2026-12-22 12:39:01',	'2026-12-22 12:39:01'),
(2,	'Test User',	'user@example.com',	'$2y$10$Z5PmNVrcetbWBxwECFQsJu5Vp60Dwx9u6y/.qhyYXxSaEyI6Z.BDi',	'user',	0,	'2026-12-22 12:39:01',	'2026-12-23 12:44:28'),
(3,	'USER-2',	'user2@example.com',	'$2y$10$b0xmSLUbN4zSsq3AkdsRyO4gcndtFk4cYxUxe7jri6b9DdzF6X6Iq',	'user',	1,	'2026-12-23 08:25:02',	'2026-12-23 16:28:03'),
(4,	'User3',	'user3@example.com',	'$2y$10$rFOcNNCIXy4YKdHRvqQ30OoKqvlHHHwBcWmlZtWKWLeAHny42GVM.',	'user',	1,	'2026-12-23 12:44:04',	'2026-12-23 16:49:30'),
(5,	'user4',	'user4@example.com',	'$2y$10$ctFmYZrbBF0TPhiqZeypKuQPIlnFBOIYuTld0Qs7IzDnaI3Bhedyi',	'user',	1,	'2026-12-23 16:49:58',	'2026-12-23 16:49:58');

-- 2026-12-24 04:37:30 UTC

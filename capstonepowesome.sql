-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 23, 2026 at 06:59 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `capstonepowesome`
--

-- --------------------------------------------------------

--
-- Table structure for table `api_access_tokens`
--

CREATE TABLE `api_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `token_hash` varchar(64) NOT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `api_access_tokens`
--

INSERT INTO `api_access_tokens` (`id`, `user_id`, `token_hash`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 1, '30db04fdc2a370fac4b58172b6d0bdbb7e14e468b2ff45543ce16b45f9d4cab4', '2026-03-22 16:12:10', '2026-03-29 16:12:09', '2026-03-22 16:12:09', '2026-03-22 16:12:10'),
(2, 5, 'ed7148a6739a85460893f283c9827478cb99f921dedcb7c6d99e357970af2707', '2026-03-22 16:12:11', '2026-03-29 16:12:09', '2026-03-22 16:12:09', '2026-03-22 16:12:11'),
(3, 5, '0f9a08eb430819408ec3e30b0cc8ac4ab28f00a6eb32703b9cd436936a762f9b', '2026-03-22 16:12:11', '2026-03-29 16:12:10', '2026-03-22 16:12:10', '2026-03-22 16:12:11'),
(6, 1, '267a27469244d9313a0e5d286cf96ec976b5fbfe0932a3491c954416b1427bce', '2026-03-22 16:51:45', '2026-03-29 16:50:09', '2026-03-22 16:50:09', '2026-03-22 16:51:45'),
(8, 1, '8ccdad92f1a435b665fea593b9c0a8799ebf4ea9cf4152f894a8b7e1b83b4939', '2026-03-22 16:57:14', '2026-03-29 16:56:08', '2026-03-22 16:56:08', '2026-03-22 16:57:14'),
(11, 1, '7903cf624b25e22270e83eca3cfcdf23b6e5a03004b99e21d2d7de7d914f700b', NULL, '2026-03-29 17:03:00', '2026-03-22 17:03:00', '2026-03-22 17:03:00'),
(14, 1, '57a5f78b28b2f20f7bc8d5fa44cc5860948fc78608123d81210d421c3ea158e2', NULL, '2026-03-29 17:06:22', '2026-03-22 17:06:22', '2026-03-22 17:06:22'),
(17, 1, '6a304c036a75e5382306e53f69764d6a06beea3bd80e46bd51f6bf896bd99a6c', NULL, '2026-03-29 17:07:35', '2026-03-22 17:07:35', '2026-03-22 17:07:35'),
(18, 1, 'c3ab28d4f00ce111a9c9b76cbf32ab25473585af8772b7598610c90d7b881654', NULL, '2026-03-29 17:09:03', '2026-03-22 17:09:03', '2026-03-22 17:09:03'),
(19, 1, '6038f0857557c655bdc20b42e6118703d2063395aee23c18b9578732899d6b4e', '2026-03-23 08:15:28', '2026-03-30 08:15:22', '2026-03-23 08:15:22', '2026-03-23 08:15:28'),
(20, 4, 'e86043cfa78044134ba2269a368440bc20e23ffa71b0f16618308308e786104c', '2026-03-23 08:15:29', '2026-03-30 08:15:23', '2026-03-23 08:15:23', '2026-03-23 08:15:29'),
(21, 5, '94d18cfead03c9cf35f28a84842ff83f627f8afe6021208c2bd3fca7d5f8ad29', '2026-03-23 08:15:30', '2026-03-30 08:15:24', '2026-03-23 08:15:24', '2026-03-23 08:15:30'),
(22, 5, '564cd850f2080d9d43ba58c6073a667f74f4c7364cf48cd2eb7c14fc4289a0b3', '2026-03-23 08:15:31', '2026-03-30 08:15:26', '2026-03-23 08:15:26', '2026-03-23 08:15:31'),
(24, 5, 'd965338816f2060af1cb651abb5133e842b338aae0125ed228cc36270d2fe730', '2026-03-23 08:15:47', '2026-03-30 08:15:47', '2026-03-23 08:15:47', '2026-03-23 08:15:47'),
(25, 1, 'f4da9706865302974cecb116f9ae54bdb4f7700277f1f0f4e65a74ab13390b84', NULL, '2026-03-30 08:17:04', '2026-03-23 08:17:04', '2026-03-23 08:17:04'),
(26, 4, '11a6a85b846a81543d378d5fa9fed204f92823f628fbc47c4172d78d16b1746b', NULL, '2026-03-30 08:18:40', '2026-03-23 08:18:40', '2026-03-23 08:18:40'),
(27, 4, '7b13a0b9774d7e3c3cbc6d60e96a1871ea30915429307c1346d9c2c2ccea3119', NULL, '2026-03-30 08:18:47', '2026-03-23 08:18:47', '2026-03-23 08:18:47'),
(28, 2, '12137b2d97486dd6e2b5d6f3a64da54bcb5c4b7654d4933ab53e6ca04ee16329', NULL, '2026-03-30 08:19:09', '2026-03-23 08:19:09', '2026-03-23 08:19:09'),
(29, 3, '19a97047475f1999cecdb728fdcff3d332ee50171fc1ef0bc258220401893f99', NULL, '2026-03-30 08:19:19', '2026-03-23 08:19:19', '2026-03-23 08:19:19'),
(30, 5, '5d748bb9a1a30470a694eebf35990a4ab7f903de72a780ab57f6017b0b944e5e', NULL, '2026-03-30 08:19:27', '2026-03-23 08:19:27', '2026-03-23 08:19:27'),
(31, 5, '40277f1db5f0f2dfafbcc71165d89c58863236cecea821250ccae0d820cfe031', NULL, '2026-03-30 08:19:48', '2026-03-23 08:19:48', '2026-03-23 08:19:48'),
(32, 4, '78c489539f5112d8929db4999020f21cfd77a418a65fffcb2b4fce3582c0dc5d', '2026-03-23 08:35:00', '2026-03-30 08:34:58', '2026-03-23 08:34:58', '2026-03-23 08:35:00'),
(33, 1, '39d9b15203a388de54ece4ca3ad2e04884f7cda0adbb63ccd13d730d9cee5c1b', '2026-03-23 08:35:01', '2026-03-30 08:34:59', '2026-03-23 08:34:59', '2026-03-23 08:35:01'),
(34, 1, '6da52683ad55aa9558e6f127d4df5b5da509c6a209785b2cd8c419ae35fb0ff0', NULL, '2026-03-30 08:35:25', '2026-03-23 08:35:25', '2026-03-23 08:35:25'),
(35, 4, 'f54993480a762eafa721de894bb156b2d67678131b630638e34f14afcafd2547', NULL, '2026-03-30 08:35:34', '2026-03-23 08:35:34', '2026-03-23 08:35:34'),
(36, 1, '0aeaeea26c9362924ac18cd2ecea08286f2b88132267034dab1f08862f12eeba', '2026-03-23 09:53:26', '2026-03-30 09:07:37', '2026-03-23 09:07:37', '2026-03-23 09:53:26'),
(37, 1, '642007efd53b1c181b7cd14e9b21db7991f69e1203921c10f7bf8a24c984ffab', '2026-03-23 09:31:23', '2026-03-30 09:31:02', '2026-03-23 09:31:02', '2026-03-23 09:31:23');

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `pet_id` bigint(20) UNSIGNED NOT NULL,
  `appointment_date` datetime NOT NULL,
  `service_type` varchar(255) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'Pending',
  `time_in` time DEFAULT NULL,
  `time_out` time DEFAULT NULL,
  `diagnosis` text DEFAULT NULL,
  `treatment` text DEFAULT NULL,
  `fee` decimal(10,2) NOT NULL DEFAULT 500.00,
  `records` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`records`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `pet_id`, `appointment_date`, `service_type`, `notes`, `status`, `time_in`, `time_out`, `diagnosis`, `treatment`, `fee`, `records`, `created_at`, `updated_at`) VALUES
(1, 1, '2026-03-23 18:16:00', 'Grooming', 'Full grooming session', 'Completed', '08:58:00', '08:59:00', 'mabaho', 'ligo', 2000.00, '[{\"item\":\"idk\",\"price\":1500}]', '2026-03-22 10:16:44', '2026-03-22 16:59:10'),
(2, 1, '2026-03-24 09:30:00', 'Dog', 'Vaccination follow-up', 'Pending', NULL, NULL, NULL, NULL, 750.00, NULL, '2026-03-22 10:58:12', '2026-03-22 10:58:12'),
(3, 1, '2026-03-23 14:45:00', 'Dog', 'Vet flow test 1774206197357', 'In Progress', '09:06:00', NULL, NULL, NULL, 650.00, '[]', '2026-03-22 11:03:18', '2026-03-22 17:06:44'),
(4, 1, '2026-04-15 10:30:00', 'General Checkup', 'Checkup request 4521', 'Pending', NULL, NULL, NULL, NULL, 650.00, NULL, '2026-03-22 11:43:30', '2026-03-22 11:43:30'),
(5, 1, '2026-04-18 13:30:00', 'Full Groom', 'Grooming flow 8407', 'Confirmed', NULL, NULL, NULL, NULL, 800.00, NULL, '2026-03-22 11:55:45', '2026-03-22 11:55:47'),
(6, 5, '2026-03-24 12:41:00', 'Vaccination', 'miss na namin', 'Pending', NULL, NULL, NULL, NULL, 400.00, NULL, '2026-03-22 16:41:40', '2026-03-22 16:41:40'),
(7, 6, '2026-03-23 09:05:00', 'Minor Treatment', 'yon', 'Completed', '09:06:00', '09:07:00', 'eqw', 'qw', 2900.00, '[{\"item\":\"qweqw\",\"price\":2000}]', '2026-03-22 17:05:43', '2026-03-22 17:07:04');

-- --------------------------------------------------------

--
-- Table structure for table `billings`
--

CREATE TABLE `billings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `billing_type` varchar(255) NOT NULL DEFAULT 'product_sale',
  `amount` decimal(10,2) NOT NULL,
  `items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`items`)),
  `description` text DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'unpaid',
  `billing_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `billings`
--

INSERT INTO `billings` (`id`, `user_id`, `billing_type`, `amount`, `items`, `description`, `status`, `billing_date`, `created_at`, `updated_at`) VALUES
(1, 5, 'product_sale', 150.00, NULL, NULL, 'paid', '2026-03-17', '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(2, 5, 'product_sale', 22.99, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":1}]', 'Customer product purchase', 'paid', '2026-03-22', '2026-03-22 12:52:16', '2026-03-22 12:52:16'),
(3, 5, 'product_sale', 22.99, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":1}]', 'Customer product purchase', 'paid', '2026-03-22', '2026-03-22 12:52:43', '2026-03-22 12:52:43'),
(4, 5, 'product_sale', 22.99, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":1}]', 'Direct test', 'paid', '2026-03-23', '2026-03-22 12:53:13', '2026-03-22 12:53:13'),
(5, 5, 'product_sale', 22.99, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":1}]', 'Customer product purchase', 'paid', '2026-03-22', '2026-03-22 12:53:56', '2026-03-22 12:53:56'),
(6, 5, 'product_sale', 22.99, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":1}]', 'Customer product purchase', 'paid', '2026-03-22', '2026-03-22 12:55:34', '2026-03-22 12:55:34'),
(7, 16, 'product_sale', 128.82, '[{\"product_id\":8,\"name\":\"Cat Litter\",\"price\":22.99,\"quantity\":3,\"fifo_batches\":[{\"batch_id\":8,\"received_date\":\"2026-03-22\",\"quantity\":3}]},{\"product_id\":9,\"name\":\"Test Product 2813\",\"price\":19.95,\"quantity\":3,\"fifo_batches\":[{\"batch_id\":9,\"received_date\":\"2026-03-22\",\"quantity\":3}]}]', 'Customer product purchase', 'paid', '2026-03-23', '2026-03-22 17:05:52', '2026-03-22 17:05:52');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `inventory_batches`
--

CREATE TABLE `inventory_batches` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `quantity_received` int(11) NOT NULL,
  `quantity_remaining` int(11) NOT NULL,
  `received_date` date NOT NULL,
  `reference` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `inventory_batches`
--

INSERT INTO `inventory_batches` (`id`, `product_id`, `quantity_received`, `quantity_remaining`, `received_date`, `reference`, `created_at`, `updated_at`) VALUES
(1, 1, 10, 10, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(2, 2, 20, 20, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(3, 3, 15, 15, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(4, 4, 5, 5, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(5, 5, 8, 8, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(6, 6, 12, 12, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(7, 7, 7, 7, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(8, 8, 20, 17, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 17:05:52'),
(9, 9, 6, 3, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 17:05:52'),
(10, 10, 6, 6, '2026-03-22', 'Opening stock', '2026-03-22 12:58:34', '2026-03-22 12:58:34'),
(11, 11, 5, 0, '2026-03-20', 'Batch A', '2026-03-22 12:59:15', '2026-03-22 12:59:33'),
(12, 11, 7, 4, '2026-03-22', 'Batch B', '2026-03-22 12:59:15', '2026-03-22 12:59:33'),
(13, 8, 4, 4, '2026-03-24', 'FIFO Batch 6635', '2026-03-22 13:06:17', '2026-03-22 13:06:17'),
(14, 8, 4, 4, '2026-03-24', 'Direct FIFO test', '2026-03-22 13:08:25', '2026-03-22 13:08:25'),
(15, 8, 4, 4, '2026-03-24', 'Trace FIFO', '2026-03-22 13:08:36', '2026-03-22 13:08:36'),
(16, 8, 2, 2, '2026-03-23', 'Manual restock', '2026-03-23 09:08:00', '2026-03-23 09:08:00'),
(17, 4, 6, 6, '2026-03-23', 'Manual restock', '2026-03-23 09:08:12', '2026-03-23 09:08:12');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `medical_records`
--

CREATE TABLE `medical_records` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `pet_id` bigint(20) UNSIGNED NOT NULL,
  `record_date` date NOT NULL,
  `diagnosis` text DEFAULT NULL,
  `treatment` text DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `medical_records`
--

INSERT INTO `medical_records` (`id`, `pet_id`, `record_date`, `diagnosis`, `treatment`, `notes`, `created_at`, `updated_at`) VALUES
(1, 1, '2026-03-12', 'Healthy checkup', 'Vaccination', 'All good', '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(2, 1, '2026-03-23', 'mabaho', 'ligo', '[{\"item\":\"idk\",\"price\":1500}]', '2026-03-22 16:59:09', '2026-03-22 16:59:09'),
(3, 6, '2026-03-23', 'eqw', 'qw', '[{\"item\":\"qweqw\",\"price\":2000}]', '2026-03-22 17:07:04', '2026-03-22 17:07:04');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_03_16_120520_create_pets_table', 1),
(5, '2026_03_16_120526_create_appointments_table', 1),
(6, '2026_03_16_120527_create_medical_records_table', 1),
(7, '2026_03_16_120527_create_reservations_table', 1),
(8, '2026_03_16_120528_create_billings_table', 1),
(9, '2026_03_16_133600_create_products_table', 1),
(10, '2026_03_16_133816_add_role_to_users_table', 1),
(11, '2026_03_23_020000_add_phone_to_users_table', 1),
(12, '2026_03_23_030000_expand_appointments_table_for_veterinary_flow', 2),
(13, '2026_03_23_040000_expand_reservations_table_for_hotel_booking', 3),
(14, '2026_03_23_050000_add_weight_to_pets_table', 4),
(15, '2026_03_23_060000_expand_products_and_billings_for_sales_flow', 5),
(16, '2026_03_23_070000_create_inventory_batches_table', 6),
(17, '2026_03_23_080000_add_age_unit_to_pets_table', 7),
(18, '2026_03_23_090000_add_profile_fields_to_pets_table', 8),
(19, '2026_03_23_100000_create_api_access_tokens_table', 9);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pets`
--

CREATE TABLE `pets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `species` varchar(255) NOT NULL,
  `breed` varchar(255) DEFAULT NULL,
  `age` int(11) DEFAULT NULL,
  `age_unit` varchar(255) DEFAULT NULL,
  `sex` varchar(255) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `birthdate` date DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `weight` varchar(255) DEFAULT NULL,
  `owner_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pets`
--

INSERT INTO `pets` (`id`, `name`, `species`, `breed`, `age`, `age_unit`, `sex`, `color`, `birthdate`, `notes`, `weight`, `owner_id`, `created_at`, `updated_at`) VALUES
(1, 'Buddy', 'Dog', 'Golden Retriever', 3, 'years', NULL, NULL, NULL, NULL, NULL, 5, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(2, 'Whiskers', 'Cat', 'Persian', 2, 'years', NULL, NULL, NULL, NULL, NULL, 5, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(3, 'Coco9108', 'Dog', 'Shih Tzu', NULL, NULL, NULL, NULL, NULL, NULL, '14 kg', 5, '2026-03-22 11:39:45', '2026-03-22 11:39:46'),
(4, 'galin', 'dog', 'shitzu', 1, 'years', NULL, NULL, NULL, NULL, '5kg', 11, '2026-03-22 14:56:44', '2026-03-22 14:56:44'),
(5, 'eumag', 'Dog', 'Chihuahua', NULL, 'newborn', 'male', 'brown', '2026-02-08', 'medyo matampumhin', '45', 12, '2026-03-22 16:39:37', '2026-03-22 16:39:37'),
(6, 'eumag', 'Dog', 'French Bulldog', NULL, 'newborn', 'male', 'brown', '2026-03-23', 'balbon', '12', 16, '2026-03-22 17:05:12', '2026-03-22 17:05:12');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `sku` varchar(255) DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  `supplier` varchar(255) DEFAULT NULL,
  `price` decimal(8,2) NOT NULL,
  `stock` int(11) NOT NULL,
  `min_stock` int(11) NOT NULL DEFAULT 0,
  `expiration` date DEFAULT NULL,
  `date_added` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `sku`, `category`, `supplier`, `price`, `stock`, `min_stock`, `expiration`, `date_added`, `created_at`, `updated_at`) VALUES
(1, 'Premium Dog Food', NULL, NULL, NULL, 45.99, 10, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(2, 'Cat Treats', NULL, NULL, NULL, 12.99, 20, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(3, 'Dog Toy Ball', NULL, NULL, NULL, 8.99, 15, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(4, 'Cat Scratching Post', NULL, 'Uncategorized', NULL, 29.99, 11, 0, NULL, '2026-03-23', '2026-03-22 10:16:44', '2026-03-23 09:08:12'),
(5, 'Pet Shampoo', NULL, NULL, NULL, 15.99, 8, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(6, 'Nail Clippers', NULL, NULL, NULL, 9.99, 12, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(7, 'Dog Collar', NULL, NULL, NULL, 18.99, 7, 0, NULL, NULL, '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(8, 'Cat Litter', NULL, 'Uncategorized', NULL, 22.99, 31, 0, NULL, '2026-03-23', '2026-03-22 10:16:44', '2026-03-23 09:08:00'),
(9, 'Test Product 2813', 'SKU-2813', 'Food', 'Demo Supplier', 19.95, 3, 2, NULL, '2026-03-22', '2026-03-22 12:53:57', '2026-03-22 17:05:52'),
(10, 'Test Product 0276', 'SKU-0276', 'Food', 'Demo Supplier', 19.95, 6, 2, NULL, '2026-03-22', '2026-03-22 12:55:33', '2026-03-22 12:55:33'),
(11, 'FIFO Test Product', 'FIFO-001', 'Food', 'FIFO Supplier', 10.00, 4, 0, NULL, '2026-03-20', '2026-03-22 12:59:15', '2026-03-22 12:59:33');

-- --------------------------------------------------------

--
-- Table structure for table `reservations`
--

CREATE TABLE `reservations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `pet_id` bigint(20) UNSIGNED NOT NULL,
  `reservation_date` datetime NOT NULL,
  `check_in_date` date DEFAULT NULL,
  `check_out_date` date DEFAULT NULL,
  `room_type` varchar(255) DEFAULT NULL,
  `special_requests` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `reservations`
--

INSERT INTO `reservations` (`id`, `user_id`, `pet_id`, `reservation_date`, `check_in_date`, `check_out_date`, `room_type`, `special_requests`, `price`, `status`, `created_at`, `updated_at`) VALUES
(1, 5, 1, '2026-03-24 18:16:44', NULL, NULL, NULL, NULL, 0.00, 'confirmed', '2026-03-22 10:16:44', '2026-03-22 10:16:44'),
(2, 5, 1, '2026-04-10 00:00:00', '2026-04-10', '2026-04-12', 'Deluxe', 'Playwright booking 8340', 3000.00, 'confirmed', '2026-03-22 11:23:18', '2026-03-22 11:23:46');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('LuzsFfdAd7FRLqHfARFd2FLBY1oLrReSnCbUlOkl', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.19041.6456', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiTEdHVnM3cGNUOWtHUnVtZ2VLMTQ5aUZFNjVoQ1U5MzF6cENCSFBYMSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1774213157);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'customer'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`) VALUES
(1, 'Admin User', 'admin@example.com', NULL, '2026-03-22 10:16:44', '$2y$12$5PzlVJ7pb099cTE/dZ6o9OShUTrm26Ki4UTLujdgOd6T2heWIXksy', 'tRe1zxLUh5', '2026-03-22 10:16:44', '2026-03-22 10:16:44', 'administrator'),
(2, 'Receptionist User', 'receptionist@example.com', NULL, '2026-03-22 10:16:44', '$2y$12$5PzlVJ7pb099cTE/dZ6o9OShUTrm26Ki4UTLujdgOd6T2heWIXksy', 'vmHXZt1zTl', '2026-03-22 10:16:44', '2026-03-22 10:16:44', 'receptionist'),
(3, 'Veterinary User', 'vet@example.com', NULL, '2026-03-22 10:16:44', '$2y$12$5PzlVJ7pb099cTE/dZ6o9OShUTrm26Ki4UTLujdgOd6T2heWIXksy', 'Cnuz6HTltY', '2026-03-22 10:16:44', '2026-03-22 10:16:44', 'veterinary'),
(4, 'Cashier User', 'cashier@example.com', NULL, '2026-03-22 10:16:44', '$2y$12$5PzlVJ7pb099cTE/dZ6o9OShUTrm26Ki4UTLujdgOd6T2heWIXksy', '2QOTYK8LdL', '2026-03-22 10:16:44', '2026-03-22 10:16:44', 'cashier'),
(5, 'John Doe', 'john@example.com', '09999999999', '2026-03-22 10:16:44', '$2y$12$5PzlVJ7pb099cTE/dZ6o9OShUTrm26Ki4UTLujdgOd6T2heWIXksy', 'NqQB02TOAp', '2026-03-22 10:16:44', '2026-03-22 16:12:11', 'customer'),
(6, 'Play Writer', 'playwright.1774203757784@example.com', '09170000000', NULL, '$2y$12$QFiR/m0dsjGBorEYKivGjO0bZ2Zr531znN4cSn9jR80knI9sBzv/m', NULL, '2026-03-22 10:22:38', '2026-03-22 10:22:38', 'customer'),
(7, 'Public Customer', 'public.customer.1774204116277@example.com', '09171111111', NULL, '$2y$12$eSvf.WQcZuHbms0khLPB/.KeNRVP5kZWxlJVhv.fER4YDYzNDMxjq', NULL, '2026-03-22 10:28:36', '2026-03-22 10:28:36', 'customer'),
(8, 'API Staff Test', 'api.staff.test@example.com', '09173334444', NULL, '$2y$12$a.x9X/rNZ9TPxtXPxcPOeOC5JHONd/UTar6CFiWkJF75l/3Xtzm3W', NULL, '2026-03-22 10:33:54', '2026-03-22 10:33:54', 'cashier'),
(9, 'Front Desk Test', 'staff.1774204434714@example.com', '09172223333', NULL, '$2y$12$OZkEtUNGIj7f03YC.xGxv.zLNApCJKzi9x.RZpjDDZUE58VILZeqy', NULL, '2026-03-22 10:33:59', '2026-03-22 10:33:59', 'receptionist'),
(11, 'Kiezer Pascua', 'kiezerherristpascua@gmail.com', '09662618014', NULL, '$2y$12$eYvGEZgqAzAs9lAuNvsDVuZ.A.m8nuxDlG0vwajU8aPHsdUp4T3bq', NULL, '2026-03-22 14:08:41', '2026-03-22 14:08:41', 'customer'),
(12, 'galin kupal', 'kupal@gmail.com', '095452655332', NULL, '$2y$12$JUmqEm08S6VjeL/IPcNzCOOqiXX5fSKWi0fZnqKWP5FvvNES8w7H.', NULL, '2026-03-22 16:36:54', '2026-03-22 16:36:54', 'customer'),
(13, 'galin jayson', 'galinpaldo@gmail.com', '09256852654', NULL, '$2y$12$jnEgS7./wtV1ffiB6G03RObwSyl4lH3j4ZBmawT91siWjphyZdLMK', NULL, '2026-03-22 16:51:45', '2026-03-22 16:51:45', 'receptionist'),
(14, 'jayson tatum', 'jayson@gmail.com', '01526566162185', NULL, '$2y$12$YTh1bMwVpwZTY1iMig07Bu22/LxJtErXigoJP5DgNUcCEBw.0aENe', NULL, '2026-03-22 16:56:47', '2026-03-22 16:56:47', 'cashier'),
(15, 'jayson vet', 'jayson123@gmail.com', '06564516', NULL, '$2y$12$Cnf2rDXOv6sRKSliwPh4Z..gANBvlVUZc0.Uqgr9aCmyo83GYPCXu', NULL, '2026-03-22 16:57:15', '2026-03-22 16:57:15', 'veterinary'),
(16, 'joevy cruzat', 'joevy@gmail.com', '095265652645', NULL, '$2y$12$ngWt84dOqo384is0OIgnBu1StQd2YnrDtk0frSm9NVzBFAgREOLPC', NULL, '2026-03-22 17:04:35', '2026-03-22 17:04:35', 'customer');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `api_access_tokens`
--
ALTER TABLE `api_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `api_access_tokens_token_hash_unique` (`token_hash`),
  ADD KEY `api_access_tokens_user_id_foreign` (`user_id`);

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `appointments_pet_id_foreign` (`pet_id`);

--
-- Indexes for table `billings`
--
ALTER TABLE `billings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `billings_user_id_foreign` (`user_id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `inventory_batches`
--
ALTER TABLE `inventory_batches`
  ADD PRIMARY KEY (`id`),
  ADD KEY `inventory_batches_product_id_foreign` (`product_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `medical_records`
--
ALTER TABLE `medical_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `medical_records_pet_id_foreign` (`pet_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `pets`
--
ALTER TABLE `pets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pets_owner_id_foreign` (`owner_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `reservations`
--
ALTER TABLE `reservations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reservations_user_id_foreign` (`user_id`),
  ADD KEY `reservations_pet_id_foreign` (`pet_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `api_access_tokens`
--
ALTER TABLE `api_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `billings`
--
ALTER TABLE `billings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `inventory_batches`
--
ALTER TABLE `inventory_batches`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `medical_records`
--
ALTER TABLE `medical_records`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `pets`
--
ALTER TABLE `pets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `reservations`
--
ALTER TABLE `reservations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `api_access_tokens`
--
ALTER TABLE `api_access_tokens`
  ADD CONSTRAINT `api_access_tokens_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `appointments_pet_id_foreign` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `billings`
--
ALTER TABLE `billings`
  ADD CONSTRAINT `billings_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `inventory_batches`
--
ALTER TABLE `inventory_batches`
  ADD CONSTRAINT `inventory_batches_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `medical_records`
--
ALTER TABLE `medical_records`
  ADD CONSTRAINT `medical_records_pet_id_foreign` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `pets`
--
ALTER TABLE `pets`
  ADD CONSTRAINT `pets_owner_id_foreign` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reservations`
--
ALTER TABLE `reservations`
  ADD CONSTRAINT `reservations_pet_id_foreign` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reservations_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

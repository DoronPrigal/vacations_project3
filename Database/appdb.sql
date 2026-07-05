-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: mysql:3306
-- Generation Time: Jul 05, 2026 at 04:24 PM
-- Server version: 8.4.9
-- PHP Version: 8.3.31

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `appdb`
--

-- --------------------------------------------------------

--
-- Table structure for table `likes`
--

CREATE TABLE `likes` (
  `userId` int NOT NULL,
  `vacationId` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `likes`
--

INSERT INTO `likes` (`userId`, `vacationId`) VALUES
(2, 5);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `lastName` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `firstName`, `lastName`, `email`, `password`, `role`) VALUES
(1, 'Admin', 'User', 'admin@vacation.com', '$2b$10$FZkRvmyydQR2t2QVVXNaA.cn7CCLev9b4VcEQK0n.oXWga9Ug8soy', 'admin'),
(2, 'Doron', 'Prigal', 'doron@gmail.com', '$2b$10$.kGK.Mm/gznzvdFPXqKAnOSvV6rKy15uW8M0u5YGrFnrYDXJfqzVK', 'user');

-- --------------------------------------------------------

--
-- Table structure for table `vacations`
--

CREATE TABLE `vacations` (
  `id` int NOT NULL,
  `destination` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `imageFileName` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `vacations`
--

INSERT INTO `vacations` (`id`, `destination`, `description`, `startDate`, `endDate`, `price`, `imageFileName`) VALUES
(1, 'Paris, France', 'Explore the Eiffel Tower, Louvre, and romantic boulevards of the City of Light.', '2026-06-01', '2026-06-10', 3200.00, 'paris.jpg'),
(2, 'Rome, Italy', 'Walk through ancient history – Colosseum, Vatican, and authentic Italian cuisine.', '2026-07-05', '2026-07-14', 2800.00, 'rome.jpg'),
(3, 'Barcelona, Spain', 'Gaudí architecture, vibrant nightlife, and beautiful Mediterranean beaches.', '2026-08-01', '2026-08-09', 2600.00, 'barcelona.jpg'),
(4, 'New York, USA', 'Times Square, Central Park, Broadway shows, and the best skyline in the world.', '2026-09-10', '2026-09-18', 5500.00, 'newyork.jpg'),
(5, 'Tokyo, Japan', 'A stunning blend of ultra-modern city life and traditional Japanese culture.', '2026-10-01', '2026-10-12', 7200.00, 'tokyo.jpg'),
(6, 'Santorini, Greece', 'Iconic white-washed buildings, stunning sunsets, and crystal-clear Aegean waters.', '2026-07-20', '2026-07-28', 4100.00, 'santorini.jpg'),
(7, 'Maldives', 'Overwater bungalows, turquoise lagoons, and pristine coral reefs.', '2026-11-01', '2026-11-10', 9500.00, 'maldives.jpg'),
(8, 'Amsterdam, Netherlands', 'Charming canals, world-class museums, and vibrant cycling culture.', '2026-08-15', '2026-08-22', 2400.00, 'amsterdam.jpg'),
(9, 'Dubai, UAE', 'Luxury shopping, futuristic architecture, and desert adventures.', '2026-12-01', '2026-12-09', 6000.00, 'dubai.jpg'),
(10, 'Prague, Czech Republic', 'Fairy-tale old town, gothic castles, and affordable Central European charm.', '2026-09-01', '2026-09-08', 1800.00, 'prague.jpg'),
(11, 'Sydney, Australia', 'Opera House, Bondi Beach, and outdoor adventures in a stunning harbour city.', '2027-01-10', '2027-01-20', 8300.00, 'sydney.jpg'),
(12, 'Lisbon, Portugal', 'Hilly streets, historic trams, fresh seafood, and gorgeous Atlantic coast views.', '2026-10-15', '2026-10-23', 2200.00, 'lisbon.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `likes`
--
ALTER TABLE `likes`
  ADD PRIMARY KEY (`userId`,`vacationId`),
  ADD KEY `vacationId` (`vacationId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `vacations`
--
ALTER TABLE `vacations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `vacations`
--
ALTER TABLE `vacations`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `likes`
--
ALTER TABLE `likes`
  ADD CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`vacationId`) REFERENCES `vacations` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

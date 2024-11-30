-- phpMyAdmin SQL Dump
-- version 4.8.4
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Apr 14, 2021 at 12:56 PM
-- Server version: 5.7.24
-- PHP Version: 5.6.40

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `profile_data`
--

-- --------------------------------------------------------

--
-- Table structure for table `tbl_attd_data`
--

DROP TABLE IF EXISTS `tbl_attd_data`;
CREATE TABLE IF NOT EXISTS `tbl_attd_data` (
  `attd_id` int(11) NOT NULL,
  `attd_no` int(11) NOT NULL DEFAULT '0',
  `attd_date` datetime NOT NULL DEFAULT '1900-01-01 00:00:00',
  `is_present` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`attd_id`)
) ENGINE=MyISAM AUTO_INCREMENT=167 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `tbl_attd_data`
--

INSERT INTO `tbl_attd_data` (`attd_id`, `attd_no`, `attd_date`, `is_present`) VALUES
(1, 999, '2017-10-25 14:45:49', 1),
(2, 22, '2017-10-25 16:08:50', 1),
(3, 39, '2017-10-25 16:08:54', 0),
(4, 999, '2017-10-25 16:08:59', 1),
(5, 152, '2017-10-25 16:17:35', 0),
(6, 319, '2017-10-25 16:18:36', 0),
(7, 421, '2017-10-25 16:37:16', 0),
(8, 369, '2017-10-25 16:37:27', 1),
(9, 395, '2017-10-25 16:39:07', 1),
(10, 441, '2017-10-25 17:08:07', 1),
(11, 9, '2017-10-25 17:08:24', 0),
(12, 458, '2017-10-25 17:08:44', 0),
(13, 60, '2017-10-25 17:08:57', 0),
(14, 317, '2017-10-25 17:09:02', 1),
(15, 459, '2017-10-25 17:09:07', 1),
(16, 454, '2017-10-25 17:09:20', 0),
(17, 434, '2017-10-25 17:09:52', 1),
(18, 416, '2017-10-25 17:09:59', 1),
(19, 59, '2017-10-25 17:10:46', 1),
(20, 348, '2017-10-25 17:11:38', 1),
(21, 13, '2017-10-25 17:35:43', 1),
(22, 30, '2017-10-25 17:35:52', 1),
(23, 432, '2017-10-25 17:36:04', 1),
(24, 442, '2017-10-25 17:37:53', 1),
(25, 393, '2017-10-25 17:38:09', 1),
(26, 58, '2017-10-25 17:38:27', 1),
(27, 177, '2017-10-25 17:38:42', 1),
(28, 350, '2017-10-25 17:55:37', 1),
(29, 153, '2017-10-25 17:56:32', 1),
(30, 10, '2017-10-25 17:56:54', 1),
(31, 443, '2017-10-25 18:00:07', 1),
(32, 460, '2017-10-25 18:24:55', 1),
(33, 117, '2017-10-25 18:31:12', 1),
(34, 43, '2017-10-25 18:40:36', 1),
(35, 110, '2017-10-25 18:40:43', 1),
(36, 15, '2017-10-25 18:40:54', 1),
(37, 42, '2017-10-25 18:41:06', 1),
(38, 93, '2017-10-25 18:41:10', 1),
(39, 51, '2017-10-25 18:41:18', 1),
(40, 68, '2017-10-25 18:41:27', 1),
(41, 73, '2017-10-25 18:41:42', 1),
(42, 29, '2017-10-25 18:42:03', 1),
(43, 303, '2017-10-25 18:42:17', 1),
(44, 95, '2017-10-25 18:43:01', 1),
(45, 91, '2017-10-25 18:43:39', 1),
(46, 78, '2017-10-25 18:44:19', 1),
(47, 107, '2017-10-25 18:44:29', 1),
(48, 402, '2017-10-25 18:44:37', 1),
(49, 315, '2017-10-25 18:46:08', 1),
(50, 457, '2017-10-25 18:46:44', 1),
(51, 349, '2017-10-25 18:47:06', 1),
(52, 422, '2017-10-25 18:47:42', 1),
(53, 79, '2017-10-25 18:55:52', 1),
(54, 144, '2017-10-25 19:03:37', 1),
(55, 66, '2017-10-25 19:25:48', 1);

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user`
--

DROP TABLE IF EXISTS `tbl_user`;
CREATE TABLE IF NOT EXISTS `tbl_user` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL DEFAULT '',
  `user_name` varchar(255) NOT NULL DEFAULT '',
  `email` varchar(255) NOT NULL DEFAULT '',
  `contact` int(15) NOT NULL DEFAULT '0',
  `password` varchar(255) NOT NULL DEFAULT '',
  `role` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `tbl_user`
--

INSERT INTO `tbl_user` (`user_id`, `name`, `user_name`, `email`, `contact`, `password`, `role`) VALUES
(1, 'Sharddha Sanjay Rhatole', 'shraddha', 'shraddharhatole14997@gmail.com', 805554307, '123', 1);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

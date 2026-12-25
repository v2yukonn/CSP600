-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 25, 2026 at 02:11 PM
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
-- Database: `melanau_archive_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `archive_materials`
--

CREATE TABLE `archive_materials` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `media_type` enum('3D Model','2D Text & Image') NOT NULL,
  `category` varchar(100) NOT NULL,
  `user_intent` varchar(50) NOT NULL,
  `tags` varchar(255) NOT NULL,
  `short_description` varchar(300) NOT NULL,
  `full_content` text NOT NULL,
  `asset_path` varchar(255) NOT NULL,
  `thumbnail_path` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `archive_materials`
--

INSERT INTO `archive_materials` (`id`, `title`, `media_type`, `category`, `user_intent`, `tags`, `short_description`, `full_content`, `asset_path`, `thumbnail_path`) VALUES
(1, 'Tibow Swing (Giant Ritual Swing)', '3D Model', 'Festival & Games', 'festivals_community', 'kaul,ritual,bamboo,community,games', 'A monumental 20-foot bamboo scaffolding swing erected during the Pesta Kaul season to celebrate unity and harvest.', 'The Tibow is a giant traditional swing constructed from tall wooden poles, rattan ropes, and a sago-wood frame. Built communally at the end of the monsoon season during Pesta Kaul, its construction follows strict traditional rituals to ensure safety and bless the village with fertility and harmony.', 'assets/models/tibow.glb', 'assets/images/tibow_thumb.jpg'),
(2, 'Terendak (Melanau Conical Hat)', '3D Model', 'Handicraft & Attire', 'craftsmanship_daily', 'weaving,daily_life,sago_palm,craft,attire', 'An iconic conical sun hat woven from sago palm strips and bamboo, symbolizing Melanau craftsmanship and daily coastal life.', 'The Terendak is a traditional conical headgear worn by the Melanau community for protection against the coastal sun and rain while fishing or working sago farms. Its distinct geometric patterns and vibrant colors reflect intricate indigenous weaving skills.', 'assets/models/terendak.glb', 'assets/images/terendak_thumb.jpg'),
(3, 'Jerunei (Aristocratic Burial Pole)', '3D Model', 'Architecture & Memorial', 'spiritual_healing', 'afterlife,woodcarving,aristocracy,spirits,architecture', 'A massive hollowed belian (ironwood) totem pole historically carved as a resting monument for Melanau nobility.', 'Carved from centuries-old belian (Bornean ironwood), the Jerunei served as a sacred burial monument for Melanau aristocrats (bangsa). Its exterior features intricate motif carvings depicting guardian spirits and cosmic realms to guide the soul to the afterlife.', 'assets/models/jerunei.glb', 'assets/images/jerunei_thumb.jpg'),
(4, 'Belum Carving (Healing Spirit Figure)', '3D Model', 'Spiritual & Healing', 'spiritual_healing', 'healing,spirits,woodcarving,shaman,sago_palm', 'A ritualistic effigy carved from sago pith or softwood used to diagnose and draw out spirit-induced illnesses.', 'Belum carvings are traditional spiritual effigies documented in Melanau ethnographic records. Crafted in the likeness of specific disease-causing spirits (tew), a healer uses the carving to house the spirit and transfer it back to the river or jungle to restore the patient.', 'assets/models/belum.glb', 'assets/images/belum_thumb.jpg'),
(5, 'Pesta Kaul (Annual Coastal Purification Festival)', '2D Text & Image', 'Festival & Games', 'festivals_community', 'kaul,ritual,sea_spirits,community,food', 'The premier annual Melanau festival held at the river mouth to appease sea spirits and mark the end of the monsoon.', 'Pesta Kaul is a traditional thanksgiving and purification ceremony held by coastal Melanau communities. Villagers gather with communal food offerings in decorated boats to seek protection and abundant catches from the Ipok (spirits of the sea, land, and river).', 'assets/images/pesta_kaul.jpg', 'assets/images/pesta_kaul.jpg'),
(6, 'Seraheng (Ceremonial Offering Basket Pole)', '2D Text & Image', 'Festival & Games', 'festivals_community', 'kaul,ritual,bamboo,sea_spirits,weaving', 'A decorated bamboo pole topped with a woven plaited basket holding ritual food offerings during Pesta Kaul.', 'Standing as the spiritual centerpiece of Pesta Kaul, the Seraheng is a bamboo pole topped with a flat woven basket filled with traditional delicacies, betel leaves, and cigarettes offered to the coastal spirits.', 'assets/images/seraheng.jpg', 'assets/images/seraheng.jpg'),
(7, 'Melanau Tall House (Rumah Tinggi)', '2D Text & Image', 'Architecture & Memorial', 'architecture_folklore', 'architecture,community,woodcarving,afterlife', 'A monumental multi-story communal fortress built up to 40 feet above the ground on massive ironwood pillars.', 'Historically constructed across coastal Sarawak settlements such as Kampung Sok, the Melanau Tall House was engineered on towering belian stilts to protect families against raids and flooding, housing an entire community under one fortified structure.', 'assets/images/tall_house.jpg', 'assets/images/tall_house.jpg'),
(8, 'Baju Baban (Traditional Ceremonial Attire)', '2D Text & Image', 'Handicraft & Attire', 'craftsmanship_daily', 'attire,daily_life,craft,community', 'Regal black velvet and satin traditional attire adorned with silver gilt ornaments, brass buttons, and songket sarongs.', 'Worn during weddings and cultural festivities, the Baju Baban showcases the social heritage and refined textile artistry of the Melanau people, paired with intricate silver waist belts (pending) and heirloom jewelry.', 'assets/images/baju_baban.jpg', 'assets/images/baju_baban.jpg'),
(9, 'Sago Processing & Linut Preparation', '2D Text & Image', 'Food & Livelihood', 'craftsmanship_daily', 'sago_palm,daily_life,food,craft', 'The traditional extraction of sago starch from metroxylon palms to produce Linut and Tebaloi delicacies.', 'For centuries, the sago palm has been the lifeblood of the Melanau economy and diet. Harvested trunks are rasped, trampled on woven mats by the river, and dried into pearls or mixed with boiling water to create sticky Linut eaten with savory sambal.', 'assets/images/sago_linut.jpg', 'assets/images/sago_linut.jpg'),
(10, 'Umai (Traditional Coastal Raw Fish Dish)', '2D Text & Image', 'Food & Livelihood', 'festivals_community', 'food,daily_life,sea_spirits,community', 'Thinly sliced fresh raw fish cured in lime juice, shallots, chilies, and salt—originally a fisherman meal at sea.', 'Prepared without fire aboard fishing boats, Umai relies on the natural acidity of lime or asam paya to cure fresh mackerel or prawn, commonly served alongside toasted sago pearls during communal gatherings.', 'assets/images/umai.jpg', 'assets/images/umai.jpg'),
(11, 'The Customary Worldview of Adet and Tulah', '2D Text & Image', 'Folklore & Worldview', 'spiritual_healing', 'adet,spirits,cosmos,taboo,folklore', 'The traditional Melanau moral and cosmic code governing harmony between humans, nature, and supernatural beings.', 'In traditional Melanau society, Adet represents the customary law and cosmic equilibrium connecting the underworld, middle world, and sky world. Violating taboos or disrespecting animals and spirits brings Tulah—supernatural retribution affecting the entire village.', 'assets/images/adet_worldview.jpg', 'assets/images/adet_worldview.jpg'),
(13, 'Folklore: Balew Aded & The Land of the Dead (Likew A-Matay)', '2D Text & Image', 'Folklore & Worldview', 'spiritual_healing', 'afterlife,spirits,cosmos,folklore', 'The account of Balew Aded and her guard dog Mawiang standing at the gateway to the underworld of departed souls.', 'In Melanau cosmology, departed souls undertake a difficult canoe journey to Likew A-Matay (the world of the dead). At its entrance sits the impartial guardian Balew Aded alongside her guard dog Mawiang, directing souls to their eternal dwelling places.', 'assets/images/balew_aded.jpg', 'assets/images/balew_aded.jpg'),
(16, 'A-Bayoh (Traditional Shamanic Healing Ritual)', '2D Text & Image', 'Spiritual & Healing', 'spiritual_healing', 'shaman,healing,spirits,afterlife,ritual', 'Traditional spiritual mediation performed by exceptional shamans to restore cosmic order and cure severe afflictions.', 'When an illness cannot be cured through ordinary remedies or Belum carvings alone, an A-Bayoh shaman conducts a multi-night healing ceremony using rhythmic drumming and chants to communicate with unseen spirits and retrieve a wandering soul.', 'assets/images/bayoh_ritual.jpg', 'assets/images/bayoh_ritual.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `archive_materials`
--
ALTER TABLE `archive_materials`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `archive_materials`
--
ALTER TABLE `archive_materials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

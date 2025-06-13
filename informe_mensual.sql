-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 13-06-2025 a las 22:00:30
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `informe_mensual`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `afi_registros_nutricion`
--

CREATE TABLE `afi_registros_nutricion` (
  `id` int(11) NOT NULL,
  `afi_nutri_id` int(11) NOT NULL,
  `afi_fecha` date NOT NULL,
  `afi_nombre` varchar(255) DEFAULT NULL,
  `registrado` int(11) DEFAULT 0,
  `afi_asist` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `afi_registros_nutricion`
--

INSERT INTO `afi_registros_nutricion` (`id`, `afi_nutri_id`, `afi_fecha`, `afi_nombre`, `registrado`, `afi_asist`) VALUES
(9, 8, '2025-06-11', '156', 156156, 156),
(10, 8, '2025-06-11', '16', 16156, 156),
(11, 8, '2025-06-17', '156156', 156, 156),
(12, 9, '2025-06-11', '156', 156156, 156),
(13, 9, '2025-06-11', '16', 16156, 156),
(14, 9, '2025-06-17', '156156', 156, 156);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `informes_nutricion`
--

CREATE TABLE `informes_nutricion` (
  `id` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `primera_vez` int(11) DEFAULT 0,
  `expedientes` int(11) DEFAULT 0,
  `subs_estudiantes` int(11) DEFAULT 0,
  `subs_atenciones` int(11) DEFAULT 0,
  `total_est` int(11) DEFAULT 0,
  `total_atenciones` int(11) DEFAULT 0,
  `reg_grupal` int(11) DEFAULT 0,
  `asist_grupal` int(11) DEFAULT 0,
  `afi_calificados` int(11) DEFAULT 0,
  `afi_notas` text DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `informes_nutricion`
--

INSERT INTO `informes_nutricion` (`id`, `fecha`, `primera_vez`, `expedientes`, `subs_estudiantes`, `subs_atenciones`, `total_est`, `total_atenciones`, `reg_grupal`, `asist_grupal`, `afi_calificados`, `afi_notas`, `fecha_creacion`) VALUES
(8, '2025-06-01', 15, 45, 16, 156, 156, 15, 156156, 156, 156, '156', '2025-06-13 16:57:23'),
(9, '2025-06-01', 15, 45, 16, 156, 156, 15, 156156, 156, 156, '156', '2025-06-13 18:02:46');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  ADD PRIMARY KEY (`id`),
  ADD KEY `afi_nutri_id` (`afi_nutri_id`);

--
-- Indices de la tabla `informes_nutricion`
--
ALTER TABLE `informes_nutricion`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `informes_nutricion`
--
ALTER TABLE `informes_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  ADD CONSTRAINT `afi_registros_nutricion_ibfk_1` FOREIGN KEY (`afi_nutri_id`) REFERENCES `informes_nutricion` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

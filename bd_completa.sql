-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 20-06-2025 a las 21:43:35
-- Versión del servidor: 10.4.28-MariaDB
-- Versión de PHP: 8.2.4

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
-- Estructura de tabla para la tabla `afi_registros_fisica`
--

DROP TABLE IF EXISTS afi_registros_fisica;
DROP TABLE IF EXISTS afi_registros_medica;
DROP TABLE IF EXISTS afi_registros_nutricion;
DROP TABLE IF EXISTS informes_fisica;
DROP TABLE IF EXISTS informes_medica;
DROP TABLE IF EXISTS informes_nutricion;


CREATE TABLE `afi_registros_fisica` (
  `id` int(11) NOT NULL,
  `id_informe_afi` int(11) NOT NULL,
  `afi_fecha` date NOT NULL,
  `afi_nombre` varchar(255) DEFAULT NULL,
  `registrado` int(11) DEFAULT 0,
  `afi_asist` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `afi_registros_fisica`
--

INSERT INTO `afi_registros_fisica` (`id`, `id_informe_afi`, `afi_fecha`, `afi_nombre`, `registrado`, `afi_asist`) VALUES
(1, 1, '2025-03-03', '3', 33, 3),
(2, 1, '2025-06-20', '3', 33, 3),
(3, 3, '2025-06-19', 'ew', 2, 2),
(4, 3, '2025-06-20', 'ds', 2, 9);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `afi_registros_medica`
--

CREATE TABLE `afi_registros_medica` (
  `id` int(11) NOT NULL,
  `id_informe_afi` int(11) NOT NULL,
  `afi_fecha` date NOT NULL,
  `afi_nombre` varchar(255) DEFAULT NULL,
  `registrado` int(11) DEFAULT 0,
  `afi_asist` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `afi_registros_medica`
--

INSERT INTO `afi_registros_medica` (`id`, `id_informe_afi`, `afi_fecha`, `afi_nombre`, `registrado`, `afi_asist`) VALUES
(1, 4, '2025-05-29', '23', 23, 23),
(2, 4, '2025-05-30', '23', 23, 23),
(3, 4, '2025-06-28', '23', 23, 23),
(9, 29, '2025-07-01', '1', 69, 69),
(11, 31, '2025-07-01', '1', 69, 69);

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
(1, 1, '2025-01-26', 'Afi1', 59, 54),
(2, 1, '2025-01-23', 'Afi2', 176, 172),
(3, 2, '2025-02-19', 'Afi3', 124, 78),
(4, 2, '2025-02-16', 'Afi4', 175, 42),
(5, 3, '2025-03-25', 'Afi5', 117, 55),
(6, 3, '2025-03-09', 'Afi6', 139, 134),
(7, 4, '2025-04-15', 'Afi7', 79, 62),
(8, 4, '2025-04-17', 'Afi8', 78, 73),
(9, 5, '2025-05-23', 'Afi9', 54, 38),
(10, 5, '2025-05-11', 'Afi10', 146, 96),
(11, 6, '2025-06-15', 'Afi11', 126, 119),
(12, 6, '2025-06-07', 'Afi12', 153, 65),
(13, 7, '2025-07-07', 'Afi13', 103, 83),
(14, 7, '2025-07-20', 'Afi14', 142, 93),
(15, 8, '2025-08-18', 'Afi15', 82, 52),
(16, 8, '2025-08-20', 'Afi16', 71, 37),
(17, 9, '2025-09-17', 'Afi17', 55, 49),
(18, 9, '2025-09-14', 'Afi18', 103, 61),
(19, 10, '2025-10-23', 'Afi19', 79, 67),
(20, 10, '2025-10-24', 'Afi20', 50, 38),
(21, 13, '2025-06-16', 'PEPE', 1, 1),
(22, 13, '2025-06-16', 'AN', 2, 2),
(23, 14, '2025-02-02', '29', 29, 29),
(24, 15, '2008-08-08', '88', 8, 8),
(25, 15, '2008-08-08', '8', 8, 88),
(26, 15, '2008-08-08', '8', 8, 8),
(27, 16, '2008-01-07', '7', 7, 77),
(28, 16, '2004-08-07', '7', 7, 7),
(29, 16, '2004-07-07', '7', 7, 7);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `informes_fisica`
--

CREATE TABLE `informes_fisica` (
  `id` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `fisica_primera_vez` int(11) DEFAULT 0,
  `fisica_expedientes_pvez` int(11) DEFAULT 0,
  `fisica_subsecuentes` int(11) DEFAULT 0,
  `fisica_total_est` int(11) DEFAULT 0,
  `fisica_estudiantes_exito` int(11) DEFAULT 0,
  `suma_pruebas_fisicas` int(11) DEFAULT 0,
  `fisica_flexibilidad` int(11) DEFAULT 0,
  `fisica_fuerza_muscular` int(11) DEFAULT 0,
  `fisica_resistencia_fisica` int(11) DEFAULT 0,
  `fisica_registro_sg` int(11) DEFAULT 0,
  `fisica_asistencia_sg` int(11) DEFAULT 0,
  `fisica_notas` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `informes_fisica`
--

INSERT INTO `informes_fisica` (`id`, `fecha`, `fecha_creacion`, `fisica_primera_vez`, `fisica_expedientes_pvez`, `fisica_subsecuentes`, `fisica_total_est`, `fisica_estudiantes_exito`, `suma_pruebas_fisicas`, `fisica_flexibilidad`, `fisica_fuerza_muscular`, `fisica_resistencia_fisica`, `fisica_registro_sg`, `fisica_asistencia_sg`, `fisica_notas`) VALUES
(1, '2025-11-01', '2025-06-20 18:53:11', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(2, '2025-08-01', '2025-06-20 18:56:19', 1, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(3, '2012-01-01', '2025-06-20 19:25:43', 9, 9, 9, 9, 9, 9, 90, 9, 9, 9, 9, 'HOLAAAAAA');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `informes_medica`
--

CREATE TABLE `informes_medica` (
  `id` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `medica_primera_vez` int(11) DEFAULT 0,
  `medica_expedientes_pvez` int(11) DEFAULT 0,
  `medica_subsecuentes` int(11) DEFAULT 0,
  `medica_total_estudiantes` int(11) DEFAULT 0,
  `medica_estudiantes_exito` int(11) DEFAULT 0,
  `medica_referidos_cantidad` int(11) DEFAULT 0,
  `medica_referidos_area` text DEFAULT NULL,
  `medica_referidos_contrarreferencia` int(11) DEFAULT 0,
  `medica_registro_grupales` int(11) DEFAULT 0,
  `medica_asistencia_grupales` int(11) DEFAULT 0,
  `medica_estudiantes_atendidos` int(11) DEFAULT 0,
  `medica_covid_confirmados` int(11) DEFAULT 0,
  `medica_covid_sospechosos` int(11) DEFAULT 0,
  `medica_influenza_confirmados` int(11) DEFAULT 0,
  `medica_influenza_sospechosos` int(11) DEFAULT 0,
  `medica_estudiantes_descartados` int(11) DEFAULT 0,
  `medica_no_criterios` int(11) DEFAULT 0,
  `medica_ep_inscritos` int(11) DEFAULT 0,
  `medica_ep_inscritos_pvez` int(11) DEFAULT 0,
  `medica_ep_subsecuentes` int(11) DEFAULT 0,
  `medica_notas` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `informes_medica`
--

INSERT INTO `informes_medica` (`id`, `fecha`, `fecha_creacion`, `medica_primera_vez`, `medica_expedientes_pvez`, `medica_subsecuentes`, `medica_total_estudiantes`, `medica_estudiantes_exito`, `medica_referidos_cantidad`, `medica_referidos_area`, `medica_referidos_contrarreferencia`, `medica_registro_grupales`, `medica_asistencia_grupales`, `medica_estudiantes_atendidos`, `medica_covid_confirmados`, `medica_covid_sospechosos`, `medica_influenza_confirmados`, `medica_influenza_sospechosos`, `medica_estudiantes_descartados`, `medica_no_criterios`, `medica_ep_inscritos`, `medica_ep_inscritos_pvez`, `medica_ep_subsecuentes`, `medica_notas`) VALUES
(4, '2025-01-01', '2025-06-19 20:46:23', 23, 23, 23, 23, NULL, 2, NULL, 23, 23, 23, 23, 0, 23, 23, 23, 23, 23, 23, 23, 23, NULL),
(13, '2025-02-01', '2025-06-19 20:56:09', 10, 0, 0, 0, NULL, 0, NULL, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, NULL),
(20, '2025-03-01', '2025-06-19 21:28:11', 10, 0, 0, 0, NULL, 0, NULL, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, NULL),
(29, '2016-01-01', '2025-06-20 15:49:08', 12, 12, 12, 12, NULL, 200, NULL, 6, 19, 19, 2232, 0, 2323223, 32, 32, 32, 326, 32, 32, 23, NULL),
(31, '2016-07-01', '2025-06-20 18:05:03', 12, 12, 12, 12, NULL, 200, NULL, 6, 19, 19, 2232, 0, 2323223, 32, 32, 32, 326, 32, 32, 23, NULL);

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
(1, '2025-01-01', 10, 43, 12, 147, 115, 11, 103, 103, 146, 'Notas 1', '2025-06-16 14:11:12'),
(2, '2025-02-01', 13, 52, 12, 185, 134, 11, 101, 101, 159, 'Notas 2', '2025-06-16 14:11:12'),
(3, '2025-03-01', 10, 46, 11, 153, 161, 10, 147, 147, 167, 'Notas 3', '2025-06-16 14:11:12'),
(4, '2025-04-01', 14, 52, 18, 158, 137, 20, 137, 137, 193, 'Notas 4', '2025-06-16 14:11:12'),
(5, '2025-05-01', 10, 40, 17, 151, 156, 17, 156, 156, 170, 'Notas 5', '2025-06-16 14:11:12'),
(6, '2025-06-01', 15, 42, 18, 107, 120, 20, 129, 129, 155, 'Notas 6', '2025-06-16 14:11:12'),
(7, '2025-07-01', 14, 54, 19, 126, 112, 12, 168, 168, 138, 'Notas 7', '2025-06-16 14:11:12'),
(8, '2025-08-01', 18, 42, 10, 113, 192, 13, 117, 117, 189, 'Notas 8', '2025-06-16 14:11:12'),
(9, '2025-09-01', 13, 47, 13, 178, 136, 20, 198, 198, 128, 'Notas 9', '2025-06-16 14:11:12'),
(10, '2025-10-01', 18, 44, 18, 118, 179, 12, 164, 164, 190, 'Notas 10', '2025-06-16 14:11:12'),
(11, '2025-11-01', 15, 42, 17, 191, 175, 20, 167, 167, 118, 'Notas 11', '2025-06-16 14:11:12'),
(12, '2025-12-01', 18, 45, 18, 147, 132, 18, 199, 199, 148, 'Notas 12', '2025-06-16 14:11:12'),
(13, '2025-08-01', 12, 10, 1, 1, 1, 1, 100, 90, 1, 'ALGO bien', '2025-06-16 14:18:37'),
(14, '2021-01-01', 20, 20, 20, 20, 2020, 2020, 202, 20, 20202, 'NASHE', '2025-06-17 15:04:45'),
(15, '2025-06-01', 12, 8, 8, 8, 8, 8, 8, 8, 8, '8', '2025-06-17 15:08:07'),
(16, '2025-02-01', 0, 7, 7, 7, 7, 7, 7, 1, 7, '77', '2025-06-17 15:08:55');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `afi_registros_fisica`
--
ALTER TABLE `afi_registros_fisica`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_informe_afi` (`id_informe_afi`);

--
-- Indices de la tabla `afi_registros_medica`
--
ALTER TABLE `afi_registros_medica`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_informe_afi` (`id_informe_afi`);

--
-- Indices de la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  ADD PRIMARY KEY (`id`),
  ADD KEY `afi_nutri_id` (`afi_nutri_id`);

--
-- Indices de la tabla `informes_fisica`
--
ALTER TABLE `informes_fisica`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `informes_medica`
--
ALTER TABLE `informes_medica`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `fecha` (`fecha`);

--
-- Indices de la tabla `informes_nutricion`
--
ALTER TABLE `informes_nutricion`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `afi_registros_fisica`
--
ALTER TABLE `afi_registros_fisica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `afi_registros_medica`
--
ALTER TABLE `afi_registros_medica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT de la tabla `informes_fisica`
--
ALTER TABLE `informes_fisica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `informes_medica`
--
ALTER TABLE `informes_medica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT de la tabla `informes_nutricion`
--
ALTER TABLE `informes_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `afi_registros_fisica`
--
ALTER TABLE `afi_registros_fisica`
  ADD CONSTRAINT `afi_registros_fisica_ibfk_1` FOREIGN KEY (`id_informe_afi`) REFERENCES `informes_fisica` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `afi_registros_medica`
--
ALTER TABLE `afi_registros_medica`
  ADD CONSTRAINT `afi_registros_medica_ibfk_1` FOREIGN KEY (`id_informe_afi`) REFERENCES `informes_medica` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  ADD CONSTRAINT `afi_registros_nutricion_ibfk_1` FOREIGN KEY (`afi_nutri_id`) REFERENCES `informes_nutricion` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

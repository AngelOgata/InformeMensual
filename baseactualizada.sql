-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 18-07-2025 a las 21:42:41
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
(20, 11, '2025-05-16', 'RETO PASSWORD 10,000 pasos por tu salud', 113, 7),
(24, 28, '2025-02-17', 'ACTIVATE EN CASA', 12, 1),
(25, 28, '2025-02-20', 'ACTIVATE EN CASA', 13, 6),
(26, 28, '2025-02-21', 'ACTIVATE EN CASA', 18, 4),
(27, 29, '2025-03-24', 'Actívate con ligas de resistencia', 9, 10),
(28, 29, '2025-03-27', 'Actívate con ligas de resistencia', 14, 8),
(29, 29, '2025-03-28', 'Actívate con ligas de resistencia', 11, 9),
(30, 31, '2025-05-26', 'Taller de defensa personal', 48, 15),
(31, 31, '2025-05-29', 'Taller de defensa personal', 52, 15),
(32, 31, '2025-05-30', 'Taller de defensa personal', 55, 9);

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
(20, 47, '2025-06-10', 'ITS a thing', 126, 67),
(21, 48, '2025-07-10', '02', 932, 38),
(22, 48, '2025-07-02', 'hdsbnds', 988, 39),
(24, 59, '2025-07-10', 'El poder del sueño', 101, 57),
(25, 60, '2025-05-19', 'FOCUS POCCUS', 104, 32);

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
(45, 36, '2025-07-17', 'pincheca', 69, 69),
(46, 39, '2025-07-11', '1', 1, 1),
(47, 40, '1990-02-02', '2', 2, 2),
(48, 40, '1990-02-02', '2', 2, 2),
(49, 40, '1990-02-02', '2', 22, 2);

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
(11, '2025-06-01', '2025-07-02 17:28:15', 9, 9, 7, 16, 16, 27, 9, 9, 9, 113, 7, ''),
(26, '2025-01-01', '2025-07-17 15:06:30', 7, 7, 1, 8, 8, 21, 3, 3, 3, 0, 0, ''),
(28, '2025-02-01', '2025-07-17 15:15:30', 42, 42, 5, 47, 47, 107, 47, 47, 13, 43, 12, ''),
(29, '2025-03-01', '2025-07-17 15:20:25', 22, 22, 38, 60, 60, 22, 22, 22, 22, 43, 27, ''),
(30, '2025-04-01', '2025-07-17 15:23:23', 6, 6, 16, 22, 21, 21, 6, 6, 9, 0, 0, ''),
(31, '2025-05-01', '2025-07-17 15:31:25', 15, 15, 11, 26, 45, 45, 3, 3, 3, 155, 39, '');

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
(47, '2025-02-01', '2025-06-30 22:12:09', 58, 58, 31, 89, 3, 8, 'Neurologia', 0, 3, 67, 42, 0, 1, 8, 3, 25, 5, 262, 8, 9, NULL),
(48, '2025-06-01', '2025-07-01 17:00:50', 12, 12, 13, 25, 13, 3, '2 Neurologia, 1 M.Prev', 0, 60, 27, 41, 18, 2, 0, 1, 18, 2, 298, 1, 8, NULL),
(55, '2025-04-01', '2025-07-02 20:34:32', 17, 17, 20, 37, 20, 7, '5 Neurologia, 1 M Fam, 1M  prev', 0, 0, 0, 15, 0, 0, 3, 1, 7, 3, 283, 8, 7, NULL),
(58, '2025-01-01', '2025-07-16 22:41:51', 11, 11, 9, 20, 9, 1, 'Neurologia', 0, 0, 0, 6, 0, 0, 3, 0, 2, 1, 254, 5, 5, NULL),
(59, '2025-03-01', '2025-07-16 22:46:01', 38, 38, 46, 84, 46, 13, 'Neurología', 0, 101, 57, 27, 0, 0, 4, 0, 16, 7, 275, 13, 11, NULL),
(60, '2025-05-01', '2025-07-16 22:51:24', 38, 38, 36, 74, 36, 5, 'Neurologia', 0, 104, 32, 88, 0, 4, 3, 1, 39, 5, 297, 14, 18, NULL);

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
  `total_est` int(11) DEFAULT 0,
  `nutricion_estudiantes_exito` int(11) DEFAULT 0,
  `total_sesiones` int(11) DEFAULT 0,
  `inbody_pruebas_totales` int(11) DEFAULT 0,
  `tipo_obeso_sarcopenico` int(11) DEFAULT 0,
  `tipo_obeso` int(11) DEFAULT 0,
  `tipo_atletico` int(11) DEFAULT 0,
  `tipo_equilibrado` int(11) DEFAULT 0,
  `tipo_otro` int(11) DEFAULT 0,
  `reg_grupal` int(11) DEFAULT 0,
  `asist_grupal` int(11) DEFAULT 0,
  `afi_notas` text DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `informes_nutricion`
--

INSERT INTO `informes_nutricion` (`id`, `fecha`, `primera_vez`, `expedientes`, `subs_estudiantes`, `total_est`, `nutricion_estudiantes_exito`, `total_sesiones`, `inbody_pruebas_totales`, `tipo_obeso_sarcopenico`, `tipo_obeso`, `tipo_atletico`, `tipo_equilibrado`, `tipo_otro`, `reg_grupal`, `asist_grupal`, `afi_notas`, `fecha_creacion`) VALUES
(22, '2025-02-01', 89, 89, 65, 169, 169, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'SIN AFIS', '2025-06-30 22:13:22'),
(23, '2025-06-01', 25, 25, 2, 27, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'Solamente se han visto 2 pacientes subsecuentes en el mes, por lo tanto solo se tienen 2 pacientes con éxito. ', '2025-07-01 17:02:25'),
(25, '2025-01-01', 17, 17, 14, 30, 14, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-01 18:29:29'),
(27, '2024-12-01', 1, 1, 15, 16, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-02 19:49:12'),
(28, '2023-12-01', 3, 3, 27, 29, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-02 20:36:51'),
(31, '2025-03-01', 23, 23, 61, 84, 61, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-17 14:46:50'),
(33, '2025-04-01', 24, 24, 62, 78, 62, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-17 14:51:21'),
(34, '2025-05-01', 44, 44, 65, 102, 65, 0, 0, 0, 0, 0, 0, 0, 0, 0, '', '2025-07-17 14:52:18'),
(35, '2025-12-01', 7, 7, 77, 7, 7, 77, 7, 7, 7, 7, 7, 7, 7, 7, '', '2025-07-17 17:16:03'),
(36, '2042-01-01', 69, 69, 69, 69, 69, 69, 69, 69, 69, 69, 69, 69, 69, 69, '6969696969', '2025-07-17 18:00:33'),
(37, '2039-11-01', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, '', '2025-07-17 18:27:16'),
(38, '2037-02-01', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 'tgvbhj', '2025-07-17 18:29:40'),
(39, '2044-01-01', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 'cfvgbhnjk', '2025-07-17 18:43:20'),
(40, '2036-07-01', 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, '2bhxdyfgcuhdijk', '2025-07-17 18:46:47');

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
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `fecha` (`fecha`);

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
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `fecha` (`fecha`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `afi_registros_fisica`
--
ALTER TABLE `afi_registros_fisica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=33;

--
-- AUTO_INCREMENT de la tabla `afi_registros_medica`
--
ALTER TABLE `afi_registros_medica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT de la tabla `afi_registros_nutricion`
--
ALTER TABLE `afi_registros_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50;

--
-- AUTO_INCREMENT de la tabla `informes_fisica`
--
ALTER TABLE `informes_fisica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT de la tabla `informes_medica`
--
ALTER TABLE `informes_medica`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=63;

--
-- AUTO_INCREMENT de la tabla `informes_nutricion`
--
ALTER TABLE `informes_nutricion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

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

-- Script SQL para la base de datos de reservas de laboratorios
-- Crear base de datos
CREATE DATABASE IF NOT EXISTS web_reservas;
USE web_reservas;

-- Tabla de docentes
CREATE TABLE IF NOT EXISTS docentes (
  id_docente INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(100) NOT NULL UNIQUE
);

-- Tabla de laboratorios
CREATE TABLE IF NOT EXISTS laboratorios (
  id_laboratorio INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  capacidad INT NOT NULL
);

-- Tabla de asignaturas
CREATE TABLE IF NOT EXISTS asignaturas (
  id_asignatura INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  codigo VARCHAR(20) NOT NULL UNIQUE
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
  id_reserva INT AUTO_INCREMENT PRIMARY KEY,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  observacion VARCHAR(200),
  id_docente INT NOT NULL,
  id_laboratorio INT NOT NULL,
  id_asignatura INT NOT NULL,
  FOREIGN KEY (id_docente) REFERENCES docentes(id_docente),
  FOREIGN KEY (id_laboratorio) REFERENCES laboratorios(id_laboratorio),
  FOREIGN KEY (id_asignatura) REFERENCES asignaturas(id_asignatura),
  UNIQUE KEY unique_reserva (fecha, hora, id_laboratorio)
);

-- Insertar datos de ejemplo en docentes
INSERT INTO docentes (nombre, correo) VALUES
('Dr. Carlos González', 'carlos.gonzalez@institución.com'),
('Ing. María López', 'maria.lopez@institución.com'),
('Lic. Juan Rodríguez', 'juan.rodriguez@institución.com');

-- Insertar datos de ejemplo en laboratorios
INSERT INTO laboratorios (nombre, capacidad) VALUES
('Lab A - Piso 1', 30),
('Lab B - Piso 1', 25),
('Lab C - Piso 2', 35),
('Lab D - Piso 3', 20);

-- Insertar datos de ejemplo en asignaturas
INSERT INTO asignaturas (nombre, codigo) VALUES
('Programación I', 'PROG-101'),
('Programación II', 'PROG-102'),
('Bases de Datos', 'BD-201'),
('Redes', 'RED-301'),
('Sistemas Operativos', 'SO-302');

-- Insertar algunas reservas de ejemplo
INSERT INTO reservas (fecha, hora, observacion, id_docente, id_laboratorio, id_asignatura) VALUES
('2026-05-20', '08:00', 'Clase práctica de arrays', 1, 1, 1),
('2026-05-20', '10:00', 'Evaluación de SQL', 2, 3, 3),
('2026-05-21', '09:00', 'Taller de conexiones de BD', 3, 2, 3);

-- Veterinary database (easy version)
DROP DATABASE IF EXISTS veterinary_easy;
CREATE DATABASE veterinary_easy;
USE veterinary_easy;

-- Table: clients
DROP TABLE IF EXISTS clients;
CREATE TABLE clients (
  id_client int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name varchar(100) NOT NULL,
  identification varchar(50) NOT NULL UNIQUE,
  email varchar(100) DEFAULT NULL,
  phone varchar(30) DEFAULT NULL,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
);

-- Table: pets
DROP TABLE IF EXISTS pets;
CREATE TABLE pets (
  id_pet int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name varchar(100) NOT NULL,
  species varchar(50) NOT NULL,
  breed varchar(100) DEFAULT NULL,
  birth_year year DEFAULT NULL,
  owner_id int,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp,
  FOREIGN KEY (owner_id) REFERENCES clients(id_client) ON DELETE SET NULL ON UPDATE CASCADE
);

-- Table: appointments
DROP TABLE IF EXISTS appointments;
CREATE TABLE appointments (
  id_appointment int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  id_client int,
  id_pet int,
  appointment_date date NOT NULL,
  service varchar(100) NOT NULL,
  status enum('scheduled','completed','cancelled') DEFAULT NULL,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp,
  FOREIGN KEY (id_client) REFERENCES clients(id_client) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (id_pet) REFERENCES pets(id_pet) ON DELETE SET NULL ON UPDATE CASCADE
);

-- Sample selects
select * from clients;
select * from pets;
select * from appointments;
CREATE DATABASE IF NOT EXISTS caryourway_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE caryourway_db;

CREATE TABLE Agence (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        nom VARCHAR(100) NOT NULL,
                        ville VARCHAR(100) NOT NULL,
                        adresse TEXT,
                        pays VARCHAR(100) NOT NULL
);

CREATE TABLE Client (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        nom VARCHAR(50) NOT NULL,
                        prenom VARCHAR(50) NOT NULL,
                        email VARCHAR(100) NOT NULL UNIQUE,
                        mdp VARCHAR(255) NOT NULL,
                        date_naissance DATE,
                        adresse TEXT,
                        telephone VARCHAR(50),
                        date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                        date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE Vehicule (
                          id INT AUTO_INCREMENT PRIMARY KEY,
                          modele VARCHAR(50) NOT NULL,
                          marque VARCHAR(50) NOT NULL,
                          categorie VARCHAR(50) NOT NULL,
                          immatriculation VARCHAR(20) NOT NULL UNIQUE,
                          disponible BOOLEAN DEFAULT TRUE,
                          tarif DECIMAL(10, 2) NOT NULL,
                          agence_depart INT,
                          agence_retour INT,
                          CONSTRAINT fk_vehicule_agence_depart FOREIGN KEY (agence_depart) REFERENCES Agence(id),
                          CONSTRAINT fk_vehicule_agence_retour FOREIGN KEY (agence_retour) REFERENCES Agence(id)
);

CREATE TABLE Message (
                         id INT AUTO_INCREMENT PRIMARY KEY,
                         sujet VARCHAR(255),
                         contenu TEXT NOT NULL,
                         type VARCHAR(50),
                         statut VARCHAR(50) DEFAULT 'NON_LU',
                         date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                         date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                         utilisateur_id INT NOT NULL,
                         CONSTRAINT fk_message_client FOREIGN KEY (utilisateur_id) REFERENCES Client(id) ON DELETE CASCADE
);

CREATE TABLE Reservation (
                             id INT AUTO_INCREMENT PRIMARY KEY,
                             date_depart TIMESTAMP NOT NULL,
                             date_retour TIMESTAMP NOT NULL,
                             tarif_total DECIMAL(10, 2) NOT NULL,
                             statut VARCHAR(50) DEFAULT 'EN_ATTENTE',
                             date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                             date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                             vehicule_id INT NOT NULL,
                             utilisateur_id INT NOT NULL,
                             CONSTRAINT fk_reservation_vehicule FOREIGN KEY (vehicule_id) REFERENCES Vehicule(id),
                             CONSTRAINT fk_reservation_client FOREIGN KEY (utilisateur_id) REFERENCES Client(id)
);

CREATE TABLE Paiement (
                          id INT AUTO_INCREMENT PRIMARY KEY,
                          montant DECIMAL(10, 2) NOT NULL,
                          statut VARCHAR(50) NOT NULL,
                          mode_paiement VARCHAR(50),
                          date_transaction TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                          reservation_id INT NOT NULL UNIQUE,
                          CONSTRAINT fk_paiement_reservation FOREIGN KEY (reservation_id) REFERENCES Reservation(id)
);
-- Recrée la base SmartStage (MySQL) à partir du modèle Prisma `stages`.

CREATE DATABASE IF NOT EXISTS smartstage
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartstage;

CREATE TABLE IF NOT EXISTS stages (
  id INT NOT NULL AUTO_INCREMENT,
  titre VARCHAR(150) NOT NULL,
  entreprise VARCHAR(100) NOT NULL,
  ville VARCHAR(100) NOT NULL,
  domaine VARCHAR(100) NOT NULL,
  duree VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
  ('Stage React', 'WebTech', 'Casablanca', 'Développement Web', '3 mois', 'Créer des interfaces React.'),
  ('Stage Data Science', 'DataLab', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyser des données.'),
  ('Stage Backend', 'SoftSolutions', 'Béni Mellal', 'Développement Web', '2 mois', 'Concevoir des API REST.'),
  ('Stage Machine Learning', 'AI Factory', 'Casablanca', 'Intelligence Artificielle', '6 mois', 'Tester des modèles ML.'),
  ('Stage VX', 'AI Factory', 'USA', 'Intelligence Artificielle', '12 mois', 'Tester des modèles ML.');

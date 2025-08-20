const pool = require("../services/db");

const SQLSTATEMENT = `

  DROP TABLE IF EXISTS Adoptcenter;
  DROP TABLE IF EXISTS Player;
  DROP TABLE IF EXISTS Jobcompletion;
  DROP TABLE IF EXISTS Playerpets;
  DROP TABLE IF EXISTS Jobs;
  DROP TABLE IF EXISTS User;  
  DROP TABLE IF EXISTS reviews ;

  CREATE TABLE Adoptcenter (
    pet_id INT PRIMARY KEY AUTO_INCREMENT,
    name TEXT NOT NULL,
    breed TEXT NOT NULL,
    cost INT
  );

  CREATE TABLE User (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL,
    points INT,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
  );

  CREATE TABLE Jobs (
    job_id INT PRIMARY KEY AUTO_INCREMENT,
    job TEXT NOT NULL,
    reward INT NOT NULL
  );

  CREATE TABLE Jobcompletion (
    complete_id INT PRIMARY KEY AUTO_INCREMENT,
    job_id INT NOT NULL,
    user_id INT NOT NULL,
    completed TINYINT(1),
  );

  CREATE TABLE Userpets (
    upets_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    pet_name VARCHAR(255) NOT NULL,
    breed TEXT NOT NULL,
  );

  create table reviews (
  review_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  username VARCHAR(255) NOT NULL,
  rating INT NOT NULL,
  review TEXT 
  );

  INSERT INTO Adoptcenter (name, breed, cost) VALUES 
    ('pet 1', 'British Shorthair', 250),
    ('pet 2', 'Golden Retriever', 250),
    ('pet 3', 'Hamster', 250);

  INSERT INTO Jobs (job, reward) VALUES 
    ('Dog Walking', 20),
    ('Pet Sitting', 50),
    ('Grooming Assistant', 35);
  `
;

pool.query(SQLSTATEMENT, (error, results, fields) => {
  if (error) {
    console.error("Error creating tables:", error);
  } else {
    console.log("Tables created successfully:", results);
  }
  process.exit();
});


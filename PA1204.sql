CREATE DATABASE CustomerDB;

Use CustomerDb;

CREATE TABLE Customers (
    CustomerID INT,
    CustomerName VARCHAR(250),
    CustomerEmail Varchar(250),
    Age INT,
    Gender varchar(250)
);

Insert into Customers(CustomerID, CustomerName, CustomerEmail, Age, Gender)
Values(001, "Shaan Shaan", "Shaan@gmail.com", 20, "Female"),
(002, "Titi", "Titi@gmail.com", 20, "Male"),
(003, "Tlotli", "Tlotli@gmail.com", 27, "Male"),
(005, "Caity", "Caity@gmail.com", 22, "Female");

SELECT *
FROM Customers
WHERE Age > 20;
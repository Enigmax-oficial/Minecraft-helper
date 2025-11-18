-- Create a new database container
CREATE DATABASE MyShopDB;
GO

-- Switch to use that database
USE MyShopDB;
GO

-- Create a table
CREATE TABLE Customers (
    ID int identity(1,1) primary key,
    FirstName varchar(50),
    LastName varchar(50)
);
GO

-- Add data
INSERT INTO Customers (FirstName, LastName)
VALUES ('John', 'Doe');
GO

-- View data
SELECT * FROM Customers;
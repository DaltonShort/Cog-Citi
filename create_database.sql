-- Create the employee database
CREATE DATABASE IF NOT EXISTS employee_db;

-- Use the database
USE employee_db;

-- Create the employees table
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    salary DECIMAL(10,2) NOT NULL
);

-- Optional: Insert sample data
INSERT INTO employees (name, department, salary) VALUES
('John Doe', 'Engineering', 75000.00),
('Jane Smith', 'Marketing', 65000.00),
('Bob Johnson', 'Sales', 55000.00);

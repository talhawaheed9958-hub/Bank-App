CREATE DATABASE IF NOT EXISTS bankapp;
USE bankapp;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(15) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  account_number VARCHAR(16) UNIQUE NOT NULL,
  balance DECIMAL(15, 2) DEFAULT 10000.00,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_id INT,
  receiver_id INT,
  type ENUM('credit', 'debit', 'transfer', 'mobile_load', 'deposit', 'withdraw') NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  description VARCHAR(255),
  reference_no VARCHAR(20) UNIQUE NOT NULL,
  status ENUM('pending', 'completed', 'failed') DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Mobile Load Packages Table
CREATE TABLE IF NOT EXISTS mobile_load_packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  network VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255),
  validity VARCHAR(50)
);

-- Beneficiaries Table (NEW)
CREATE TABLE IF NOT EXISTS beneficiaries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  account_number VARCHAR(16) NOT NULL,
  bank VARCHAR(100) DEFAULT 'BankApp',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Notifications Table (NEW)
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  type VARCHAR(50) DEFAULT 'info',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Scheduled Transfers Table (NEW)
CREATE TABLE IF NOT EXISTS scheduled_transfers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  account_number VARCHAR(16) NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  description VARCHAR(255),
  scheduled_date DATE NOT NULL,
  repeat_type ENUM('once','weekly','monthly') DEFAULT 'once',
  status ENUM('pending','completed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert demo mobile packages
INSERT INTO mobile_load_packages (network, amount, description, validity) VALUES
('Jazz', 50.00, 'Jazz Super Karachi 50', '3 Days'),
('Jazz', 100.00, 'Jazz Monthly Basic', '30 Days'),
('Jazz', 200.00, 'Jazz Monthly Plus', '30 Days'),
('Telenor', 50.00, 'Telenor Talkshawk 50', '3 Days'),
('Telenor', 100.00, 'Telenor Monthly 100', '30 Days'),
('Telenor', 200.00, 'Telenor Monthly 200', '30 Days'),
('Zong', 50.00, 'Zong Super 50', '3 Days'),
('Zong', 100.00, 'Zong Monthly 100', '30 Days'),
('Ufone', 50.00, 'Ufone Super Card 50', '3 Days'),
('Ufone', 100.00, 'Ufone Monthly 100', '30 Days');

-- Insert demo user (password: Demo@1234)
INSERT INTO users (full_name, email, phone, password_hash, account_number, balance) VALUES
('Ali Hassan', 'ali@demo.com', '03001234567', '$2b$10$ExampleHashHereDoNotUse', '1234567890123456', 50000.00);

-- Indexes for performance
CREATE INDEX idx_transactions_sender ON transactions(sender_id);
CREATE INDEX idx_transactions_receiver ON transactions(receiver_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_account ON users(account_number);
CREATE INDEX idx_beneficiaries_user ON beneficiaries(user_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_scheduled_user ON scheduled_transfers(user_id);

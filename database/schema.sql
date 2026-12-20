CREATE DATABASE IF NOT EXISTS crm_db;
USE crm_db;

CREATE TABLE IF NOT EXISTS companies (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  industry VARCHAR(100),
  website VARCHAR(200),
  phone VARCHAR(30),
  email VARCHAR(150),
  city VARCHAR(100),
  status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(80) NOT NULL,
  last_name VARCHAR(80),
  email VARCHAR(150),
  phone VARCHAR(30),
  designation VARCHAR(100),
  company_id BIGINT NOT NULL,
  CONSTRAINT fk_contact_company FOREIGN KEY (company_id) REFERENCES companies(id)
);

CREATE TABLE IF NOT EXISTS leads (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  source VARCHAR(40),
  status VARCHAR(40) NOT NULL DEFAULT 'NEW',
  rating VARCHAR(30),
  notes TEXT,
  company_id BIGINT NOT NULL,
  contact_id BIGINT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lead_company FOREIGN KEY (company_id) REFERENCES companies(id),
  CONSTRAINT fk_lead_contact FOREIGN KEY (contact_id) REFERENCES contacts(id)
);

CREATE TABLE IF NOT EXISTS activities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  type VARCHAR(30) NOT NULL,
  subject VARCHAR(180) NOT NULL,
  due_date DATE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  outcome VARCHAR(500),
  notes TEXT,
  lead_id BIGINT NOT NULL,
  CONSTRAINT fk_activity_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
);

CREATE TABLE IF NOT EXISTS opportunities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(180) NOT NULL,
  amount DECIMAL(14,2) NOT NULL DEFAULT 0,
  stage VARCHAR(40) NOT NULL DEFAULT 'PROSPECTING',
  probability INT NOT NULL DEFAULT 10,
  expected_close_date DATE,
  lead_id BIGINT NOT NULL,
  CONSTRAINT fk_opportunity_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
);

INSERT INTO companies(name, industry, website, phone, email, city, status)
SELECT 'ABC Constructions', 'Construction', 'https://example.com', '0801234567',
       'info@example.com', 'Bengaluru', 'ACTIVE'
WHERE NOT EXISTS (SELECT 1 FROM companies WHERE name='ABC Constructions');
ALTER USER 'root'@'localhost' IDENTIFIED BY 'SreerAga@456';
FLUSH PRIVILEGES;

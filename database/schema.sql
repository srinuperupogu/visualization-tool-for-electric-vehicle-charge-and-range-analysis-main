CREATE DATABASE IF NOT EXISTS ev_dashboard;
USE ev_dashboard;

CREATE TABLE IF NOT EXISTS ev_models (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand VARCHAR(128) NOT NULL,
  model_name VARCHAR(256) NOT NULL,
  range_km INT NULL,
  efficiency_wh_km DECIMAL(8,2) NULL,
  price_euro DECIMAL(12,2) NULL,
  top_speed_kmh INT NULL,
  acceleration_seconds DECIMAL(6,2) NULL,
  drivetrain VARCHAR(64) NULL,
  seats INT NULL,
  battery_capacity_kwh DECIMAL(8,2) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS charging_stations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  region VARCHAR(128) NULL,
  address TEXT NULL,
  latitude DECIMAL(10,7) NULL,
  longitude DECIMAL(10,7) NULL,
  charger_type VARCHAR(64) NULL,
  charger_power VARCHAR(64) NULL,
  service_type VARCHAR(64) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  email VARCHAR(128) NOT NULL,
  message TEXT NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ev_brand ON ev_models(brand);
CREATE INDEX idx_ev_range ON ev_models(range_km);
CREATE INDEX idx_station_region ON charging_stations(region);

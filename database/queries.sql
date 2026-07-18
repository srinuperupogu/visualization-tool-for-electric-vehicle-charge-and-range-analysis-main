USE ev_dashboard;

DROP PROCEDURE IF EXISTS sp_ev_price_range;
DROP VIEW IF EXISTS vw_ev_price_summary;

-- Sample insert statements for EV models.
INSERT INTO ev_models (brand, model_name, range_km, efficiency_wh_km, price_euro, top_speed_kmh, acceleration_seconds, drivetrain, seats, battery_capacity_kwh)
VALUES
('Tesla', 'Model 3 Long Range Dual Motor', 450, 161.0, 55480.00, 233, 4.6, 'AWD', 5, 75.0),
('Volkswagen', 'ID.3 Pure', 270, 167.0, 30000.00, 160, 10.0, 'RWD', 5, 45.0),
('Polestar', '2', 400, 181.0, 56440.00, 210, 4.7, 'AWD', 5, 75.0);

-- Sample insert statements for charging stations.
INSERT INTO charging_stations (region, address, latitude, longitude, charger_type, charger_power, service_type)
VALUES
('NDMC', 'Prithviraj Market, Rabindra Nagar, New Delhi', 28.6007255, 77.2262524, 'DC-001', '15 kW', 'Self Service'),
('NDMC', 'Outside RWA Park, Jor Bagh Market, New Delhi', 28.5883031, 77.2176972, 'DC-001', '15 kW', 'Self Service');

-- Analytical query examples.
SELECT brand, model_name, range_km, price_euro, (range_km / price_euro) AS range_per_euro
FROM ev_models
WHERE price_euro > 0
ORDER BY range_per_euro DESC
LIMIT 10;

SELECT drivetrain, AVG(efficiency_wh_km) AS avg_efficiency, AVG(range_km) AS avg_range, COUNT(*) AS models
FROM ev_models
GROUP BY drivetrain
ORDER BY avg_range DESC;

SELECT COUNT(*) AS station_count, region
FROM charging_stations
GROUP BY region
ORDER BY station_count DESC;

SELECT brand, COUNT(*) AS model_count
FROM ev_models
GROUP BY brand
HAVING model_count > 1
ORDER BY model_count DESC;

SELECT AVG(price_euro) AS avg_price, MIN(price_euro) AS min_price, MAX(price_euro) AS max_price
FROM ev_models;

SELECT brand, AVG(price_euro) AS avg_price, AVG(range_km) AS avg_range
FROM ev_models
GROUP BY brand
ORDER BY avg_price ASC;

SELECT e.brand,
       e.model_name,
       e.range_km,
       s.region,
       s.charger_power
FROM ev_models e
CROSS JOIN charging_stations s
WHERE s.region = 'NDMC'
LIMIT 10;

SELECT drivetrain, COUNT(*) AS count_models, AVG(range_km) AS avg_range
FROM ev_models
GROUP BY drivetrain;

SELECT brand, model_name,
       CASE
         WHEN price_euro < 30000 THEN 'Budget'
         WHEN price_euro < 60000 THEN 'Midrange'
         ELSE 'Premium'
       END AS price_category,
       range_km
FROM ev_models;

SELECT Segment AS vehicle_segment, COUNT(*) AS models, AVG(range_km) AS avg_range, AVG(price_euro) AS avg_price
FROM ev_models
GROUP BY Segment
ORDER BY avg_range DESC;

DROP PROCEDURE IF EXISTS sp_ev_price_range;
DELIMITER //
CREATE PROCEDURE sp_ev_price_range()
BEGIN
    SELECT brand,
           AVG(price_euro) AS avg_price,
           AVG(range_km) AS avg_range,
           COUNT(*) AS total_models
    FROM ev_models
    GROUP BY brand;
END //
DELIMITER ;

CREATE VIEW vw_ev_price_summary AS
SELECT brand,
       COUNT(*) AS total_models,
       AVG(price_euro) AS avg_price,
       AVG(range_km) AS avg_range
FROM ev_models
GROUP BY brand;

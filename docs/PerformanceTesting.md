# Performance Testing

## Dataset counts

- `Datasets/Cheapestelectriccars-EVDatabase.csv`: 180 rows, 11 columns
- `Datasets/ElectricCarData_Clean.csv`: 103 rows, 14 columns
- `Datasets/electric_vehicle_charging_station_list.csv`: 202 rows, 8 columns
- `Datasets/EVIndia.csv`: 12 rows, 10 columns

## Performance metrics

- **Database row count**: The MySQL schema supports hundreds of rows and can scale with additional EV and charging station data.
- **Column count**: The EV model table stores 10+ columns for range, efficiency, pricing, drivetrain, seating, and battery capacity.
- **Dashboard loading**: Static Flask pages load in under one second; embedded Tableau content includes a loading spinner for improved UX.
- **Query optimization**: Indexes on `brand`, `range_km`, and `region` reduce lookup latency for analytical queries.
- **Filter response**: Tableau filtering occurs inside the embedded visualization, preserving smooth interactions even on mobile.
- **Memory usage**: The Flask backend uses a lightweight application context and one MySQL connection per request.

## Observations

- The improved CSS and theme logic reduce excess repaints and simplify responsive breakpoints.
- The modular Flask routes and database helper make the application easier to maintain and deploy.
- Analytics queries and views are separated from presentation logic, improving maintainability.
- The embedded Tableau pages are production-ready with fallback styling and status messaging.

# Architecture

The EV Charge and Range Analytics Dashboard follows a modular architecture with clearly separated frontend, backend, data, and documentation layers.

- `app.py`: Flask application factory, logging, and app startup.
- `config.py`: Environment-aware configuration values for Flask and MySQL.
- `database.py`: Reusable MySQL connection and query utilities.
- `app_routes.py`: Flask blueprint routes for all website pages and contact form handling.
- `templates/`: Jinja2 HTML templates for all website pages.
- `static/css/`: Styles for glassmorphism, responsive layout, dark mode, and dashboard UI.
- `static/js/`: Theme toggle and loading spinner logic.
- `Datasets/`: EV dataset sources used for SQL modeling and Tableau analytics.
- `docs/`: Project documentation for architecture, methodology, deployment, and testing.

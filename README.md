# Electric Vehicle Charge and Range Analytics Dashboard

## Project Overview

This project is an improved Electric Vehicle analytics platform built with Flask, MySQL, HTML5, CSS3, JavaScript, Bootstrap 5, and embedded Tableau dashboards. It provides a modern UX, data story integration, backend modularity, SQL schema with analytics queries, and full documentation.

## Problem Statement

EV buyers and fleet planners need actionable insights into charge speed, range, efficiency, and pricing. This dashboard helps compare EVs and charging infrastructure through interactive visualizations and a responsive web interface.

## Objectives

- Improve Flask project structure and modularity.
- Connect CSV datasets to MySQL and document SQL schema.
- Embed Tableau dashboards and story within a Flask website.
- Provide data cleaning and performance testing documentation.
- Deliver a professional portfolio-ready project.

## Features

- Responsive landing page with glassmorphism styling.
- Modular Flask backend with Blueprint routing.
- Embedded Tableau dashboard and story pages.
- Environment-based configuration with `.env` support.
- Dark mode toggle and loading animation.
- Data cleaning and SQL analytics documentation.

## Technology Stack

- Python Flask
- MySQL
- HTML5 & CSS3
- JavaScript
- Bootstrap 5
- Tableau Public

## Architecture

The project uses:

- `app.py` as the Flask application entry point.
- `config.py` for environment-based configuration.
- `database.py` for MySQL helper functions.
- `app_routes.py` for route definitions and templates.
- `templates/` for reusable Jinja HTML.
- `static/` for CSS and JS assets.
- `database/` for schema and query scripts.
- `docs/` for documentation and testing artifacts.

## Installation

1. Clone the repository.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file with your MySQL settings.

## Requirements

- Python 3.10 or later
- MySQL server
- Tableau Public accessible dashboard URLs

## Database Setup

1. Start MySQL.
2. Run the SQL schema with `database/schema.sql`.
3. Load sample data with `database/queries.sql`.

## Running Flask

```bash
python app.py
```

Open `http://127.0.0.1:5000/` in your browser.

## Tableau Integration

The project embeds Tableau dashboards via `config.py` and supports public URLs. Update `TABLEAU_DASHBOARD_URL` and `TABLEAU_STORY_URL` in the `.env` file if needed.

## Folder Structure

- `app.py`
- `config.py`
- `database.py`
- `app_routes.py`
- `requirements.txt`
- `templates/`
- `static/css/`
- `static/js/`
- `database/schema.sql`
- `database/queries.sql`
- `docs/`
- `Datasets/`

## Links

- Dashboard: https://public.tableau.com/views/dashboardpdf1/ELECTRICVEHICLEANALYTICDASHBOARD?:language=en-US&publish=yes&:display_count=n&:origin=viz_share_link
- Story: https://public.tableau.com/views/story_16815102272010/STORYOFELECTRICVEHICLES?:language=en-US&publish=yes&:display_count=n&:origin=viz_share_link
- Demo video: https://drive.google.com/file/d/1BVJ9KWfF6xE7zCHEN2A92ZWFGsZOqNZa/view?usp=drivesdk

## Future Scope

See `docs/FutureScope.md` for enhancements and roadmap items.

## Contributors

- Student Name — Full Stack Developer

## License

This project is provided for academic use and university submission.

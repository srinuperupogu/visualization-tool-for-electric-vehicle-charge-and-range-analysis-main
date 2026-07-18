# Deployment

## Requirements

- Python 3.10+
- MySQL 8.x or compatible
- Tableau Public access for dashboard embedding

## Setup

1. Clone the project.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file with MySQL connection details:
   ```ini
   FLASK_DEBUG=True
   SECRET_KEY=your-secret-key
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=your-password
   MYSQL_DATABASE=ev_dashboard
   MYSQL_PORT=3306
   ```
5. Initialize the MySQL database using `database/schema.sql`.
6. Run the Flask app:
   ```bash
   python app.py
   ```
7. Open the website at `http://127.0.0.1:5000/`.

## Tableau Integration

- Use the provided Tableau Public URLs in `config.py` or override with `.env`.
- Ensure embedded Tableau dashboards are publicly accessible.

from dotenv import load_dotenv
import os

load_dotenv()


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "change-me-for-production")
    DEBUG = os.environ.get("FLASK_DEBUG", "False").lower() in ("1", "true", "yes")
    DB_HOST = os.environ.get("MYSQL_HOST", "localhost")
    DB_USER = os.environ.get("MYSQL_USER", "root")
    DB_PASSWORD = os.environ.get("MYSQL_PASSWORD", "")
    DB_NAME = os.environ.get("MYSQL_DATABASE", "ev_dashboard")
    DB_PORT = int(os.environ.get("MYSQL_PORT", 3306))
    TABLEAU_DASHBOARD_URL = os.environ.get(
        "TABLEAU_DASHBOARD_URL",
        "https://public.tableau.com/views/dashboardpdf1/ELECTRICVEHICLEANALYTICDASHBOARD?:language=en-US&publish=yes&:display_count=n&:origin=viz_share_link",
    )
    TABLEAU_STORY_URL = os.environ.get(
        "TABLEAU_STORY_URL",
        "https://public.tableau.com/views/story_16815102272010/STORYOFELECTRICVEHICLES?:language=en-US&publish=yes&:display_count=n&:origin=viz_share_link",
    )

from flask import Blueprint, render_template, request, flash, redirect, url_for, current_app
from config import Config
from database import get_db_connection

main_bp = Blueprint("main", __name__)


def render_page(template_name, title, **context):
    return render_template(template_name, title=title, **context)


@main_bp.route("/")
def index():
    return render_page("index.html", title="Home — EV Analytics")


@main_bp.route("/about")
def about():
    return render_page("about.html", title="About — EV Analytics")


@main_bp.route("/dashboard")
def dashboard():
    return render_page(
        "dashboard.html",
        title="Dashboard — EV Analytics",
        tableau_url=Config.TABLEAU_DASHBOARD_URL,
    )


@main_bp.route("/story")
def story():
    return render_page(
        "story.html",
        title="Story — EV Analytics",
        tableau_url=Config.TABLEAU_STORY_URL,
    )


@main_bp.route("/team")
def team():
    return render_page("team.html", title="Team — EV Analytics")


@main_bp.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        name = request.form.get("name")
        email = request.form.get("email")
        message = request.form.get("message")

        if not name or not email or not message:
            flash("Please fill out all fields before sending.", "warning")
            return redirect(url_for("main.contact"))

        connection = None
        cursor = None
        try:
            connection = get_db_connection()
            cursor = connection.cursor()
            cursor.execute(
                "INSERT INTO contact_messages (name, email, message) VALUES (%s, %s, %s)",
                (name, email, message),
            )
            connection.commit()
            flash("Your message has been submitted successfully.", "success")
        except Exception as error:
            current_app.logger.error("Contact form save failed: %s", error)
            flash(
                "Unable to save the message right now. Please try again later.",
                "danger",
            )
        finally:
            if cursor:
                cursor.close()
            if connection:
                connection.close()

        return redirect(url_for("main.contact"))

    return render_page("contact.html", title="Contact — EV Analytics")


@main_bp.errorhandler(404)
def page_not_found(error):
    return render_page("404.html", title="Page not found"), 404

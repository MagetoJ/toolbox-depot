import os
import logging
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager
from werkzeug.middleware.proxy_fix import ProxyFix
from sqlalchemy.orm import DeclarativeBase
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.DEBUG)

class Base(DeclarativeBase):
    pass

# Initialize extensions
db = SQLAlchemy(model_class=Base)
login_manager = LoginManager()

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key-change-in-production")
    
    # Use INTERNAL_DATABASE_URL if available, otherwise fall back to DATABASE_URL
    database_url = os.environ.get("INTERNAL_DATABASE_URL") or os.environ.get("DATABASE_URL", "postgresql://localhost/toolbox_depot")
    app.config["SQLALCHEMY_DATABASE_URI"] = database_url
    app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {
        "pool_recycle": 300,
        "pool_pre_ping": True,
    }
    app.config["UPLOAD_FOLDER"] = "static/uploads"
    app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16MB max file size
    
    # Proxy fix for deployment
    app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)
    
    # Initialize extensions
    db.init_app(app)
    login_manager.init_app(app)
    login_manager.login_view = 'login'
    login_manager.login_message = 'Please log in to access this page.'
    login_manager.login_message_category = 'info'
    
    return app

app = create_app()

@login_manager.user_loader
def load_user(user_id):
    from models import User
    return User.query.get(int(user_id))

# Create tables
with app.app_context():
    import models  # noqa: F401
    db.create_all()
    
    # Create default data if not exists
    from models import User, Category
    from werkzeug.security import generate_password_hash
    
    # Create default super admin if not exists
    super_admin = User.query.filter_by(email='admin@toolboxdepot.com').first()
    if not super_admin:
        super_admin = User(
            username='superadmin',
            email='admin@toolboxdepot.com',
            password_hash=generate_password_hash('admin123'),
            role='super_admin'
        )
        db.session.add(super_admin)
        db.session.commit()
        logging.info("Default super admin created: admin@toolboxdepot.com / admin123")
    
    # Create initial categories if none exist
    if Category.query.count() == 0:
        categories = [
            Category(name='Hand Tools', description='Traditional hand-operated tools'),
            Category(name='Power Tools', description='Electric and battery-powered tools'),
            Category(name='Fasteners', description='Screws, nails, bolts, and other fasteners'),
            Category(name='Building Materials', description='Lumber, concrete, and construction materials'),
            Category(name='Safety Equipment', description='Safety gear and protective equipment')
        ]
        
        for category in categories:
            db.session.add(category)
        
        db.session.commit()
        logging.info("Initial categories created")

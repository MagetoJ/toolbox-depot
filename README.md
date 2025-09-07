# ToolBox Depot

A full-stack e-commerce platform for tools and hardware supplies.

## Features

- User authentication and authorization
- Product catalog with categories
- Shopping cart functionality
- Order management
- Admin dashboard
- Responsive design

## Prerequisites

- Python 3.8+
- PostgreSQL 15+
- Docker & Docker Compose (optional, for local development)

## Local Development Setup

### Option 1: Using Docker Compose (Recommended for Docker users)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ToolboxDepot
   ```

2. Install Docker and Docker Compose, then start PostgreSQL:
   ```bash
   docker-compose up -d postgres
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Initialize the database:
   ```bash
   python db_manager.py create
   python db_manager.py seed
   ```

5. Run the application:
   ```bash
   python main.py
   ```

6. (Optional) Start pgAdmin:
   ```bash
   docker-compose up -d pgadmin
   ```
   Access at http://localhost:8080 with admin@toolboxdepot.com / admin123

### Option 2: Local PostgreSQL Installation (Recommended for Windows)

1. Run the automated setup script:
   ```bash
   python setup_local_db.py
   ```

2. If PostgreSQL is not installed, the script will show installation options:
   - Download from https://www.postgresql.org/download/windows/
   - Or use package managers like Chocolatey or Winget

3. After PostgreSQL installation, run the setup script again:
   ```bash
   python setup_local_db.py
   ```

4. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Initialize the database:
   ```bash
   python db_manager.py reset
   ```

6. Run the application:
   ```bash
   python main.py
   ```

### Option 3: Using Remote Database (Production)

The application is pre-configured to use a remote Neon database. Simply:

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the application:
   ```bash
   python main.py
   ```

## Environment Variables

Create a `.env` file in the project root with:

```env
# Remote Database Configuration (Production)
DATABASE_URL=postgresql://your-remote-database-url

# Local Database Configuration (Development)
INTERNAL_DATABASE_URL=postgresql://postgres:password@localhost:5432/toolbox_depot

# Session Configuration
SESSION_SECRET=your-session-secret

# Development Configuration
FLASK_ENV=development
FLASK_DEBUG=1
```

**Note:** The application will prioritize `INTERNAL_DATABASE_URL` if available, otherwise it will fall back to `DATABASE_URL`.

## Database Management

Use the included database management script:

```bash
# Create database tables
python db_manager.py create

# Seed database with initial data
python db_manager.py seed

# Reset database (drop and recreate with seed data)
python db_manager.py reset

# Check database connection and statistics
python db_manager.py check

# Drop all tables (use with caution)
python db_manager.py drop
```

## Default Credentials

### Super Admin
- Email: admin@toolboxdepot.com
- Password: admin123

### pgAdmin (if using Docker)
- Email: admin@toolboxdepot.com
- Password: admin123

## Project Structure

```
ToolboxDepot/
├── app.py              # Flask application factory
├── main.py             # Application entry point
├── models.py           # Database models
├── routes.py           # Application routes
├── forms.py            # WTForms forms
├── db_manager.py       # Database management script
├── docker-compose.yml  # Docker services configuration
├── init-db.sql         # Database initialization script
├── templates/          # HTML templates
├── static/             # CSS, JS, images
└── .env               # Environment variables (create this)
```

## API Endpoints

- `/` - Home page
- `/login` - User login
- `/register` - User registration
- `/catalog` - Product catalog
- `/product/<id>` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/admin/` - Admin dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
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

### Option 1: Using Docker Compose (Recommended)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ToolboxDepot
   ```

2. Start the PostgreSQL database:
   ```bash
   docker-compose up -d postgres
   ```

3. Update your `.env` file to use the local database:
   ```env
   # Comment out the remote database URL
   # DATABASE_URL=postgresql://neondb_owner:...
   
   # Uncomment the local database URL
   DATABASE_URL=postgresql://postgres:password@localhost:5432/toolbox_depot
   ```

4. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Initialize the database:
   ```bash
   python db_manager.py create
   python db_manager.py seed
   ```

6. Run the application:
   ```bash
   python main.py
   ```

7. (Optional) Start pgAdmin for database management:
   ```bash
   docker-compose up -d pgadmin
   ```
   Access at http://localhost:8080 with admin@toolboxdepot.com / admin123

### Option 2: Local PostgreSQL Installation

1. Install PostgreSQL locally
2. Create a database named `toolbox_depot`
3. Update the `.env` file with your local database credentials
4. Follow steps 4-6 from Option 1

## Environment Variables

Create a `.env` file in the project root with:

```env
# Database Configuration
DATABASE_URL=postgresql://your-database-url

# Session Configuration
SESSION_SECRET=your-session-secret

# Development Configuration
FLASK_ENV=development
FLASK_DEBUG=1
```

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
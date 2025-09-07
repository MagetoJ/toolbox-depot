# ToolBox Depot - E-commerce Platform

## Overview

ToolBox Depot is a full-stack e-commerce platform designed for selling hardware tools and building materials. The application provides a complete online store experience with product catalog browsing, shopping cart functionality, order management, and a comprehensive admin dashboard with role-based access control. The platform supports multiple user roles (customer, admin, super_admin) and includes features like product search, category filtering, and secure checkout processes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Framework
- **Flask**: Web framework providing routing, templating, and request handling
- **Flask-SQLAlchemy**: ORM for database operations with PostgreSQL
- **Flask-Login**: User session management and authentication
- **Flask-WTF**: Form handling with CSRF protection and validation

### Database Design
- **PostgreSQL**: Primary database with tables for users, products, categories, orders, and cart items
- **SQLAlchemy Models**: User (with role-based access), Product, Category, Order, OrderItem, CartItem
- **Relationships**: Proper foreign key relationships between entities with cascade delete where appropriate

### Authentication & Authorization
- **Role-based Access Control**: Three user roles (customer, admin, super_admin) with different permission levels
- **Password Security**: Uses Werkzeug password hashing for secure password storage
- **Session Management**: Flask-Login handles user sessions and login state

### Frontend Architecture
- **Jinja2 Templates**: Server-side rendering with template inheritance using base.html
- **Bootstrap 5**: Responsive CSS framework for modern UI components
- **Font Awesome**: Icon library for consistent iconography
- **Custom CSS/JS**: Additional styling and interactive functionality

### File Management
- **Local File Storage**: Product images stored in static/uploads directory
- **File Upload Validation**: Restricts uploads to image formats (jpg, png, jpeg)
- **Secure Filename Handling**: Uses Werkzeug's secure_filename for safe file processing

### Application Structure
- **MVC Pattern**: Separation of models (models.py), views (templates/), and controllers (routes.py)
- **Form Validation**: WTForms with custom validators for data integrity
- **Error Handling**: Flash messages for user feedback and error reporting
- **Admin Interface**: Separate admin section with dashboard, product/order/user management

## External Dependencies

### Core Framework Dependencies
- **Flask**: Web application framework
- **Flask-SQLAlchemy**: Database ORM integration
- **Flask-Login**: User authentication and session management
- **Flask-WTF**: Form handling and CSRF protection
- **WTForms**: Form validation and rendering
- **Werkzeug**: WSGI utilities and security helpers

### Database
- **PostgreSQL**: Production database system
- **SQLAlchemy**: Database abstraction layer with connection pooling

### Frontend Libraries
- **Bootstrap 5**: CSS framework via CDN
- **Font Awesome 6**: Icon library via CDN
- **Custom CSS/JavaScript**: Local static files for additional functionality

### Development & Deployment
- **ProxyFix**: WSGI middleware for proper header handling in production
- **Environment Variables**: Configuration management for sensitive data (DATABASE_URL, SESSION_SECRET)
- **File Upload Handling**: Built-in Flask file upload with size limits (16MB max)

### Security Features
- **CSRF Protection**: Built into Flask-WTF forms
- **Password Hashing**: Werkzeug security utilities
- **Session Security**: Flask session management with configurable secret keys
- **File Upload Security**: Filename sanitization and type validation
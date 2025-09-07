#!/usr/bin/env python3
"""
Database management script for ToolBox Depot
"""

import os
import sys
from flask import Flask
from app import create_app, db
from models import User, Category, Product, Order, OrderItem, CartItem
from werkzeug.security import generate_password_hash
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def create_database():
    """Create all database tables"""
    app = create_app()
    with app.app_context():
        print("Creating database tables...")
        db.create_all()
        print("Database tables created successfully!")

def drop_database():
    """Drop all database tables"""
    app = create_app()
    with app.app_context():
        print("Dropping database tables...")
        db.drop_all()
        print("Database tables dropped successfully!")

def reset_database():
    """Drop and recreate database tables"""
    app = create_app()
    with app.app_context():
        print("Resetting database...")
        db.drop_all()
        db.create_all()
        print("Database reset successfully!")
        
        # Create default data
        seed_database()

def seed_database():
    """Seed database with initial data"""
    app = create_app()
    with app.app_context():
        print("Seeding database with initial data...")
        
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
            print("Created super admin: admin@toolboxdepot.com / admin123")
        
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
            print("Created initial categories")
        
        db.session.commit()
        print("Database seeding completed!")

def check_database():
    """Check database connection and show table info"""
    app = create_app()
    with app.app_context():
        try:
            # Test database connection
            db.engine.connect()
            print("✅ Database connection successful!")
            
            # Show table counts
            tables = [
                (User, 'Users'),
                (Category, 'Categories'),
                (Product, 'Products'),
                (Order, 'Orders'),
                (OrderItem, 'Order Items'),
                (CartItem, 'Cart Items')
            ]
            
            print("\n📊 Database Statistics:")
            for model, name in tables:
                count = model.query.count()
                print(f"  {name}: {count} records")
                
        except Exception as e:
            print(f"❌ Database connection failed: {e}")
            return False
        return True

def main():
    """Main function to handle command line arguments"""
    if len(sys.argv) < 2:
        print("Usage: python db_manager.py <command>")
        print("Commands:")
        print("  create   - Create database tables")
        print("  drop     - Drop database tables")
        print("  reset    - Drop and recreate tables with initial data")
        print("  seed     - Seed database with initial data")
        print("  check    - Check database connection and show statistics")
        return
    
    command = sys.argv[1].lower()
    
    if command == 'create':
        create_database()
    elif command == 'drop':
        if input("Are you sure you want to drop all tables? (y/N): ").lower() == 'y':
            drop_database()
        else:
            print("Operation cancelled.")
    elif command == 'reset':
        if input("Are you sure you want to reset the database? (y/N): ").lower() == 'y':
            reset_database()
        else:
            print("Operation cancelled.")
    elif command == 'seed':
        seed_database()
    elif command == 'check':
        check_database()
    else:
        print(f"Unknown command: {command}")

if __name__ == '__main__':
    main()
#!/usr/bin/env python3
"""
Local PostgreSQL database setup script for ToolBox Depot
This script helps set up a local PostgreSQL database without Docker
"""

import os
import sys
import subprocess
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def check_postgresql_installed():
    """Check if PostgreSQL is installed and accessible"""
    try:
        result = subprocess.run(['psql', '--version'], capture_output=True, text=True, shell=True)
        if result.returncode == 0:
            print(f"✅ PostgreSQL found: {result.stdout.strip()}")
            return True
        else:
            print("❌ PostgreSQL not found in PATH")
            return False
    except Exception as e:
        print(f"❌ Error checking PostgreSQL: {e}")
        return False

def create_database():
    """Create the toolbox_depot database"""
    try:
        # Connect to PostgreSQL server (to postgres database)
        conn = psycopg2.connect(
            host='localhost',
            user='postgres',
            password='password',  # Default password, user can change
            database='postgres'
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute("SELECT 1 FROM pg_catalog.pg_database WHERE datname = 'toolbox_depot'")
        exists = cursor.fetchone()
        
        if exists:
            print("✅ Database 'toolbox_depot' already exists")
        else:
            # Create database
            cursor.execute("CREATE DATABASE toolbox_depot")
            print("✅ Database 'toolbox_depot' created successfully")
        
        cursor.close()
        conn.close()
        return True
        
    except psycopg2.OperationalError as e:
        print(f"❌ Connection failed: {e}")
        print("\nTroubleshooting steps:")
        print("1. Make sure PostgreSQL is running")
        print("2. Check if the password is correct (default: 'password')")
        print("3. Make sure PostgreSQL accepts local connections")
        return False
    except Exception as e:
        print(f"❌ Error creating database: {e}")
        return False

def test_connection():
    """Test connection to the toolbox_depot database"""
    try:
        internal_db_url = os.environ.get("INTERNAL_DATABASE_URL")
        if not internal_db_url:
            print("❌ INTERNAL_DATABASE_URL not found in .env file")
            return False
        
        # Parse the connection string
        from urllib.parse import urlparse
        parsed = urlparse(internal_db_url)
        
        conn = psycopg2.connect(
            host=parsed.hostname,
            port=parsed.port or 5432,
            user=parsed.username,
            password=parsed.password,
            database=parsed.path[1:]  # Remove leading '/'
        )
        
        cursor = conn.cursor()
        cursor.execute("SELECT version()")
        version = cursor.fetchone()[0]
        print(f"✅ Successfully connected to toolbox_depot database")
        print(f"   PostgreSQL version: {version}")
        
        cursor.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"❌ Connection test failed: {e}")
        return False

def setup_local_environment():
    """Update .env to use local database"""
    env_path = ".env"
    
    if not os.path.exists(env_path):
        print("❌ .env file not found")
        return False
    
    with open(env_path, 'r') as f:
        lines = f.readlines()
    
    # Comment out remote DATABASE_URL and uncomment local one
    updated = False
    for i, line in enumerate(lines):
        if line.strip().startswith("DATABASE_URL=postgresql://neondb_owner"):
            lines[i] = f"# {line}"
            updated = True
        elif line.strip().startswith("# DATABASE_URL=postgresql://postgres:password@localhost"):
            lines[i] = line.replace("# DATABASE_URL=", "DATABASE_URL=")
            updated = True
    
    if updated:
        with open(env_path, 'w') as f:
            f.writelines(lines)
        print("✅ Updated .env file to use local database")
    
    return True

def print_installation_guide():
    """Print PostgreSQL installation guide"""
    print("\n" + "="*60)
    print("PostgreSQL Installation Guide")
    print("="*60)
    print("\nOption 1: Download PostgreSQL Installer")
    print("1. Go to https://www.postgresql.org/download/windows/")
    print("2. Download PostgreSQL installer")
    print("3. Run installer and set password as 'password' (or update .env file)")
    print("4. Make sure to add PostgreSQL to PATH during installation")
    
    print("\nOption 2: Using Chocolatey (if installed)")
    print("choco install postgresql")
    
    print("\nOption 3: Using Winget")
    print("winget install PostgreSQL.PostgreSQL")
    
    print("\nAfter installation:")
    print("1. Start PostgreSQL service")
    print("2. Run this script again: python setup_local_db.py")
    print("="*60)

def main():
    """Main setup function"""
    print("🔧 ToolBox Depot - Local PostgreSQL Setup")
    print("=" * 40)
    
    # Check if PostgreSQL is installed
    if not check_postgresql_installed():
        print_installation_guide()
        return
    
    # Create database
    if not create_database():
        return
    
    # Test connection
    if not test_connection():
        print("\n💡 Try updating the password in your .env file if connection fails")
        return
    
    print("\n🎉 Local PostgreSQL setup completed successfully!")
    print("\nNext steps:")
    print("1. Run: python db_manager.py reset")
    print("2. Run: python main.py")
    print("3. Open browser to http://localhost:5000")

if __name__ == '__main__':
    main()
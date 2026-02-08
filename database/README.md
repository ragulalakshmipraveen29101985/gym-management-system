# Database Setup Guide

## Overview
This directory contains database schema and migration scripts for the Gym Management System.

## Database Options
The application supports both **PostgreSQL** and **MySQL**. Choose one based on your preference.

## Setup Instructions

### Option 1: PostgreSQL (Recommended)

1. **Install PostgreSQL**
   ```bash
   sudo apt update
   sudo apt install postgresql postgresql-contrib
   ```

2. **Start PostgreSQL service**
   ```bash
   sudo systemctl start postgresql
   sudo systemctl enable postgresql
   ```

3. **Create Database and User**
   ```bash
   sudo -u postgres psql
   ```

   Inside PostgreSQL shell:
   ```sql
   CREATE DATABASE gym_db;
   CREATE USER gym_admin WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE gym_db TO gym_admin;
   \q
   ```

4. **Run Schema Script**
   ```bash
   psql -U gym_admin -d gym_db -f schema.sql
   ```

5. **Update application.properties**
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/gym_db
   spring.datasource.username=gym_admin
   spring.datasource.password=your_password
   ```

### Option 2: MySQL

1. **Install MySQL**
   ```bash
   sudo apt update
   sudo apt install mysql-server
   ```

2. **Start MySQL service**
   ```bash
   sudo systemctl start mysql
   sudo systemctl enable mysql
   ```

3. **Secure MySQL installation**
   ```bash
   sudo mysql_secure_installation
   ```

4. **Create Database and User**
   ```bash
   sudo mysql -u root -p
   ```

   Inside MySQL shell:
   ```sql
   CREATE DATABASE gym_db;
   CREATE USER 'gym_admin'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON gym_db.* TO 'gym_admin'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

5. **Run Schema Script**
   ```bash
   mysql -u gym_admin -p gym_db < schema-mysql.sql
   ```

6. **Update application.properties**
   ```properties
   # Comment out PostgreSQL config
   spring.datasource.url=jdbc:mysql://localhost:3306/gym_db?useSSL=false&serverTimezone=UTC
   spring.datasource.username=gym_admin
   spring.datasource.password=your_password
   spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
   spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
   ```

## Database Schema

### Tables
1. **users** - Stores all user accounts (Owner, Trainer, Customer)
2. **trainers** - Additional trainer information
3. **members** - Additional member information
4. **subscriptions** - Membership plans and subscriptions
5. **payments** - Payment records
6. **attendance** - Member check-in/out records
7. **messages** - In-app messaging
8. **notifications** - User notifications

### Relationships
- User → Trainer (1:1)
- User → Member (1:1)
- Trainer → Members (1:N)
- Member → Subscriptions (1:N)
- Subscription → Payments (1:N)
- Member → Attendance (1:N)
- User → Messages (N:N)
- User → Notifications (1:N)

## Default Admin Account

After running the application for the first time:
- **Username:** admin
- **Password:** Admin@123
- **Role:** OWNER

**⚠️ IMPORTANT: Change the admin password immediately after first login!**

## Migrations

The `migrations/` directory contains SQL scripts for database updates:
- `01_initial_setup.sql` - Initial database setup

## Backup and Restore

### PostgreSQL Backup
```bash
pg_dump -U gym_admin gym_db > backup.sql
```

### PostgreSQL Restore
```bash
psql -U gym_admin gym_db < backup.sql
```

### MySQL Backup
```bash
mysqldump -u gym_admin -p gym_db > backup.sql
```

### MySQL Restore
```bash
mysql -u gym_admin -p gym_db < backup.sql
```

## Troubleshooting

### Connection Issues
- Verify database service is running
- Check username and password
- Confirm database name is correct
- Check firewall settings

### Permission Issues
- Ensure user has proper privileges
- Run GRANT commands again

### Schema Issues
- Drop all tables and run schema script again
- Or use `spring.jpa.hibernate.ddl-auto=create` (⚠️ WARNING: Deletes all data)

## Performance Tips
- All necessary indexes are created by the schema scripts
- Consider adding more indexes based on your query patterns
- Monitor slow queries and optimize as needed
- Regular VACUUM (PostgreSQL) or OPTIMIZE TABLE (MySQL) operations

# Getting Started Guide

## 🎯 Quick Setup (5 Minutes)

This guide will help you get the Gym Management System up and running quickly.

## Step 1: Install Prerequisites

### Java 17
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install openjdk-17-jdk

# Verify
java -version
```

### Node.js
```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Verify
node -v
npm -v
```

### PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start service
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Maven
```bash
# Ubuntu/Debian
sudo apt install maven

# Verify
mvn -version
```

### Expo CLI
```bash
npm install -g expo-cli
```

## Step 2: Setup Database

```bash
# Login to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE gym_db;
CREATE USER gym_admin WITH PASSWORD 'gym_password';
GRANT ALL PRIVILEGES ON DATABASE gym_db TO gym_admin;
\q

# Run schema script
cd database
psql -U gym_admin -d gym_db -f schema.sql
```

## Step 3: Configure Backend

```bash
cd backend

# Edit application.properties
nano src/main/resources/application.properties

# Update these values:
spring.datasource.url=jdbc:postgresql://localhost:5432/gym_db
spring.datasource.username=gym_admin
spring.datasource.password=gym_password

# Save and exit (Ctrl+X, Y, Enter)
```

## Step 4: Run Backend

```bash
cd backend

# Install and run
mvn clean install
mvn spring-boot:run
```

Backend should start on: **http://localhost:8080**

You should see:
```
🏋️ Gym Management System Started Successfully! 🚀
✅ Default admin user created!
Username: admin
Password: Admin@123
```

## Step 5: Configure Frontend

### Find Your IP Address

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

**Windows:**
```bash
ipconfig
```

Look for something like: `192.168.1.100`

### Update API URL

```bash
cd mobile

# Edit config file
nano src/constants/config.js

# Update API_BASE_URL:
# For testing on real device:
export const API_BASE_URL = 'http://YOUR_IP:8080/api';

# For Android Emulator:
export const API_BASE_URL = 'http://10.0.2.2:8080/api';

# For iOS Simulator:
export const API_BASE_URL = 'http://localhost:8080/api';
```

## Step 6: Run Frontend

```bash
cd mobile

# Install dependencies
npm install

# Start Expo
npm start
```

This will open Expo DevTools in your browser.

### Test on Real Device
1. Install **Expo Go** app on your phone
2. Scan QR code from terminal
3. App will load

### Test on Emulator

**Android:**
```bash
npm run android
```

**iOS (Mac only):**
```bash
npm run ios
```

## Step 7: Test the Application

### Login

1. Open the app
2. Enter credentials:
   - **Username:** `admin`
   - **Password:** `Admin@123`
3. You'll be prompted to change password (first login)
4. Set a new password

### Create Test Users

As Owner/Admin:
1. Go to Members/Trainers tab
2. Click "Add New"
3. Fill in details
4. User receives auto-generated username and temporary password

## ✅ Verification Checklist

- [ ] Backend running on port 8080
- [ ] Database connected successfully
- [ ] Frontend running on Expo
- [ ] Can login with admin credentials
- [ ] Can change password
- [ ] Can see dashboard

## 🎨 Next Steps

### For Owners
1. Create trainer accounts
2. Create member accounts
3. Set up subscription plans
4. Configure payment methods

### For Developers
1. Explore the codebase
2. Read API documentation
3. Implement remaining features
4. Customize UI/UX

## 🐛 Common Issues

### Backend won't start
**Problem:** Port 8080 already in use

**Solution:**
```bash
# Find process
lsof -i :8080

# Kill it
kill -9 PID
```

### Database connection failed
**Problem:** Can't connect to database

**Solution:**
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify credentials in application.properties
- Ensure database exists: `psql -U postgres -l`

### Frontend can't connect to API
**Problem:** Network error

**Solution:**
- Verify backend is running
- Check API_BASE_URL is correct
- For real device, use your computer's IP (not localhost)
- Ensure device and computer are on same WiFi

### Expo QR code won't scan
**Problem:** Can't scan QR

**Solution:**
- Make sure you have Expo Go app installed
- Try tunnel mode: `expo start --tunnel`
- Manually enter URL in Expo Go app

## 📱 Testing Flow

1. **Owner Login**
   - Login as admin
   - Create trainer account
   - Create member account
   - Assign trainer to member

2. **Trainer Login**
   - Logout from owner
   - Login as trainer (use credentials from owner)
   - Change password on first login
   - View assigned members

3. **Member Login**
   - Logout from trainer
   - Login as member
   - Change password
   - View dashboard

## 📚 Additional Resources

- [Backend README](../backend/README.md)
- [Frontend README](../mobile/README.md)
- [Database README](../database/README.md)
- [API Documentation](API_DOCUMENTATION.md)

## 💡 Tips

- Keep both backend and frontend terminals open
- Watch for errors in both terminals
- Use Postman to test APIs
- Check browser console for frontend errors
- Use React Native Debugger for mobile debugging

## 🎉 Success!

If you've reached this point, congratulations! Your Gym Management System is now running.

Start by:
1. Exploring the owner dashboard
2. Creating test users
3. Testing different roles
4. Customizing the system

---

Need help? Check the troubleshooting section or create an issue in the repository.

**Happy Building! 🚀**

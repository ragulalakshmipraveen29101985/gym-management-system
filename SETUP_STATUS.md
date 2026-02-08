# 🎯 Setup Status

## ✅ COMPLETED

### 1. Database Setup - DONE! ✅
- **PostgreSQL** running in Docker container
- **Container name:** `gym-postgres`
- **Port:** 5432
- **Database:** `gym_db`
- **Username:** `gym_admin`
- **Password:** `gym_password`
- **Tables created:** 8 tables (users, trainers, members, subscriptions, payments, attendance, messages, notifications)

**Docker Commands:**
```bash
# Check if PostgreSQL is running
docker ps | grep gym-postgres

# Stop PostgreSQL
docker stop gym-postgres

# Start PostgreSQL (if stopped)
docker start gym-postgres

# View PostgreSQL logs
docker logs gym-postgres

# Access PostgreSQL shell
docker exec -it gym-postgres psql -U gym_admin -d gym_db

# Remove container (if needed)
docker stop gym-postgres && docker rm gym-postgres
```

### 2. Frontend Setup - DONE! ✅
- **Node.js version:** v20.18.1
- **npm version:** 9.2.0
- **Dependencies:** Installed (1160 packages)
- **API URL configured:** http://localhost:8080/api
- **Ready to run:** Yes

**Configuration Files Updated:**
- `mobile/src/constants/config.js` - API URL set with instructions for different platforms

**Your IP Address:** 192.168.1.12
- Use this if testing on a real Android/iOS device
- Change `API_BASE_URL` in `config.js` to: `http://192.168.1.12:8080/api`

---

## ⚠️ PENDING - Backend Setup

### What's Missing:
- **Java 17+** - Not installed
- **Maven** - Not installed

### How to Install:

#### Option 1: Install Java & Maven (Recommended)
```bash
# Update package list
sudo apt update

# Install Java 17
sudo apt install openjdk-17-jdk

# Install Maven
sudo apt install maven

# Verify installations
java -version
mvn -version
```

#### Option 2: Use Docker for Backend
I can create a Dockerfile to run the backend in Docker if you prefer not to install Java/Maven on your system.

### After Installing Java & Maven:

```bash
cd "/home/ubuntu/praveen/Gym/gym 1.0/backend"

# Build the project
mvn clean install -DskipTests

# Run the backend
mvn spring-boot:run
```

The backend will start on: **http://localhost:8080**

---

## 🚀 How to Run (After Backend Setup)

### Terminal 1: Backend
```bash
cd "/home/ubuntu/praveen/Gym/gym 1.0/backend"
mvn spring-boot:run
```

### Terminal 2: Frontend
```bash
cd "/home/ubuntu/praveen/Gym/gym 1.0/mobile"
npm start
```

This will open Expo DevTools. Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

---

## 🔐 Login Credentials

**Default Admin Account:**
- **Username:** `admin`
- **Password:** `Admin@123`

You'll be forced to change password on first login.

---

## 📝 What's Already Configured

### Backend Configuration (`application.properties`)
✅ Database URL: `jdbc:postgresql://localhost:5432/gym_db`
✅ Database username: `gym_admin`
✅ Database password: `gym_password`
✅ JWT secret: Configured (256+ bits)
✅ Server port: 8080
✅ Context path: `/api`
✅ Admin user setup: Enabled

### Frontend Configuration (`config.js`)
✅ API Base URL: `http://localhost:8080/api`
✅ All endpoints defined
✅ Role constants defined
✅ Redux store configured
✅ Navigation setup complete

---

## 🧪 Testing the Setup

### 1. Test Database
```bash
# Connect to database
docker exec -it gym-postgres psql -U gym_admin -d gym_db

# List tables
\dt

# Exit
\q
```

### 2. Test Backend (After starting)
```bash
# Test health endpoint
curl http://localhost:8080/api/auth/login

# Should return 400 or 405 (means backend is running)
```

### 3. Test Frontend
```bash
cd mobile
npm start
# Should open Expo DevTools in browser
```

---

## 📊 System Status

| Component | Status | Port | Details |
|-----------|--------|------|---------|
| PostgreSQL | ✅ Running | 5432 | Docker container: gym-postgres |
| Backend | ⚠️ Not Started | 8080 | Needs Java/Maven |
| Frontend | ✅ Ready | - | Dependencies installed |

---

## 🐛 Troubleshooting

### Database Issues

**Container not running:**
```bash
docker start gym-postgres
```

**Can't connect to database:**
```bash
# Check if container is running
docker ps | grep gym-postgres

# Check logs
docker logs gym-postgres
```

### Backend Issues (After starting)

**Port 8080 already in use:**
```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill -9 PID
```

**Database connection error:**
- Verify PostgreSQL container is running
- Check credentials in `application.properties`

### Frontend Issues

**Can't connect to backend:**
1. Make sure backend is running
2. Check `API_BASE_URL` in `mobile/src/constants/config.js`
3. For real device, use your IP: `192.168.1.12`
4. For Android emulator, use: `10.0.2.2`

**Expo won't start:**
```bash
cd mobile
rm -rf node_modules
npm install
npm start
```

---

## 📂 Project Structure

```
gym 1.0/
├── backend/           ✅ Configured, needs Java/Maven to run
├── mobile/            ✅ Ready to run
├── database/          ✅ Schema loaded in PostgreSQL
└── docs/              ✅ Documentation ready
```

---

## 🎯 Next Steps

1. **Install Java & Maven** (see instructions above)
2. **Start Backend:** `cd backend && mvn spring-boot:run`
3. **Start Frontend:** `cd mobile && npm start`
4. **Login with:** admin / Admin@123
5. **Start developing!**

---

## 📞 Quick Reference

**Database:**
- Host: localhost:5432
- Database: gym_db
- User: gym_admin
- Password: gym_password

**Backend:**
- URL: http://localhost:8080/api
- Admin: admin / Admin@123

**Frontend:**
- Port: 8081 (Expo)
- Node: v20.18.1
- npm: 9.2.0

**Your System:**
- IP: 192.168.1.12
- Docker: ✅ Installed
- Node: ✅ Installed
- Java: ❌ Not installed
- Maven: ❌ Not installed

---

**Last Updated:** 2026-02-07

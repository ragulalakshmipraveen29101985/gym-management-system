# 🏋️ Gym Management System

A comprehensive mobile and web-based gym management application built with **React Native** and **Spring Boot**.

## 📋 Features

### 👑 Owner/Admin Features
- Complete gym management dashboard
- Create and manage user accounts (Members, Trainers)
- Subscription management
- Payment tracking
- Attendance monitoring
- Reports and analytics
- Send announcements

### 💪 Trainer Features
- View assigned members
- Member management
- Attendance tracking
- Communication with members

### 🏃 Customer/Member Features
- View subscription status
- Track attendance
- View payment history
- Communication with trainer/owner
- Profile management

## 🚀 Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.1**
- **Spring Security** (JWT Authentication)
- **JPA/Hibernate**
- **PostgreSQL** / MySQL
- **Maven**

### Frontend (Mobile)
- **React Native** (Expo)
- **React Navigation**
- **Redux Toolkit**
- **Axios**

## 📁 Project Structure

```
gym-management-app/
├── backend/                 # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/gym/management/
│   │   │   │   ├── config/         # Configuration classes
│   │   │   │   ├── controller/     # REST Controllers
│   │   │   │   ├── dto/            # Data Transfer Objects
│   │   │   │   ├── entity/         # JPA Entities
│   │   │   │   ├── repository/     # JPA Repositories
│   │   │   │   ├── service/        # Business Logic
│   │   │   │   ├── security/       # JWT & Security
│   │   │   │   ├── exception/      # Exception Handlers
│   │   │   │   └── util/           # Utility classes
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── mobile/                  # React Native Frontend
│   ├── src/
│   │   ├── screens/        # Screen Components
│   │   │   ├── auth/       # Login, Change Password
│   │   │   ├── owner/      # Owner screens
│   │   │   ├── trainer/    # Trainer screens
│   │   │   ├── customer/   # Customer screens
│   │   │   └── common/     # Shared screens
│   │   ├── navigation/     # Navigation setup
│   │   ├── services/       # API services
│   │   ├── redux/          # Redux store & slices
│   │   ├── components/     # Reusable components
│   │   ├── constants/      # Constants & config
│   │   └── utils/          # Utility functions
│   ├── App.js
│   ├── package.json
│   └── app.json
│
├── database/               # Database scripts
│   ├── schema.sql         # PostgreSQL schema
│   ├── schema-mysql.sql   # MySQL schema
│   ├── migrations/        # Migration scripts
│   └── README.md
│
└── docs/                  # Documentation
```

## 🛠️ Setup Instructions

### Prerequisites
- **Java 17+**
- **Node.js 18+**
- **PostgreSQL** or **MySQL**
- **Maven**
- **Expo CLI** (for React Native)

### 1️⃣ Database Setup

See detailed instructions in [database/README.md](database/README.md)

**Quick Start (PostgreSQL):**
```bash
# Create database
sudo -u postgres psql
CREATE DATABASE gym_db;
CREATE USER gym_admin WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE gym_db TO gym_admin;
\q

# Run schema
psql -U gym_admin -d gym_db -f database/schema.sql
```

### 2️⃣ Backend Setup

```bash
cd backend

# Update application.properties with your database credentials
# Edit: src/main/resources/application.properties

# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

Backend will run on: **http://localhost:8080**

**Default Admin Credentials:**
- Username: `admin`
- Password: `Admin@123`

### 3️⃣ Frontend Setup

```bash
cd mobile

# Install dependencies
npm install

# Update API URL in src/constants/config.js
# For Android Emulator: http://10.0.2.2:8080/api
# For iOS Simulator: http://localhost:8080/api
# For Real Device: http://YOUR_IP_ADDRESS:8080/api

# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 🔐 Authentication Flow

1. **Login**: All users login with username/password
2. **First Login**: Users must change password on first login
3. **JWT Token**: Token-based authentication for API requests
4. **Role-Based Access**: Different screens based on user role

## 📱 User Roles

### OWNER
- Full system access
- User management
- Financial reports
- System configuration

### TRAINER
- View assigned members
- Track member progress
- Communication features

### CUSTOMER
- View own subscription
- Track attendance
- View profile

## 🔧 Configuration

### Backend Configuration
Edit `backend/src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/gym_db
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT
jwt.secret=your_secret_key_here
jwt.expiration=86400000  # 24 hours
```

### Frontend Configuration
Edit `mobile/src/constants/config.js`:

```javascript
export const API_BASE_URL = 'http://YOUR_IP:8080/api';
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd mobile
npm test
```

## 📦 Building for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/gym-management-1.0.0.jar
```

### Mobile App

**Android:**
```bash
cd mobile
expo build:android
```

**iOS:**
```bash
cd mobile
expo build:ios
```

## 🐛 Troubleshooting

### Backend Issues
- Check database connection
- Verify Java version (17+)
- Check port 8080 availability

### Frontend Issues
- Clear Expo cache: `expo start -c`
- Check API URL configuration
- Verify backend is running

## 📚 API Documentation

Base URL: `http://localhost:8080/api`

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/change-password` - Change password

### Owner Endpoints
- `GET /owner/users` - Get all users
- `POST /owner/users` - Create user
- `GET /owner/members` - Get all members
- `POST /owner/subscriptions` - Create subscription

### Trainer Endpoints
- `GET /trainer/members` - Get assigned members
- `GET /trainer/members/:id` - Get member details

### Customer Endpoints
- `GET /customer/profile` - Get profile
- `GET /customer/subscription` - Get subscription
- `GET /customer/attendance` - Get attendance

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for gym management

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Happy Coding! 🚀**

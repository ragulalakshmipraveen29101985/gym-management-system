# 🚀 Quick Reference Guide

## 📋 Common Commands

### Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
mvn clean install

# Run application
mvn spring-boot:run

# Run tests
mvn test

# Build JAR
mvn clean package

# Run JAR
java -jar target/gym-management-1.0.0.jar
```

### Frontend

```bash
# Navigate to mobile
cd mobile

# Install dependencies
npm install

# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Clear cache
expo start -c
```

### Database

```bash
# PostgreSQL Commands
sudo systemctl start postgresql
sudo systemctl status postgresql
sudo -u postgres psql

# Create database
psql -U postgres
CREATE DATABASE gym_db;
CREATE USER gym_admin WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE gym_db TO gym_admin;

# Run schema
psql -U gym_admin -d gym_db -f database/schema.sql

# Backup
pg_dump -U gym_admin gym_db > backup.sql

# Restore
psql -U gym_admin gym_db < backup.sql
```

## 🔐 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `Admin@123`

*Change password after first login!*

## 🌐 URLs

| Service | URL |
|---------|-----|
| Backend API | http://localhost:8080/api |
| PostgreSQL | localhost:5432 |
| Expo DevTools | http://localhost:19002 |

## 📱 API Base URLs

```javascript
// For Android Emulator
http://10.0.2.2:8080/api

// For iOS Simulator
http://localhost:8080/api

// For Real Device (replace with your IP)
http://192.168.1.100:8080/api
```

### Find Your IP

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

**Windows:**
```bash
ipconfig
```

## 🔑 API Endpoints

### Authentication
```
POST   /api/auth/login
POST   /api/auth/change-password
```

### Owner (Admin)
```
GET    /api/owner/users
POST   /api/owner/users
PUT    /api/owner/users/{id}
DELETE /api/owner/users/{id}
GET    /api/owner/members
POST   /api/owner/members
GET    /api/owner/trainers
POST   /api/owner/trainers
```

### Trainer
```
GET    /api/trainer/members
GET    /api/trainer/members/{id}
```

### Customer
```
GET    /api/customer/profile
GET    /api/customer/subscription
GET    /api/customer/attendance
```

## 📝 Testing APIs with cURL

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Admin@123"}'
```

### Create User (with token)
```bash
curl -X POST http://localhost:8080/api/owner/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }'
```

## 🐛 Troubleshooting

### Backend won't start

**Port 8080 in use:**
```bash
# Find process
lsof -i :8080
# Kill process
kill -9 PID
```

**Database connection error:**
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify credentials in `application.properties`
- Test connection: `psql -U gym_admin -d gym_db`

### Frontend issues

**Can't connect to backend:**
```javascript
// Update API_BASE_URL in mobile/src/constants/config.js
// Use your computer's IP address, not localhost
export const API_BASE_URL = 'http://YOUR_IP:8080/api';
```

**Expo won't start:**
```bash
# Clear cache and restart
rm -rf node_modules
npm install
expo start -c
```

**Module not found:**
```bash
npm install
```

### Database issues

**Can't login to PostgreSQL:**
```bash
# Reset password
sudo -u postgres psql
ALTER USER gym_admin WITH PASSWORD 'newpassword';
```

**Database doesn't exist:**
```bash
sudo -u postgres psql
CREATE DATABASE gym_db;
```

## 📂 Important Files

| File | Purpose |
|------|---------|
| `backend/pom.xml` | Maven dependencies |
| `backend/src/main/resources/application.properties` | Backend configuration |
| `mobile/package.json` | NPM dependencies |
| `mobile/src/constants/config.js` | API URL configuration |
| `database/schema.sql` | Database schema |

## 🎨 Code Snippets

### Add New Entity (Backend)

```java
// 1. Create Entity
@Entity
@Table(name = "table_name")
@Data
public class EntityName {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // fields...
}

// 2. Create Repository
public interface EntityRepository extends JpaRepository<EntityName, Long> {
    // custom queries...
}

// 3. Create Service
@Service
public class EntityService {
    @Autowired
    private EntityRepository repository;
    // methods...
}

// 4. Create Controller
@RestController
@RequestMapping("/api/path")
public class EntityController {
    @Autowired
    private EntityService service;
    // endpoints...
}
```

### Add New Screen (Frontend)

```javascript
// 1. Create Screen Component
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export default function MyScreen() {
  return (
    <View style={styles.container}>
      <Text>My Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
});

// 2. Add to Navigator
import MyScreen from '../screens/MyScreen';
<Stack.Screen name="MyScreen" component={MyScreen} />
```

### API Call (Frontend)

```javascript
import api from '../../services/api';

// GET request
const fetchData = async () => {
  try {
    const response = await api.get('/endpoint');
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
};

// POST request
const createData = async (data) => {
  try {
    const response = await api.post('/endpoint', data);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
};
```

## 🎯 Development Workflow

1. **Start Backend**
   ```bash
   cd backend && mvn spring-boot:run
   ```

2. **Start Frontend**
   ```bash
   cd mobile && npm start
   ```

3. **Make Changes**
   - Backend: Changes auto-reload with DevTools
   - Frontend: Save file to see changes

4. **Test**
   - Backend: Test API with Postman/cURL
   - Frontend: Test in Expo Go app

5. **Commit**
   ```bash
   git add .
   git commit -m "Description"
   git push
   ```

## 📱 User Roles

| Role | Permissions |
|------|------------|
| **OWNER** | Full system access, manage users, view reports |
| **TRAINER** | View assigned members, manage member details |
| **CUSTOMER** | View own profile, subscription, attendance |

## 🔄 Password Reset Flow

1. User forgets password
2. Owner can reset via admin panel
3. New temporary password sent to user
4. User forced to change on next login

## 📊 Database Schema

```
users (id, username, password, name, phone, email, role, is_first_login, is_active)
  ├── trainers (id, user_id, specialization, certifications)
  └── members (id, user_id, trainer_id, gender, dob, address)
      ├── subscriptions (id, member_id, plan_name, amount, start_date, end_date)
      │   └── payments (id, subscription_id, amount, method, status)
      └── attendance (id, member_id, date, check_in, check_out)

messages (id, sender_id, receiver_id, content, is_read)
notifications (id, user_id, title, message, type, is_read)
```

## 🎓 Learning Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

## 📞 Getting Help

1. Check troubleshooting section
2. Read documentation in `/docs`
3. Check error logs (backend console / Expo DevTools)
4. Google the error message
5. Ask in developer communities

---

**Keep this file handy for quick reference! 📌**

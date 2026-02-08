# Gym Management Backend

Spring Boot REST API for gym management system.

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- PostgreSQL or MySQL

### Installation

```bash
# Clone and navigate to backend
cd backend

# Update database credentials in application.properties

# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

Server will start on: **http://localhost:8080**

## 🔧 Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/gym_db
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT Configuration
jwt.secret=your_secret_key_here
jwt.expiration=86400000

# Default Admin
app.admin.username=admin
app.admin.password=Admin@123
```

## 🔐 Default Admin Account

After first run:
- **Username:** admin
- **Password:** Admin@123
- **Role:** OWNER

⚠️ **Change password immediately after first login!**

## 📚 API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/change-password
```

### Owner Endpoints
```
GET    /api/owner/users
POST   /api/owner/users
PUT    /api/owner/users/{id}
DELETE /api/owner/users/{id}
GET    /api/owner/members
POST   /api/owner/members
GET    /api/owner/trainers
POST   /api/owner/trainers
GET    /api/owner/subscriptions
POST   /api/owner/subscriptions
GET    /api/owner/payments
POST   /api/owner/payments
GET    /api/owner/attendance
GET    /api/owner/reports
```

### Trainer Endpoints
```
GET /api/trainer/members
GET /api/trainer/members/{id}
```

### Customer Endpoints
```
GET /api/customer/profile
PUT /api/customer/profile
GET /api/customer/subscription
GET /api/customer/attendance
```

## 🧪 Testing

### Run Tests
```bash
mvn test
```

### API Testing with cURL

**Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Admin@123"}'
```

**Create User (with token):**
```bash
curl -X POST http://localhost:8080/api/owner/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john@example.com",
    "role": "CUSTOMER"
  }'
```

## 🔨 Building

### Development
```bash
mvn spring-boot:run
```

### Production JAR
```bash
mvn clean package
java -jar target/gym-management-1.0.0.jar
```

## 📦 Database Management

### JPA DDL Mode
For development, `spring.jpa.hibernate.ddl-auto=update` is set.

For production, change to `validate` and use migration scripts.

### Migrations
Located in `database/migrations/`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill process
kill -9 PID
```

### Database Connection Issues
- Verify database is running
- Check credentials in application.properties
- Ensure database exists

### JWT Secret Key Error
- Change `jwt.secret` to a longer string (minimum 256 bits)

## 📝 Adding New Endpoints

1. Create DTOs in `dto/` package
2. Create service method in appropriate service class
3. Create controller method in appropriate controller
4. Add security rules in `SecurityConfig.java`

## 🔐 Security

### JWT Configuration
- Token expiration: 24 hours (configurable)
- Secret key: Must be 256+ bits for production

### Role-Based Access
- `@PreAuthorize("hasRole('OWNER')")`
- `@PreAuthorize("hasRole('TRAINER')")`
- `@PreAuthorize("hasRole('CUSTOMER')")`

## 📊 Database Schema

See `database/schema.sql` for complete schema.

### Main Tables
- users
- trainers
- members
- subscriptions
- payments
- attendance
- messages
- notifications

## 🚀 Deployment

### Using JAR
```bash
java -jar target/gym-management-1.0.0.jar
```

### Using Docker
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/gym-management-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app.jar"]
```

Build and run:
```bash
docker build -t gym-backend .
docker run -p 8080:8080 gym-backend
```

## 📞 Support

For issues, check the main README.md in the root directory.

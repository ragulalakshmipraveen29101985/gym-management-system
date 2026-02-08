# Development Guide

## 🎯 Overview

This guide will help you understand the codebase and start developing new features.

## 🏗️ Architecture

### Backend Architecture (Spring Boot)

```
Request → Controller → Service → Repository → Database
         ↓            ↓
         DTO      Business Logic
```

**Layers:**
1. **Controller**: Handles HTTP requests, validates input
2. **Service**: Contains business logic
3. **Repository**: Database operations (JPA)
4. **Entity**: Database models
5. **DTO**: Data Transfer Objects for API responses
6. **Security**: JWT authentication and authorization

### Frontend Architecture (React Native)

```
Screen → Redux Action → API Service → Backend
  ↓          ↓
Component  State Management
```

**Layers:**
1. **Screens**: UI components for different roles
2. **Navigation**: Role-based navigation setup
3. **Redux**: State management (user, auth, data)
4. **Services**: API communication
5. **Components**: Reusable UI components

## 📝 Adding New Features

### Backend: Add New Endpoint

#### 1. Create DTO (Data Transfer Object)

```java
// backend/src/main/java/com/gym/management/dto/CreateMemberRequest.java
package com.gym.management.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateMemberRequest {
    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String email;
    private String gender;
}
```

#### 2. Create Service Method

```java
// backend/src/main/java/com/gym/management/service/MemberService.java
package com.gym.management.service;

import com.gym.management.dto.CreateMemberRequest;
import com.gym.management.entity.Member;
import com.gym.management.entity.User;
import com.gym.management.entity.Role;
import com.gym.management.repository.MemberRepository;
import com.gym.management.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class MemberService {

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Member createMember(CreateMemberRequest request) {
        // Create user account
        User user = new User();
        user.setName(request.getName());
        user.setPhone(request.getPhone());
        user.setEmail(request.getEmail());
        user.setUsername(generateUsername(request.getName()));
        user.setPassword(passwordEncoder.encode("Temp@123"));
        user.setRole(Role.CUSTOMER);
        user.setIsFirstLogin(true);
        userRepository.save(user);

        // Create member record
        Member member = new Member();
        member.setUser(user);
        member.setGender(request.getGender());
        return memberRepository.save(member);
    }

    private String generateUsername(String name) {
        // Simple username generation logic
        return name.toLowerCase().replace(" ", "") +
               System.currentTimeMillis() % 10000;
    }
}
```

#### 3. Create Controller

```java
// backend/src/main/java/com/gym/management/controller/OwnerController.java
package com.gym.management.controller;

import com.gym.management.dto.ApiResponse;
import com.gym.management.dto.CreateMemberRequest;
import com.gym.management.entity.Member;
import com.gym.management.service.MemberService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/owner")
@PreAuthorize("hasRole('OWNER')")
public class OwnerController {

    @Autowired
    private MemberService memberService;

    @PostMapping("/members")
    public ResponseEntity<ApiResponse<Member>> createMember(
            @Valid @RequestBody CreateMemberRequest request) {
        Member member = memberService.createMember(request);
        return ResponseEntity.ok(
            new ApiResponse<>(true, "Member created successfully", member)
        );
    }
}
```

### Frontend: Add New Screen

#### 1. Create Screen Component

```javascript
// mobile/src/screens/owner/AddMemberScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import api from '../../services/api';
import { COLORS } from '../../constants/colors';

export default function AddMemberScreen({ navigation }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !phone) {
      Alert.alert('Error', 'Please fill required fields');
      return;
    }

    try {
      setLoading(true);
      const response = await api.post('/owner/members', {
        name,
        phone,
        email,
      });

      Alert.alert('Success', 'Member created successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to create member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Member</Text>

      <TextInput
        style={styles.input}
        placeholder="Name *"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone *"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Creating...' : 'Create Member'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.background.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 15,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
```

#### 2. Add Navigation

```javascript
// In OwnerNavigator.js or create a stack navigator
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddMemberScreen from '../screens/owner/AddMemberScreen';

const Stack = createNativeStackNavigator();

function MembersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MembersList" component={MembersScreen} />
      <Stack.Screen name="AddMember" component={AddMemberScreen} />
    </Stack.Navigator>
  );
}
```

## 🧪 Testing

### Backend Unit Tests

```java
// backend/src/test/java/com/gym/management/service/MemberServiceTest.java
package com.gym.management.service;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class MemberServiceTest {

    @Autowired
    private MemberService memberService;

    @Test
    void testCreateMember() {
        // Test implementation
    }
}
```

### Frontend Testing

```javascript
// mobile/__tests__/LoginScreen.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LoginScreen from '../src/screens/auth/LoginScreen';

describe('LoginScreen', () => {
  it('renders correctly', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);
    expect(getByPlaceholderText('Username')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
  });
});
```

## 🎨 Styling Guidelines

### Colors
Always use colors from `mobile/src/constants/colors.js`:

```javascript
import { COLORS } from '../../constants/colors';

const styles = StyleSheet.create({
  text: {
    color: COLORS.text.primary,  // Not hardcoded color
  },
});
```

### Component Structure

```javascript
// Good structure
export default function MyScreen() {
  // 1. State
  const [data, setData] = useState([]);

  // 2. Hooks
  useEffect(() => {
    fetchData();
  }, []);

  // 3. Functions
  const fetchData = async () => {
    // implementation
  };

  // 4. Render
  return (
    <View style={styles.container}>
      {/* UI */}
    </View>
  );
}

// 5. Styles
const styles = StyleSheet.create({
  // styles
});
```

## 🔐 Security Best Practices

### Backend
1. Always validate input with `@Valid`
2. Use `@PreAuthorize` for role-based access
3. Never expose sensitive data in responses
4. Use DTOs instead of entities in responses

### Frontend
1. Store tokens in SecureStore (not AsyncStorage)
2. Clear tokens on logout
3. Handle 401 responses globally
4. Validate user input before API calls

## 📦 Database Migrations

When adding new tables/columns:

1. Create migration file in `database/migrations/`
2. Update entity classes
3. Test with `spring.jpa.hibernate.ddl-auto=validate`

## 🚀 Deployment Checklist

### Backend
- [ ] Change `jwt.secret` to production key
- [ ] Set `spring.jpa.hibernate.ddl-auto=validate`
- [ ] Enable HTTPS
- [ ] Configure CORS for production URLs
- [ ] Set up logging
- [ ] Enable production profile

### Frontend
- [ ] Update `API_BASE_URL` to production
- [ ] Remove console.logs
- [ ] Enable production optimizations
- [ ] Test on real devices
- [ ] Set up error tracking (Sentry)

## 📝 Code Style

### Backend (Java)
- Use `camelCase` for variables
- Use `PascalCase` for classes
- Always use `@Override`
- Keep methods small (<20 lines)

### Frontend (JavaScript)
- Use `camelCase` for variables/functions
- Use `PascalCase` for components
- Use arrow functions
- Keep components small

## 🐛 Debugging Tips

### Backend
```bash
# Enable debug mode
mvn spring-boot:run -Dspring-boot.run.arguments=--debug
```

### Frontend
```bash
# React Native Debugger
# Press 'j' in terminal to open debugger
```

## 📚 Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

**Happy Coding! 🚀**

### **Comprehensive API Documentation for Authentication Service**

This API documentation outlines all endpoints of the authentication service, including OTP-based login, link-based login, and social media login. Designed for scalability, fault tolerance, and real-time CRM integration, the service incorporates SQS for message queuing and asynchronous processing. These APIs reflect best practices in security, modularity, and extensibility, crafted by a **10+ year experienced Software Architect**.

---

### **Endpoints**

---

### **1. Request OTP**

**Endpoint**: `POST /auth/request-otp`

**Description**: Generates and sends an OTP to the user via the specified method. Simultaneously, it queues a job to push the user's initial data to the CRM.

---

#### **Headers**:
```text
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36
```

---

#### **Request Body**:
```json
{
  "method": "mobile", // Options: 'mobile', 'email', 'whatsapp'
  "identifier": "9876543210", // Mobile number or email address
  "domain": "example.com", // Domain where the request originated
  "utmData": { // Optional: UTM parameters
    "utmSource": "google",
    "utmCampaign": "summer-sale",
    "utmMedium": "cpc",
    "utmKeyword": "online mba"
  }
}
```

---

#### **Response**:
- **Success**: 200 OK
```json
{
  "success": true,
  "message": "OTP sent successfully."
}
```

- **Error**: 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid request format."
}
```

---

#### **Behavior**:
1. Extracts device details from the `User-Agent` header.
2. Queues a job in SQS to push user data to the CRM.
3. Sends the OTP using the specified delivery method.

---

### **2. Validate OTP**

**Endpoint**: `POST /auth/validate-otp`

**Description**: Verifies the OTP entered by the user. If valid, it authenticates the user and updates the CRM with the authentication event.

---

#### **Request Body**:
```json
{
  "method": "mobile", // Options: 'mobile', 'email', 'whatsapp'
  "identifier": "9876543210",
  "otp": "123456"
}
```

---

#### **Response**:
- **Success**: 200 OK
```json
{
  "success": true,
  "message": "OTP validated successfully.",
  "authToken": "eyJhbGciOiJIUzI1NiIsInR...",
  "crmStatus": "Lead updated in CRM."
}
```

- **Error**: 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired OTP."
}
```

---

#### **Behavior**:
1. Verifies the OTP against the stored value.
2. Authenticates the user and generates a session token.
3. Queues a job in SQS to update the CRM with the authentication status.

---

### **3. Request Login Link**

**Endpoint**: `POST /auth/request-login-link`

**Description**: Sends a time-bound login link to the user's mobile or email for passwordless login. Simultaneously queues a job to push the user's initial data to the CRM.

---

#### **Request Body**:
```json
{
  "method": "email", // Options: 'email', 'mobile'
  "identifier": "user@example.com",
  "domain": "example.com",
  "utmData": { // Optional
    "utmSource": "google",
    "utmCampaign": "winter-sale",
    "utmMedium": "email"
  }
}
```

---

#### **Response**:
- **Success**: 200 OK
```json
{
  "success": true,
  "message": "Login link sent successfully."
}
```

- **Error**: 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid email or mobile number."
}
```

---

#### **Behavior**:
1. Generates a unique login link with a short expiration time.
2. Sends the link via email or SMS.
3. Queues a job in SQS to push the user's initial data to the CRM.

---

### **4. Validate Login Link**

**Endpoint**: `GET /auth/validate-login-link`

**Description**: Validates the login link when the user clicks on it. If valid, it logs the user in and updates the CRM with the authentication event.

---

#### **Request Parameters**:
- `token`: Unique token generated for the login link.

---

#### **Response**:
- **Success**: 200 OK
```json
{
  "success": true,
  "message": "Login link validated successfully.",
  "authToken": "eyJhbGciOiJIUzI1NiIsInR...",
  "crmStatus": "Lead updated in CRM."
}
```

- **Error**: 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired login link."
}
```

---

#### **Behavior**:
1. Verifies the login link token.
2. Authenticates the user and generates a session token.
3. Queues a job in SQS to update the CRM with the authentication status.

---

### **5. Social Media Login**

**Endpoint**: `POST /auth/social-login`

**Description**: Authenticates a user using third-party social login providers like Google, Facebook, LinkedIn, or Microsoft.

---

#### **Request Body**:
```json
{
  "provider": "google", // Options: 'google', 'facebook', 'linkedin', 'microsoft'
  "token": "eyJhbGciOiJIUzI1NiIsInR..." // Social login token
}
```

---

#### **Response**:
- **Success**: 200 OK
```json
{
  "success": true,
  "message": "Social login successful.",
  "authToken": "eyJhbGciOiJIUzI1NiIsInR...",
  "crmStatus": "Lead updated in CRM."
}
```

- **Error**: 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid social login token."
}
```

---

#### **Behavior**:
1. Validates the token with the respective provider.
2. Retrieves user details and authenticates the user.
3. Queues a job in SQS to push the lead data to the CRM.

---

### **Worker Job Processing**

#### **1. Push Initial Data to CRM**
- **Triggered By**: OTP or login link request.
- **Job Payload**:
```json
{
  "type": "push-initial-data",
  "data": {
    "phone": "9876543210",
    "utmSource": "google",
    "utmCampaign": "summer-sale",
    "utmMedium": "cpc",
    "browser": "Chrome",
    "os": "Windows",
    "platform": "Laptop",
    "domain": "example.com"
  }
}
```

---

#### **2. Update Lead Data in CRM**
- **Triggered By**: User profile updates or successful authentication.
- **Job Payload**:
```json
{
  "type": "update-lead-data",
  "run_id": "RUN12345",
  "data": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "9876543210",
    "state": "California",
    "city": "Los Angeles",
    "programName": "MBA",
    "authStatus": "authenticated",
    "timestamp": "2024-12-04T12:00:00Z"
  }
}
```

---

### **Design Highlights**

1. **Unified Architecture**:
   - Integrates OTP, login link, and social login seamlessly into a single system.

2. **Real-Time Data Synchronization**:
   - Pushes initial data to CRM immediately and updates it incrementally.

3. **Secure Communication**:
   - Protects all data exchanges with encryption and token validation.

4. **Extensibility**:
   - Supports new login methods and CRM integrations with minimal effort.

5. **Scalable Design**:
   - Uses SQS and worker processes for reliable, asynchronous processing.

---
### **Database Documentation for Authentication Service (MongoDB)**

This database schema is designed for the authentication service to handle OTP-based, link-based, and social login authentication. It supports seamless CRM integration and maintains scalability and extensibility. Each collection is structured to ensure efficient querying and storage, while maintaining security and flexibility.

---

### **Collections**

#### **1. `users`**
Stores user profiles for authenticated users.

**Schema**:
```json
{
  "_id": ObjectId,                // Unique identifier for the user
  "name": String,                 // User's full name
  "email": String,                // User's email address
  "phone": String,                // User's phone number
  "state": String,                // User's state
  "city": String,                 // User's city
  "programName": String,          // Name of the program the user is interested in
  "programElective": String,      // Elective within the program
  "region": String,               // Region (e.g., North, West)
  "university": String,           // University associated with the user
  "utmData": {                    // UTM parameters for marketing attribution
    "utmAdgroupId": String,
    "utmCreativeId": String,
    "utmDevice": String,
    "utmNetwork": String,
    "utmCampaignId": String,
    "utmMatchType": String,
    "utmKeyword": String,
    "utmPlacement": String,
    "utmSource": String,
    "utmCampaign": String,
    "utmMedium": String
  },
  "deviceInfo": {                 // Device details extracted from User-Agent
    "browser": String,
    "os": String,
    "platform": String
  },
  "authMethods": {                // Authentication methods used by the user
    "otp": Boolean,
    "loginLink": Boolean,
    "social": [String]            // List of social platforms (e.g., "google", "facebook")
  },
  "crmRunId": String,             // Run ID from the CRM for this user
  "authStatus": String,           // Authentication status (e.g., "authenticated", "pending")
  "createdAt": Date,              // User creation timestamp
  "updatedAt": Date               // Last updated timestamp
}
```

**Indexes**:
- **Primary Index**:
  ```javascript
  db.users.createIndex({ phone: 1 }, { unique: true });
  ```
- **Secondary Indexes**:
  ```javascript
  db.users.createIndex({ email: 1 });
  db.users.createIndex({ "utmData.utmSource": 1, "utmData.utmCampaign": 1 });
  ```

---

#### **2. `otp_sessions`**
Tracks OTPs generated for users.

**Schema**:
```json
{
  "_id": ObjectId,                // Unique identifier for the OTP session
  "identifier": String,           // Mobile number or email associated with the OTP
  "otp": String,                  // Generated OTP (hashed for security)
  "expiresAt": Date,              // Expiry timestamp for the OTP
  "isValid": Boolean,             // Indicates if the OTP is still valid
  "createdAt": Date               // OTP creation timestamp
}
```

**Indexes**:
- **Primary Index**:
  ```javascript
  db.otp_sessions.createIndex({ identifier: 1 });
  ```
- **TTL Index for Expiration**:
  ```javascript
  db.otp_sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  ```

---

#### **3. `login_links`**
Tracks login links generated for users.

**Schema**:
```json
{
  "_id": ObjectId,                // Unique identifier for the login link
  "identifier": String,           // Mobile number or email associated with the link
  "token": String,                // Unique token for the login link
  "expiresAt": Date,              // Expiry timestamp for the login link
  "isValid": Boolean,             // Indicates if the login link is still valid
  "createdAt": Date               // Link creation timestamp
}
```

**Indexes**:
- **Primary Index**:
  ```javascript
  db.login_links.createIndex({ token: 1 });
  ```
- **TTL Index for Expiration**:
  ```javascript
  db.login_links.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  ```

---

#### **4. `crm_jobs`**
Tracks jobs queued for CRM updates.

**Schema**:
```json
{
  "_id": ObjectId,                // Unique identifier for the CRM job
  "type": String,                 // Job type (e.g., "push-initial-data", "update-lead-data")
  "runId": String,                // Run ID associated with the lead in the CRM
  "payload": {                    // Data payload for the job
    "name": String,
    "email": String,
    "phone": String,
    "state": String,
    "city": String,
    "programName": String,
    "programElective": String,
    "utmData": {
      "utmSource": String,
      "utmCampaign": String,
      "utmMedium": String
    },
    "authStatus": String
  },
  "status": String,               // Job status (e.g., "pending", "completed", "failed")
  "attempts": Number,             // Number of attempts to process the job
  "createdAt": Date,              // Job creation timestamp
  "updatedAt": Date               // Last updated timestamp
}
```

**Indexes**:
- **Primary Index**:
  ```javascript
  db.crm_jobs.createIndex({ runId: 1 });
  ```
- **Status Index**:
  ```javascript
  db.crm_jobs.createIndex({ status: 1 });
  ```

---

#### **5. `social_logins`**
Tracks social login attempts for users.

**Schema**:
```json
{
  "_id": ObjectId,                // Unique identifier for the social login
  "identifier": String,           // Email or unique social media identifier
  "provider": String,             // Social login provider (e.g., "google", "facebook")
  "token": String,                // Social login token
  "userId": ObjectId,             // Reference to the `users` collection
  "createdAt": Date               // Social login attempt timestamp
}
```

**Indexes**:
- **Primary Index**:
  ```javascript
  db.social_logins.createIndex({ provider: 1, identifier: 1 }, { unique: true });
  ```

---

### **Example Document**

#### **1. `users` Document**
```json
{
  "_id": "64b7a7c2df85e814a88f7a4e",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "9876543210",
  "state": "California",
  "city": "Los Angeles",
  "programName": "MBA",
  "programElective": "Finance",
  "region": "West Coast",
  "university": "University A",
  "utmData": {
    "utmSource": "google",
    "utmCampaign": "summer-sale",
    "utmMedium": "cpc",
    "utmKeyword": "online mba"
  },
  "deviceInfo": {
    "browser": "Chrome",
    "os": "Windows",
    "platform": "Laptop"
  },
  "authMethods": {
    "otp": true,
    "loginLink": true,
    "social": ["google", "facebook"]
  },
  "crmRunId": "RUN12345",
  "authStatus": "authenticated",
  "createdAt": "2024-12-01T10:00:00Z",
  "updatedAt": "2024-12-04T12:00:00Z"
}
```

---

### **Design Highlights**

1. **Scalable Architecture**:
   - Collections and indexes are optimized for high read and write throughput.
2. **Data Consistency**:
   - Strong relationships between collections ensure accurate tracking of authentication events and CRM updates.
3. **Secure Storage**:
   - Sensitive fields (e.g., OTP, tokens) are encrypted.
4. **Extensibility**:
   - Schema supports future enhancements like additional authentication methods or CRM integrations.
5. **TTL Indexes**:
   - Automatically removes expired OTPs and login links to save storage and maintain security.

This MongoDB schema ensures a robust and scalable data layer for the authentication service. Let me know if further refinements are needed!
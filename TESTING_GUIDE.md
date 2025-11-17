# Email Verification System - Quick Start Guide

## Current Status ✅

Email verification system is **fully implemented** and ready to test.

### Backend Server
- Running on: **http://localhost:5001**
- Database: MongoDB Connected ✓
- SMTP: Mailtrap configured ✓
- Port auto-switching: Enabled (uses 5001 if 5000 in use) ✓

### Frontend
- Ready for testing at Vite dev server
- All API endpoints configured to port 5001
- React Router integrated ✓

---

## Testing the Email Verification Flow

### Prerequisites
1. Backend running on port 5001
2. Frontend dev server running (port 5173)
3. Test email account (use Mailtrap to verify emails)

### Step-by-Step Testing

#### **Test 1: User Signup with Email Verification**

1. Open frontend at `http://localhost:5173`
2. Navigate to **Sign Up** page
3. Fill in the form:
   - Full Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
4. Click **Create Account**

**Expected Result:**
- Success toast: "Account created! Please verify your email."
- Redirected to `/verify-email` page
- Page shows email address (test@example.com)

#### **Test 2: Check Email for Verification Code**

1. Go to **Mailtrap** (https://mailtrap.io)
2. Check inbox in your test project
3. Find email from "dond1603_db_user@sandbox.smtp.mailtrap.io"
4. Copy the 6-digit verification code

**Expected Result:**
- Email subject: "Verify Your Email - Travel Booking Platform"
- HTML formatted email with welcome message
- 6-digit code clearly displayed
- Instructions mentioning 24-hour expiration

#### **Test 3: Verify Email with Code**

1. On verification page, enter the 6-digit code
2. Code auto-fills spaces
3. Button enables when 6 digits entered
4. Click **Verify Email**

**Expected Result:**
- Success toast: "Email verified successfully!"
- Redirected to home page (`/`)
- User data stored in localStorage
- JWT token stored

#### **Test 4: Login After Verification**

1. Navigate to **Login** page
2. Enter credentials:
   - Email: test@example.com
   - Password: password123
3. Click **Login**

**Expected Result:**
- Success toast: "Login successful!"
- Redirected to `/profile` (or `/admin` if admin user)
- User data displayed in profile

---

## Testing Error Cases

### **Test 5: Login Before Email Verification**

1. Sign up again with new email: test2@example.com
2. Do NOT verify email
3. Go to **Login** page
4. Enter login credentials
5. Click **Login**

**Expected Result:**
- Info toast: "Please verify your email first"
- Redirected to verification page
- Email pre-filled in state

### **Test 6: Invalid Verification Code**

1. On verification page, enter wrong code (e.g., 000000)
2. Click **Verify Email**

**Expected Result:**
- Error toast: "Invalid verification code"
- Error message displayed in red box
- Stays on verification page

### **Test 7: Expired Verification Code**

1. Wait 24+ hours OR manually update database
2. Try to verify with old code

**Expected Result:**
- Error toast: "Verification code expired. Please request a new one."
- Show resend option

### **Test 8: Resend Verification Code**

1. On verification page, click **Resend Code**
2. Wait for new email in Mailtrap

**Expected Result:**
- Success toast: "Verification code sent to your email"
- Button shows countdown (60s)
- New email arrives with new 6-digit code
- New code can be used to verify

### **Test 9: Duplicate Email Registration**

1. Try to sign up with already registered email
2. (e.g., test@example.com if previously verified)

**Expected Result:**
- Error toast: "Email already registered"
- Form stays on signup page

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  avatar: String,
  coverPhoto: String,
  role: Number (0 = user, 1 = admin),
  isVerified: Boolean, // false until email verified
  verificationCode: String, // 6-digit code
  verificationCodeExpires: Date, // 24 hours from generation
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Response Examples

### Register (Success)
```json
{
  "message": "Registration successful. Please check your email to verify your account.",
  "_id": "507f1f77bcf86cd799439011",
  "email": "test@example.com",
  "isVerified": false
}
```

### Verify Email (Success)
```json
{
  "message": "Email verified successfully",
  "_id": "507f1f77bcf86cd799439011",
  "name": "Test User",
  "email": "test@example.com",
  "role": 0,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login (Not Verified)
```json
{
  "message": "Please verify your email to login",
  "needsVerification": true,
  "email": "test@example.com"
}
```

### Login (Success)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Test User",
  "email": "test@example.com",
  "role": 0,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Troubleshooting

### Email Not Arriving
1. Check Mailtrap inbox (https://mailtrap.io/dashboard)
2. Check SPAM/Junk folder
3. Verify SMTP credentials in backend `.env`
4. Check backend logs for email sending errors

### Port 5001 Issue
1. Run `netstat -ano | findstr "5001"` in PowerShell
2. If port 5001 is in use, backend will try 5002, 5003, etc.
3. Update frontend API URL accordingly

### Verification Code Issues
1. Codes are 6 digits only
2. No special characters allowed
3. Case insensitive (backend handles)
4. Expires after 24 hours
5. New code overwrites old code

### CORS Issues
1. Ensure frontend origin is in `allowedOrigins` in `index.js`
2. Current allowed origins: localhost:3000, localhost:5173
3. For production, update CORS configuration

---

## Key Files Reference

| File | Purpose | Type |
|------|---------|------|
| `backend/models/userModel.js` | User schema with verification fields | Model |
| `backend/controllers/authController.js` | Auth logic (register, verify, login) | Controller |
| `backend/routes/authRoute.js` | Auth API endpoints | Routes |
| `frontend/pages/VerificationPage.tsx` | Email verification form | Page |
| `frontend/components/auth/SignupForm.tsx` | User registration form | Component |
| `frontend/pages/LoginPage.tsx` | User login form | Page |
| `frontend/App.tsx` | App routing with verification route | App |

---

## Next Steps After Testing

1. ✅ Test all scenarios above
2. ✅ Verify emails send successfully
3. ✅ Check database for created users
4. ⬜ Add rate limiting for resend attempts
5. ⬜ Add email history logging
6. ⬜ Implement SMS verification option
7. ⬜ Add admin panel for managing unverified users

---

## Support & Debugging

### Enable Debug Logging
In backend `authController.js`, uncomment:
```javascript
console.log('Email sending to:', email);
console.log('Verification code:', verificationCode);
```

### Check Backend Logs
Terminal output shows:
- Server startup messages
- MongoDB connection status
- API request logs (Morgan middleware)
- Email sending status

### Monitor Mailtrap
1. Go to https://mailtrap.io
2. Select your test project
3. Watch incoming emails in real-time
4. View full email content and headers

---

**Last Updated:** November 16, 2025
**Status:** Ready for Testing ✅

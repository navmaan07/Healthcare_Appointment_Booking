# Healthcare Appointment Booking System

![MediBook Banner](https://via.placeholder.com/1200x400/0F172A/06B6D4?text=MediBook+-+Healthcare+Appointment+Booking)

A premium, full-stack web application built with the MERN stack that enables patients to seamlessly discover healthcare professionals, view their availability, and schedule appointments in real-time. Doctors get a dedicated dashboard to manage their schedules and approve or cancel patient appointments.

## 🌟 Key Features

### For Patients
- **Discover Doctors**: Browse a directory of verified doctors.
- **Advanced Search**: Filter doctors by specialization (e.g., Cardiologist, Dentist).
- **Real-Time Scheduling**: Pick a specific date and view a doctor's available time slots.
- **Smart Booking System**: The system prevents double-booking and instantly confirms available slots.
- **Patient Dashboard**: Track all upcoming and past appointments along with their current status.

### For Doctors
- **Availability Management**: Easily update daily available time slots (e.g., `10:00 AM, 11:30 AM`).
- **Doctor Dashboard**: View all patient bookings categorized by date and time.
- **Status Controls**: Approve pending appointments or cancel them to free up the time slot.

### Security & Architecture
- **Role-Based Access Control (RBAC)**: Distinct permissions and dashboards for Patients and Doctors.
- **JWT Authentication**: Secure login sessions with encrypted JSON Web Tokens.
- **Password Hashing**: Passwords securely hashed using `bcryptjs`.
- **Premium UI/UX**: Built with modern "Glassmorphism" aesthetics, dynamic CSS animations, and responsive layouts.

---

## 🛠 Technology Stack

**Frontend**
- React.js (Vite)
- React Router DOM (Navigation)
- Axios (API Communication)
- Context API (State Management)
- Vanilla CSS (Premium Glassmorphism styling)
- Lucide React (Icons)

**Backend**
- Node.js & Express.js (REST API)
- MongoDB & Mongoose (Database & ORM)
- JSON Web Tokens (Authentication)
- Bcrypt.js (Security)

---

## 📁 Project Structure

```text
Healthcare Appointment Booking/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, etc.)
│   │   ├── context/        # AuthContext for state management
│   │   ├── pages/          # Home, Login, Register, Doctors, Dashboard
│   │   ├── App.jsx         # App routing and layout
│   │   └── index.css       # Global design system & styles
│   └── vite.config.js      # Vite configuration (Proxy setup)
│
└── server/                 # Node.js/Express Backend
    ├── config/             # Database connection setup
    ├── controllers/        # Business logic (auth, doctor, appointments)
    ├── middleware/         # JWT verification, RBAC, Error Handling
    ├── models/             # Mongoose schemas (User, Doctor, Appointment)
    ├── routes/             # API Endpoint routing
    ├── index.js            # Server entry point
    └── .env                # Environment variables
```

---

## 🚀 Installation & Setup

### Prerequisites
1. **Node.js**: Ensure Node.js (v16+) is installed.
2. **MongoDB**: Ensure MongoDB is running locally on port `27017` or have a MongoDB Atlas URI ready.

### 1. Clone & Setup Backend
Navigate to the `server` directory and install dependencies:
```bash
cd "server"
npm install
```

Ensure the `.env` file in the `server` directory contains:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/healthcare_booking
JWT_SECRET=supersecretjwtkey_12345!
```

### 2. Setup Frontend
Navigate to the `client` directory and install dependencies:
```bash
cd "../client"
npm install
```

---

## 💻 Running the Application

You need to run both the backend and frontend simultaneously in **two separate terminal windows**.

**Terminal 1 (Backend):**
```bash
cd server
node index.js
```
*Expected Output: `Server running on port 5000` & `MongoDB Connected`*

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```
*Expected Output: `VITE ready` & `Local: http://localhost:5173/`*

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🧪 How to Check & Test the Project

To fully experience the application, follow this exact user flow:

### Phase 1: Doctor Setup
1. Open the app and click **Sign Up**.
2. Toggle the button to **Doctor** at the top of the form.
3. Fill in your details (e.g., Name: Dr. Smith, Specialization: Cardiologist).
4. Upon successful registration, you will be redirected to the **Doctor Dashboard**.
5. Under **Manage Availability**, enter some time slots separated by commas (e.g., `09:00 AM, 11:00 AM, 02:00 PM`) and click **Update**.
6. Click **Logout**.

### Phase 2: Patient Booking Flow
1. Click **Sign Up** again, but this time stay on the **Patient** tab.
2. Register a new patient account.
3. Once in the dashboard, navigate to **Find Doctors** using the top navigation bar.
4. You will see Dr. Smith listed. You can test the **Search Bar** by typing "Cardiologist".
5. Pick a date using the **Select Date** calendar picker.
6. Click on an available time slot (e.g., `09:00 AM`) to book the appointment.
7. You will be redirected to the Patient Dashboard where you can see your appointment marked as `Pending`.

### Phase 3: Doctor Approval
1. **Logout** of the Patient account and **Login** using Dr. Smith's credentials.
2. On the Doctor Dashboard, you will now see the patient's appointment request under **Your Appointments**.
3. Click the **Approve** button. The status will immediately turn green and update to `Approved`.
4. *(Optional Testing)*: If you log back into the patient account, try booking Dr. Smith again for `09:00 AM` on the same date. The system will block it, proving the double-booking prevention works perfectly!

---

## 📡 Core API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| `POST` | `/api/auth/register` | Register a new patient | Public |
| `POST` | `/api/auth/register-doctor` | Register a new doctor | Public |
| `POST` | `/api/auth/login` | Authenticate user & get JWT | Public |
| `GET`  | `/api/doctors` | Get all approved doctors | Public |
| `PUT`  | `/api/doctors/availability` | Update available time slots | Doctor Only |
| `POST` | `/api/appointments` | Book a new appointment | Patient Only |
| `GET`  | `/api/appointments/my-appointments` | Get logged-in patient's bookings | Patient Only |
| `GET`  | `/api/appointments/doctor-appointments` | Get logged-in doctor's bookings | Doctor Only |
| `PUT`  | `/api/appointments/:id/status` | Update appointment status | Doctor Only |

---
*Built with ❤️ utilizing the MERN Stack.*

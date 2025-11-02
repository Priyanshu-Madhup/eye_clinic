# Eye Clinic - Full-Stack Web Application

A comprehensive eye clinic management system with role-based access control, built with React.js frontend and Python FastAPI backend.

## 🚀 Features

### Authentication System
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (Admin & Patient/User)
- SQLite database for user management

### Frontend Pages
- **Home/Landing Page**: Eye clinic branding with quick links
- **About Us**: Clinic information, mission, and team
- **Services**: List of eye care services with descriptions
- **Book Appointment**: Appointment booking form (requires login)
- **Location**: Google Maps integration with clinic address
- **Patient Resources**: Eye care tips and FAQs
- **Login/Register**: User authentication

### Role-Based Dashboards

#### Admin Dashboard
- View all appointments with filtering
- Approve/reject/delete appointments
- Manage services (add/edit/delete)
- Manage FAQs and eye care tips
- View all registered users

#### Patient/User Dashboard
- Book new appointments
- View own appointments
- Cancel appointments
- Update profile information

## 🛠️ Tech Stack

### Frontend
- React.js 19.2.0
- React Router DOM 6.20.0
- Axios 1.6.2
- CSS3 with responsive design

### Backend
- Python 3.8+
- FastAPI 0.104.1
- SQLAlchemy 2.0.23
- SQLite database
- JWT authentication (python-jose)
- Password hashing (passlib with bcrypt)

## 📋 Prerequisites

- Node.js 14+ and npm
- Python 3.8+
- pip (Python package manager)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
cd x:\eye_hospital\eye_clinic
```

### 2. Backend Setup

#### Install Python dependencies:

```powershell
cd backend
pip install -r requirements.txt
```

#### Configure environment variables (optional):

The `.env` file is already created with default values. You can modify it if needed:

```env
SECRET_KEY=your-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=sqlite:///./eye_clinic.db
```

#### Run the FastAPI backend:

```powershell
uvicorn main:app --reload
```

The backend API will be available at: **http://localhost:8000**
API documentation at: **http://localhost:8000/docs**

### 3. Frontend Setup

Open a new terminal window:

```powershell
cd x:\eye_hospital\eye_clinic
npm install
npm start
```

The React app will open at: **http://localhost:3000**

## 👤 Default Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`

### Create User Account
Register a new account through the Register page

## 📁 Project Structure

```
eye_clinic/
├── backend/
│   ├── main.py           # FastAPI application entry point
│   ├── database.py       # Database configuration
│   ├── models.py         # SQLAlchemy models
│   ├── schemas.py        # Pydantic schemas
│   ├── auth.py           # Authentication utilities
│   ├── requirements.txt  # Python dependencies
│   └── .env             # Environment variables
│
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   └── ProtectedRoute.js
│   ├── pages/
│   │   ├── Home.js/css
│   │   ├── About.js/css
│   │   ├── Services.js/css
│   │   ├── Location.js/css
│   │   ├── Resources.js/css
│   │   ├── Login.js/css
│   │   ├── Dashboard.js
│   │   ├── AdminDashboard.js/css
│   │   └── UserDashboard.js/css
│   ├── context/
│   │   └── AuthContext.js
│   ├── utils/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── public/
├── package.json
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login

### Users
- `GET /api/users/me` - Get current user info
- `GET /api/users` - Get all users (Admin only)

### Appointments
- `GET /api/appointments` - Get appointments (all for admin, own for users)
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/{id}` - Update appointment status (Admin only)
- `DELETE /api/appointments/{id}` - Delete appointment

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (Admin only)
- `PUT /api/services/{id}` - Update service (Admin only)
- `DELETE /api/services/{id}` - Delete service (Admin only)

### FAQs
- `GET /api/faqs` - Get all FAQs
- `POST /api/faqs` - Create FAQ (Admin only)
- `PUT /api/faqs/{id}` - Update FAQ (Admin only)
- `DELETE /api/faqs/{id}` - Delete FAQ (Admin only)

## 🎨 Features Implemented

✅ JWT token-based authentication  
✅ Password hashing with bcrypt  
✅ Role-based access control  
✅ Protected routes  
✅ Responsive design  
✅ Form validations  
✅ Success/error notifications  
✅ CORS configuration  
✅ Clean, modern UI  
✅ SQLite database with proper schema  
✅ RESTful API design  

## 🚦 Running the Application

1. Start the backend server (in backend directory):
   ```powershell
   uvicorn main:app --reload
   ```

2. Start the frontend (in root directory):
   ```powershell
   npm start
   ```

3. Access the application at `http://localhost:3000`

4. Login with admin credentials or register a new account

## 🧪 Testing

- Navigate through all pages
- Register a new user account
- Login with user credentials
- Book an appointment
- Login as admin
- Manage appointments, services, and FAQs

## 📝 Notes

- Database file `eye_clinic.db` will be created automatically on first run
- Default services and FAQs are populated on startup
- All API endpoints are documented at `/docs` when backend is running
- CORS is configured to allow requests from `http://localhost:3000`

## 🔒 Security Features

- Passwords are hashed using bcrypt
- JWT tokens for stateless authentication
- Protected API routes requiring valid tokens
- Role-based authorization
- SQL injection prevention through SQLAlchemy ORM

## 📞 Support

For issues or questions, please refer to the API documentation at `http://localhost:8000/docs`

---

**Built with ❤️ for Eye Clinic Management**

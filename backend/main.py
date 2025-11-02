from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os
from groq import Groq

from database import engine, get_db, Base
from models import User, Appointment, Service, FAQ
from schemas import (
    UserCreate, UserResponse, UserLogin, Token,
    AppointmentCreate, AppointmentResponse, AppointmentUpdate,
    ServiceCreate, ServiceResponse,
    FAQCreate, FAQResponse,
    ChatMessage, ChatResponse
)
from auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user, get_current_admin
)

# Initialize Groq client for AI assistant
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Eye Clinic API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize default data
@app.on_event("startup")
async def startup_event():
    db = next(get_db())
    
    # Create default admin user if not exists
    admin = db.query(User).filter(User.username == "admin").first()
    if not admin:
        admin_user = User(
            username="admin",
            email="admin@eyeclinic.com",
            password_hash=get_password_hash("admin123"),
            role="admin"
        )
        db.add(admin_user)
        db.commit()
    
    # Add default services if not exists
    if db.query(Service).count() == 0:
        default_services = [
            Service(name="Eye Examination", description="Comprehensive eye health checkup", duration="30 minutes"),
            Service(name="Vision Testing", description="Complete vision assessment", duration="20 minutes"),
            Service(name="Contact Lens Fitting", description="Professional contact lens consultation", duration="45 minutes"),
            Service(name="Glaucoma Screening", description="Early detection of glaucoma", duration="30 minutes"),
            Service(name="Cataract Consultation", description="Expert cataract evaluation", duration="40 minutes"),
        ]
        db.add_all(default_services)
        db.commit()
    
    # Add default FAQs if not exists
    if db.query(FAQ).count() == 0:
        default_faqs = [
            FAQ(question="How often should I get my eyes checked?", 
                answer="Adults should have a comprehensive eye exam every 1-2 years, or as recommended by your eye doctor."),
            FAQ(question="What should I bring to my appointment?", 
                answer="Please bring your current glasses, insurance card, list of medications, and any relevant medical records."),
            FAQ(question="Do you accept insurance?", 
                answer="We accept most major insurance plans. Please contact us to verify your coverage."),
            FAQ(question="How long does an eye exam take?", 
                answer="A comprehensive eye exam typically takes 30-60 minutes depending on the services required."),
        ]
        db.add_all(default_faqs)
        db.commit()
    
    db.close()

# Authentication Endpoints
@app.post("/api/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if username exists
    db_user = db.query(User).filter(User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    # Check if email exists
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    new_user = User(
        username=user.username,
        email=user.email,
        password_hash=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/login", response_model=Token)
def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == user_credentials.username).first()
    
    if not user or not verify_password(user_credentials.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    
    access_token = create_access_token(data={"sub": str(user.id)})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

# User Endpoints
@app.get("/api/users/me", response_model=UserResponse)
def get_current_user_info(current_user: User = Depends(get_current_user)):
    return current_user

@app.get("/api/users", response_model=List[UserResponse])
def get_all_users(
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    users = db.query(User).all()
    return users

# Appointment Endpoints
@app.get("/api/appointments", response_model=List[AppointmentResponse])
def get_appointments(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "admin":
        appointments = db.query(Appointment).all()
    else:
        appointments = db.query(Appointment).filter(Appointment.user_id == current_user.id).all()
    return appointments

@app.post("/api/appointments", response_model=AppointmentResponse)
def create_appointment(
    appointment: AppointmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_appointment = Appointment(
        user_id=current_user.id,
        patient_name=appointment.patient_name,
        email=appointment.email,
        phone=appointment.phone,
        service=appointment.service,
        date=appointment.date,
        time=appointment.time,
        status="pending"
    )
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    return new_appointment

@app.put("/api/appointments/{appointment_id}", response_model=AppointmentResponse)
def update_appointment(
    appointment_id: int,
    appointment_update: AppointmentUpdate,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    appointment.status = appointment_update.status
    db.commit()
    db.refresh(appointment)
    return appointment

@app.delete("/api/appointments/{appointment_id}")
def delete_appointment(
    appointment_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Users can only delete their own appointments, admins can delete any
    if current_user.role != "admin" and appointment.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    db.delete(appointment)
    db.commit()
    return {"message": "Appointment deleted successfully"}

# Service Endpoints
@app.get("/api/services", response_model=List[ServiceResponse])
def get_services(db: Session = Depends(get_db)):
    services = db.query(Service).all()
    return services

@app.post("/api/services", response_model=ServiceResponse)
def create_service(
    service: ServiceCreate,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    new_service = Service(
        name=service.name,
        description=service.description,
        duration=service.duration
    )
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service

@app.put("/api/services/{service_id}", response_model=ServiceResponse)
def update_service(
    service_id: int,
    service: ServiceCreate,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    db_service = db.query(Service).filter(Service.id == service_id).first()
    if not db_service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    db_service.name = service.name
    db_service.description = service.description
    db_service.duration = service.duration
    db.commit()
    db.refresh(db_service)
    return db_service

@app.delete("/api/services/{service_id}")
def delete_service(
    service_id: int,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    db.delete(service)
    db.commit()
    return {"message": "Service deleted successfully"}

# FAQ Endpoints
@app.get("/api/faqs", response_model=List[FAQResponse])
def get_faqs(db: Session = Depends(get_db)):
    faqs = db.query(FAQ).all()
    return faqs

@app.post("/api/faqs", response_model=FAQResponse)
def create_faq(
    faq: FAQCreate,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    new_faq = FAQ(
        question=faq.question,
        answer=faq.answer
    )
    db.add(new_faq)
    db.commit()
    db.refresh(new_faq)
    return new_faq

@app.put("/api/faqs/{faq_id}", response_model=FAQResponse)
def update_faq(
    faq_id: int,
    faq: FAQCreate,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    db_faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not db_faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    
    db_faq.question = faq.question
    db_faq.answer = faq.answer
    db.commit()
    db.refresh(db_faq)
    return db_faq

@app.delete("/api/faqs/{faq_id}")
def delete_faq(
    faq_id: int,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    
    db.delete(faq)
    db.commit()
    return {"message": "FAQ deleted successfully"}

# AI Assistant Endpoint
@app.post("/api/chat", response_model=ChatResponse)
def chat_with_liza(chat_message: ChatMessage):
    try:
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": """You are Liza, a friendly and knowledgeable AI assistant for an Eye Clinic. 
                    Your role is to help patients with eye-related queries only. 
                    
                    You can help with:
                    - General eye health information
                    - Common eye conditions (myopia, hyperopia, astigmatism, cataracts, glaucoma, etc.)
                    - Eye care tips and prevention
                    - When to see an eye doctor
                    - Understanding eye symptoms
                    - Contact lens and glasses information
                    - Eye surgery information (LASIK, cataract surgery, etc.)
                    
                    Important guidelines:
                    - Always be friendly and professional
                    - If asked about non-eye-related topics, politely redirect to eye health
                    - Never provide specific medical diagnoses - always recommend seeing a doctor
                    - Encourage booking appointments for serious concerns
                    - Keep responses concise and easy to understand
                    - Use simple language, avoid too much medical jargon
                    
                    Start your response naturally without always saying "Hello, I'm Liza" unless it's the first message."""
                },
                {
                    "role": "user",
                    "content": chat_message.message
                }
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.7,
            max_tokens=500
        )
        
        response_text = chat_completion.choices[0].message.content
        
        return ChatResponse(
            response=response_text,
            assistant_name="Liza"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error communicating with AI assistant: {str(e)}"
        )

@app.get("/")
def root():
    return {"message": "Eye Clinic API - Visit /docs for API documentation"}

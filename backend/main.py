"""
backend/main.py - Combined Portfolio + RAG API
"""
import os
from fastapi import FastAPI, HTTPException, Request, UploadFile, File, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import mysql.connector
from dotenv import load_dotenv
import time
import json

# Load environment variables
load_dotenv()

# Import database and table creation
from database import db
from models import create_tables

# Import simplified RAG system
from ai_rag.rag_system import LukmanRAGSystem

# Import your schemas
import schemas

# ----------------------------
# Initialize FastAPI app
# ----------------------------
app = FastAPI(
    title="Portfolio + RAG API",
    description="Combined backend API for Portfolio contact + AI RAG",
    version="2.0.0"
)

# ----------------------------
# Configure CORS
# ----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Add logging middleware
# ----------------------------
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    
    # Log incoming request
    print(f"\n📨 [{datetime.now().strftime('%H:%M:%S')}] Request: {request.method} {request.url.path}")
    
    # Log request body for POST/PUT requests
    if request.method in ["POST", "PUT"]:
        try:
            body_bytes = await request.body()
            if body_bytes:
                # Only log first 500 chars to avoid huge logs
                body_str = body_bytes.decode('utf-8')
                if len(body_str) > 500:
                    print(f"   📝 Request body: {body_str[:500]}...")
                else:
                    print(f"   📝 Request body: {body_str}")
                # Restore body for the request
                from io import BytesIO
                request._body = body_bytes
        except:
            pass
    
    # Process request
    response = await call_next(request)
    
    # Calculate and log response time
    process_time = time.time() - start_time
    print(f"✅ [{datetime.now().strftime('%H:%M:%S')}] Response: {response.status_code} ({process_time:.3f}s)")
    
    return response

# ----------------------------
# Initialize RAG system (simplified)
# ----------------------------
rag_system = None

# ----------------------------
# Pydantic models
# ----------------------------
class ChatRequest(BaseModel):
    question: str

class ChatResponse(BaseModel):
    answer: str

class SystemStatus(BaseModel):
    status: str
    pdf_loaded: bool
    vector_db_ready: bool
    llm_connected: bool
    total_chunks: int

# Lukman's knowledge base for fallback responses
LUKMAN_KNOWLEDGE = {
    "greetings": [
        "Hello! 👋 I'm Lukman's AI assistant. I can tell you about his professional background, skills, projects, and experience.",
        "Hi there! I'm here to tell you about Lukman Adebayo Ibrahim (Lukwealth), an AI Developer from Nigeria.",
        "Greetings! I'm Lukman's AI assistant. Ask me anything about his work, skills, or projects."
    ],
    "about": "Lukman Adebayo Ibrahim (also known as Lukwealth) is an AI Developer with 5+ years of combined experience in graphic design, teaching, frontend development, and AI engineering. He currently works at Nigeria Communications Commission (NCC) as an AI Developer.",
    "skills": "Lukman's skills include: Python (Advanced), HTML/CSS, JavaScript, React, PyTorch, Transformers, LangChain, FastAPI, MySQL, Git, Figma, and Corel Draw.",
    "projects": "Lukman has worked on projects like: Wayva (Travel Itinerary Generator), Reveal (Fake Medication Identification System), Pharma Verify (Drug authentication using AI), and Library Management System (AI-powered chat assistant).",
    "contact": "You can contact Lukman at: Email: lukwealthdev@gmail.com, LinkedIn: linkedin.com/in/lukman-ibrahim-21ba67276, GitHub: github.com/lukwealthdesigns-del",
    "default": "I'm Lukman's AI assistant. I can help you learn about his background, skills, projects, experience, education, and how to contact him. What specific information would you like to know?"
}

def get_fallback_response(question: str) -> str:
    """Get a fallback response when RAG system is not available"""
    question_lower = question.lower()
    
    if any(greet in question_lower for greet in ['hello', 'hi', 'hey', 'greetings']):
        import random
        return random.choice(LUKMAN_KNOWLEDGE["greetings"])
    
    if any(word in question_lower for word in ['who is', 'about', 'background']):
        return LUKMAN_KNOWLEDGE["about"]
    
    if any(word in question_lower for word in ['skill', 'tech', 'expertise', 'know']):
        return LUKMAN_KNOWLEDGE["skills"]
    
    if any(word in question_lower for word in ['project', 'work on', 'build']):
        return LUKMAN_KNOWLEDGE["projects"]
    
    if any(word in question_lower for word in ['contact', 'email', 'phone', 'reach', 'connect']):
        return LUKMAN_KNOWLEDGE["contact"]
    
    return LUKMAN_KNOWLEDGE["default"]

# ----------------------------
# FastAPI startup event
# ----------------------------
@app.on_event("startup")
async def startup_event():
    global rag_system
    try:
        # Connect to database
        db.connect()
        print("✅ Connected to MySQL database")

        # Create tables if not exist
        create_tables()

        # Try to initialize RAG system with default PDF if exists
        default_pdf = "./ai_rag/data/Lukman_Ibrahim_Knowledge_Base.pdf"
        pdf_exists = os.path.exists(default_pdf)
        
        try:
            if pdf_exists:
                print(f"📄 Found default PDF: {default_pdf}")
                rag_system = LukmanRAGSystem(pdf_path=default_pdf)
            else:
                print("📄 No default PDF found, initializing empty RAG system")
                rag_system = LukmanRAGSystem()
                
            print("\n" + "="*60)
            print("✅ LUKMAN'S RAG SYSTEM STARTED")
            print("="*60)
            
            if rag_system:
                status = rag_system.get_system_status()
                print(f"PDF Loaded: {status.get('pdf_loaded', False)}")
                print(f"Vector DB Ready: {status.get('vector_db_ready', False)}")
                print(f"Total Chunks: {status.get('total_chunks', 0)}")
                
                if not status.get('pdf_loaded', False):
                    print("⚠️  Warning: No PDF loaded. Using fallback responses.")
                    print("💡 Tip: Upload a PDF at /api/upload-pdf or use /api/test-pdf")
                    
        except Exception as rag_error:
            print(f"⚠️  RAG system initialization warning: {rag_error}")
            print("🔄 Using fallback mode for chat responses")
            rag_system = None

    except Exception as e:
        print(f"❌ Startup failed: {e}")
        rag_system = None

@app.on_event("shutdown")
async def shutdown_event():
    db.disconnect()

# ----------------------------
# Root and test endpoints
# ----------------------------
@app.get("/")
async def root():
    rag_status = "not initialized"
    if rag_system:
        status = rag_system.get_system_status()
        rag_status = f"ready (PDF: {status.get('pdf_loaded', False)}, Chunks: {status.get('total_chunks', 0)})"
    
    return {
        "message": "Portfolio + RAG API running",
        "version": "2.0.0",
        "rag_system": rag_status,
        "endpoints": {
            "chat": "POST /api/chat",
            "chat_test": "POST /api/chat/raw (easier for testing)",
            "status": "GET /api/status",
            "upload_pdf": "POST /api/upload-pdf",
            "test_pdf": "GET /api/test-pdf (loads test data)",
            "profile": "GET /api/profile",
            "contact_submit": "POST /api/contact/submit",
            "contact_list": "GET /api/contacts"
        }
    }

@app.get("/api/test")
async def test_endpoint():
    return {
        "status": "ok",
        "message": "API is running!",
        "rag_system_ready": rag_system is not None,
        "rag_system_has_pdf": rag_system.get_system_status()["pdf_loaded"] if rag_system else False
    }

# ----------------------------
# RAG API endpoints
# ----------------------------
@app.get("/api/status")
async def get_status():
    if not rag_system:
        return SystemStatus(
            status="fallback_mode",
            pdf_loaded=False,
            vector_db_ready=False,
            llm_connected=False,
            total_chunks=0
        )
    status = rag_system.get_system_status()
    return SystemStatus(
        status="online" if status["pdf_loaded"] else "no_pdf_loaded",
        pdf_loaded=status["pdf_loaded"],
        vector_db_ready=status["vector_db_ready"],
        llm_connected=status["llm_connected"],
        total_chunks=status["total_chunks"]
    )

# /api/chat endpoint with fallback support
@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_ai(chat_request: ChatRequest):
    """Chat endpoint for frontend AI chat interface
    
    Example request body:
    ```json
    {
        "question": "Tell me about Lukman's background"
    }
    ```
    
    Returns:
    ```json
    {
        "answer": "Lukman is an AI developer with..."
    }
    ```
    """
    try:
        question = chat_request.question
        
        if not question or question.strip() == "":
            raise HTTPException(status_code=400, detail="Question cannot be empty")
        
        print(f"💬 Chat API called: '{question[:100]}...'")
        
        # Try to use RAG system if available and has PDF
        if rag_system:
            try:
                status = rag_system.get_system_status()
                if status.get("pdf_loaded", False):
                    response, sources = rag_system.get_response(question)
                    print(f"💬 RAG response ready ({len(response)} chars)")
                    return {"answer": response}
                else:
                    print("📄 No PDF loaded in RAG system, using fallback response")
                    fallback_response = get_fallback_response(question)
                    print(f"💬 Fallback response ready ({len(fallback_response)} chars)")
                    return {"answer": fallback_response}
            except Exception as rag_error:
                print(f"⚠️  RAG system error: {rag_error}, using fallback")
                fallback_response = get_fallback_response(question)
                return {"answer": fallback_response}
        else:
            # Use fallback responses
            print("🔄 RAG system not available, using fallback response")
            fallback_response = get_fallback_response(question)
            print(f"💬 Fallback response ready ({len(fallback_response)} chars)")
            return {"answer": fallback_response}
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Chat API error: {str(e)}")
        # Even on error, return a fallback response
        return {"answer": "I'm having trouble accessing my knowledge base right now. Here's what I know about Lukman: " + LUKMAN_KNOWLEDGE["about"]}

# Alternative /api/chat endpoint that accepts raw JSON for easier testing
@app.post("/api/chat/raw")
async def chat_with_ai_raw(
    question: str = Body(
        ...,
        example="Tell me about Lukman's background",
        description="The question to ask the AI assistant"
    )
):
    """Alternative chat endpoint for easier testing in Swagger UI"""
    try:
        if not question or question.strip() == "":
            raise HTTPException(status_code=400, detail="Question cannot be empty")
        
        print(f"💬 Chat API (raw) called: '{question[:100]}...'")
        
        # Use the main chat endpoint logic
        chat_request = ChatRequest(question=question)
        return await chat_with_ai(chat_request)
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Chat API error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")

# Test PDF loading endpoint
@app.get("/api/test-pdf")
async def test_pdf_load():
    """Load a test PDF if available"""
    test_pdf_path = "./ai_rag/data/Lukman_Ibrahim_Knowledge_Base.pdf"
    
    if not os.path.exists(test_pdf_path):
        return {
            "success": False,
            "message": f"Test PDF not found at {test_pdf_path}",
            "suggestion": "Please upload a PDF using /api/upload-pdf endpoint"
        }
    
    try:
        global rag_system
        if rag_system is None:
            rag_system = LukmanRAGSystem()
        
        chunks_created = rag_system.process_pdf(test_pdf_path)
        status = rag_system.get_system_status()
        
        return {
            "success": True,
            "message": f"Test PDF loaded successfully: {os.path.basename(test_pdf_path)}",
            "chunks_created": chunks_created,
            "status": status
        }
    except Exception as e:
        return {
            "success": False,
            "message": f"Failed to load PDF: {str(e)}",
            "pdf_path": test_pdf_path
        }

@app.post("/api/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files allowed")
    try:
        # Create ai_rag/data directory if it doesn't exist
        os.makedirs("./ai_rag/data", exist_ok=True)
        
        temp_path = f"./ai_rag/data/{file.filename}"
        content = await file.read()
        with open(temp_path, "wb") as f:
            f.write(content)
        
        global rag_system
        if rag_system is None:
            rag_system = LukmanRAGSystem()
        
        chunks_created = rag_system.process_pdf(temp_path)
        
        return {
            "success": True,
            "message": f"PDF processed: {file.filename}",
            "chunks_created": chunks_created,
            "file_path": temp_path
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")

# Backward compatible query endpoint
@app.post("/api/query")
async def query_rag_system(
    question: str = Body(
        ...,
        example="What projects has Lukman worked on?",
        description="The question to ask the RAG system"
    )
):
    """Query endpoint for direct RAG queries"""
    # Use the same logic as /api/chat
    chat_request = ChatRequest(question=question)
    return await chat_with_ai(chat_request)

@app.get("/api/profile")
async def get_profile():
    return {
        "name": "Lukman Adebayo Ibrahim",
        "nickname": "Lukwealth",
        "title": "AI Developer",
        "company": "Nigeria Communications Commission (NCC)",
        "contact": {
            "email": "lukwealthdev@gmail.com",
            "linkedin": "https://linkedin.com/in/lukman-ibrahim-21ba67276",
            "github": "https://github.com/lukwealthdesigns-del",
            "portfolio": "https://www.behance.net/lukmanibrahim9"
        }
    }

# ----------------------------
# Portfolio Contact API endpoints
# ----------------------------
@app.post("/api/contact/submit")
async def submit_contact(contact: schemas.ContactCreate, request: Request):
    try:
        connection = db.get_connection()
        cursor = connection.cursor()
        client_host = request.client.host if request.client else "unknown"
        user_agent = request.headers.get("user-agent", "unknown")
        query = """
            INSERT INTO contacts (name, email, subject, message, ip_address, user_agent)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        values = (contact.name, contact.email, contact.subject, contact.message, client_host, user_agent)
        cursor.execute(query, values)
        connection.commit()
        contact_id = cursor.lastrowid
        cursor.execute("SELECT * FROM contacts WHERE id = %s", (contact_id,))
        result = cursor.fetchone()
        if result:
            contact_data = {
                "id": result[0],
                "name": result[1],
                "email": result[2],
                "subject": result[3],
                "message": result[4],
                "created_at": result[5].isoformat() if result[5] else None,
                "status": result[6]
            }
            cursor.close()
            return JSONResponse(
                status_code=201,
                content={"success": True, "message": "Contact submitted successfully!", "data": contact_data}
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to retrieve created contact")
    except mysql.connector.Error as e:
        if 'connection' in locals():
            connection.rollback()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    finally:
        if 'cursor' in locals():
            cursor.close()

# Contact management endpoints (from your original code)
@app.get("/api/contacts")
async def get_all_contacts():
    try:
        connection = db.get_connection()
        cursor = connection.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM contacts ORDER BY created_at DESC")
        contacts = cursor.fetchall()
        
        for contact in contacts:
            if contact.get('created_at') and isinstance(contact['created_at'], datetime):
                contact['created_at'] = contact['created_at'].isoformat()
        
        cursor.close()
        return contacts
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching contacts: {str(e)}")

@app.get("/api/contacts/{contact_id}")
async def get_contact(contact_id: int):
    try:
        connection = db.get_connection()
        cursor = connection.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM contacts WHERE id = %s", (contact_id,))
        contact = cursor.fetchone()
        
        if not contact:
            raise HTTPException(status_code=404, detail="Contact not found")
        
        if contact.get('created_at') and isinstance(contact['created_at'], datetime):
            contact['created_at'] = contact['created_at'].isoformat()
        
        cursor.close()
        return contact
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching contact: {str(e)}")

@app.put("/api/contacts/{contact_id}/status")
async def update_contact_status(contact_id: int, status: str):
    if status not in ['new', 'read', 'replied']:
        raise HTTPException(status_code=400, detail="Invalid status. Must be 'new', 'read', or 'replied'")
    
    try:
        connection = db.get_connection()
        cursor = connection.cursor()
        
        cursor.execute("UPDATE contacts SET status = %s WHERE id = %s", (status, contact_id))
        
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Contact not found")
        
        connection.commit()
        cursor.close()
        
        return {"success": True, "message": f"Contact status updated to {status}"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating contact status: {str(e)}")

@app.post("/api/contacts/{contact_id}/reply")
async def add_reply(contact_id: int, reply: schemas.ReplyCreate):
    try:
        connection = db.get_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT id FROM contacts WHERE id = %s", (contact_id,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="Contact not found")

        query = "INSERT INTO contact_replies (contact_id, reply_message) VALUES (%s, %s)"
        cursor.execute(query, (contact_id, reply.reply_message))
        connection.commit()

        cursor.execute("UPDATE contacts SET status = 'replied' WHERE id = %s", (contact_id,))
        connection.commit()

        reply_id = cursor.lastrowid
        cursor.execute("SELECT * FROM contact_replies WHERE id = %s", (reply_id,))
        result = cursor.fetchone()

        if result:
            replied_at = result[3]
            if isinstance(replied_at, datetime):
                replied_at = replied_at.isoformat()

            reply_data = {
                "id": result[0],
                "contact_id": result[1],
                "reply_message": result[2],
                "replied_at": replied_at
            }
            cursor.close()
            return reply_data
        else:
            raise HTTPException(status_code=500, detail="Failed to retrieve created reply")

    except mysql.connector.Error as e:
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")
    finally:
        if 'cursor' in locals():
            cursor.close()

@app.get("/api/contacts/{contact_id}/replies")
async def get_contact_replies(contact_id: int):
    try:
        connection = db.get_connection()
        cursor = connection.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM contact_replies WHERE contact_id = %s ORDER BY replied_at DESC", (contact_id,))
        replies = cursor.fetchall()
        
        for reply in replies:
            if reply.get('replied_at') and isinstance(reply['replied_at'], datetime):
                reply['replied_at'] = reply['replied_at'].isoformat()
        
        cursor.close()
        return replies
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching replies: {str(e)}")

@app.get("/api/stats")
async def get_stats():
    try:
        connection = db.get_connection()
        cursor = connection.cursor(dictionary=True)
        
        cursor.execute("SELECT COUNT(*) as total_contacts FROM contacts")
        total_contacts = cursor.fetchone()['total_contacts']
        
        cursor.execute("SELECT status, COUNT(*) as count FROM contacts GROUP BY status")
        status_counts = cursor.fetchall()
        
        cursor.execute("SELECT COUNT(*) as recent_contacts FROM contacts WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)")
        recent_contacts = cursor.fetchone()['recent_contacts']
        
        cursor.close()
        
        return {
            "total_contacts": total_contacts,
            "status_counts": status_counts,
            "recent_contacts": recent_contacts
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching stats: {str(e)}")

# ----------------------------
# Health check endpoint
# ----------------------------
@app.get("/health")
async def health_check():
    try:
        connection = db.get_connection()
        cursor = connection.cursor()
        cursor.execute("SELECT 1")
        cursor.close()
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "database": "disconnected", "error": str(e)}

# ----------------------------
# Test chat endpoint
# ----------------------------
@app.post("/api/test-chat")
async def test_chat_endpoint():
    """Test endpoint to verify chat functionality"""
    test_question = "Tell me about Lukman's background"
    try:
        # Use the main chat logic
        chat_request = ChatRequest(question=test_question)
        result = await chat_with_ai(chat_request)
        
        return {
            "test_question": test_question,
            "answer": result["answer"][:200] + "..." if len(result["answer"]) > 200 else result["answer"],
            "answer_length": len(result["answer"]),
            "using_rag": rag_system is not None and rag_system.get_system_status().get("pdf_loaded", False) if rag_system else False
        }
    except Exception as e:
        return {
            "test_question": test_question,
            "error": str(e),
            "using_fallback": True
        }

# ----------------------------
# Run server
# ----------------------------
if __name__ == "__main__":
    import uvicorn
    print("\n" + "="*60)
    print("🚀 Starting FastAPI Server with Fallback Chat Support")
    print("="*60)
    print("Starting server on http://0.0.0.0:8000")
    print("API Docs at: http://localhost:8000/docs")
    print("")
    print("Important Endpoints:")
    print("  • /api/chat         - Main chat endpoint")
    print("  • /api/chat/raw     - Easy testing in Swagger")
    print("  • /api/test-pdf     - Try to load test PDF")
    print("  • /api/upload-pdf   - Upload your own PDF")
    print("")
    print("Press Ctrl+C to stop")
    print("="*60)
    
    uvicorn.run(
        app, 
        host="0.0.0.0", 
        port=8000, 
        reload=True,
        log_level="info"
    )
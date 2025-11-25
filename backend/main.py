from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from database import db
import schemas
import mysql.connector
from datetime import datetime
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="Portfolio Contact API",
    description="Backend API for handling portfolio contact form submissions",
    version="1.0.0"
)

# CORS middleware - updated with more origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000", 
        "http://127.0.0.1:3000",
        "http://localhost:5173",  # Vite dev server
        "http://127.0.0.1:5173",  # Vite dev server
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    try:
        db.connect()
        print("✅ FastAPI server started successfully")
    except Exception as e:
        print(f"❌ Startup failed: {e}")

@app.on_event("shutdown")
async def shutdown_event():
    db.disconnect()

@app.get("/")
async def root():
    return {"message": "Portfolio Contact API is running!"}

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

@app.post("/api/contact/submit")
async def submit_contact(contact: schemas.ContactCreate, request: Request):
    try:
        connection = db.get_connection()
        cursor = connection.cursor()

        # Get client information
        client_host = request.client.host if request.client else "unknown"
        user_agent = request.headers.get("user-agent", "unknown")

        # Insert contact into database
        query = """
            INSERT INTO contacts (name, email, subject, message, ip_address, user_agent)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        values = (contact.name, contact.email, contact.subject, contact.message, client_host, user_agent)
        
        cursor.execute(query, values)
        connection.commit()

        # Get the inserted contact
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
                content={
                    "success": True,
                    "message": "Contact message submitted successfully!",
                    "data": contact_data
                }
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to retrieve created contact")

    except mysql.connector.Error as e:
        if 'connection' in locals():
            connection.rollback()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")
    finally:
        if 'cursor' in locals():
            cursor.close()

# ADD THE MISSING ENDPOINTS HERE:

@app.get("/api/contacts")
async def get_all_contacts():
    try:
        connection = db.get_connection()
        cursor = connection.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM contacts ORDER BY created_at DESC")
        contacts = cursor.fetchall()
        
        # Convert datetime objects to strings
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
        
        # Convert datetime to string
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

        # Check if contact exists
        cursor.execute("SELECT id FROM contacts WHERE id = %s", (contact_id,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="Contact not found")

        # Insert reply
        query = "INSERT INTO contact_replies (contact_id, reply_message) VALUES (%s, %s)"
        cursor.execute(query, (contact_id, reply.reply_message))
        connection.commit()

        # Update contact status to replied
        cursor.execute("UPDATE contacts SET status = 'replied' WHERE id = %s", (contact_id,))
        connection.commit()

        # Get the inserted reply
        reply_id = cursor.lastrowid
        cursor.execute("SELECT * FROM contact_replies WHERE id = %s", (reply_id,))
        result = cursor.fetchone()

        if result:
            # Convert datetime to string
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
        
        # Convert datetime objects to strings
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
        
        # Total contacts
        cursor.execute("SELECT COUNT(*) as total_contacts FROM contacts")
        total_contacts = cursor.fetchone()['total_contacts']
        
        # Contacts by status
        cursor.execute("SELECT status, COUNT(*) as count FROM contacts GROUP BY status")
        status_counts = cursor.fetchall()
        
        # Recent contacts (last 7 days)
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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app", 
        host="0.0.0.0", 
        port=8000, 
        reload=True,
        log_level="debug"
    )
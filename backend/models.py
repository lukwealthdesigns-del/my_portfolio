from database import db
from datetime import datetime

def create_tables():
    connection = db.get_connection()
    cursor = connection.cursor()

    # Create contacts table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contacts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            subject VARCHAR(500) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('new', 'read', 'replied') DEFAULT 'new',
            ip_address VARCHAR(45),
            user_agent TEXT
        )
    ''')

    # Create replies table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contact_replies (
            id INT AUTO_INCREMENT PRIMARY KEY,
            contact_id INT NOT NULL,
            reply_message TEXT NOT NULL,
            replied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
        )
    ''')

    connection.commit()
    cursor.close()
    print("Tables created successfully")

# Initialize tables when module is imported
create_tables()
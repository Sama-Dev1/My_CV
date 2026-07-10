from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app) # Allow frontend to talk to backend

@app.route('/')
def index():
    return app.send_static_file('index.html')

# Configuration - You can change these to your real email settings
EMAIL_ADDRESS = "n68324755@gmail.com"
EMAIL_PASSWORD = "your-app-password-here" # Use an App Password if using Gmail

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')

    print(f"Received message from {name} ({email}): {message}")

    # Log the message to a file as a backup
    with open("messages.txt", "a") as f:
        f.write(f"Name: {name}\nEmail: {email}\nMessage: {message}\n{'-'*20}\n")

    # Optional: Send an actual email (requires valid SMTP settings)
    # try:
    #     msg = MIMEMultipart()
    #     msg['From'] = EMAIL_ADDRESS
    #     msg['To'] = EMAIL_ADDRESS
    #     msg['Subject'] = f"Portfolio Contact from {name}"
    #     msg.attach(MIMEText(f"Name: {name}\nEmail: {email}\n\nMessage:\n{message}", 'plain'))
    #     
    #     server = smtplib.SMTP('smtp.gmail.com', 587)
    #     server.starttls()
    #     server.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
    #     server.send_message(msg)
    #     server.quit()
    # except Exception as e:
    #     print(f"Error sending email: {e}")

    return jsonify({"status": "success", "message": "Message received and logged!"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)

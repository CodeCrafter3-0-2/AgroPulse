import tensorflow as tf
from keras.models import load_model
from keras.preprocessing import image
import numpy as np
from PIL import Image
import io
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# --- MODEL LOADING ---
# Apna .h5 model load karo
model = load_model('farm_model.h5')

# Model ki categories (Classes) define karo
class_names = ['Healthy', 'Pest Attack', 'Leaf Blight', 'Nutrient Deficiency']

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    file = request.files['file']
    img_bytes = file.read()
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    
    # Image preprocessing (Model ke size ke hisaab se, e.g., 224x224)
    img = img.resize((224, 224)) 
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) / 255.0  # Normalize

    # Prediction
    predictions = model.predict(img_array)
    score = tf.nn.softmax(predictions[0])
    result = class_names[np.argmax(score)]
    confidence = float(np.max(score)) * 100

    return jsonify({
        "prediction": result,
        "confidence": f"{confidence:.2f}%"
    })

# Purana WhatsApp Alert wala route yahan niche rehne dena
# ... (client.messages.create waala code)



from flask import Flask, request, jsonify
from twilio.rest import Client
from flask_cors import CORS


app = Flask(__name__)
CORS(app) # Taaki JS frontend se baat kar sake

# Twilio Credentials (Twilio dashboard se copy karo)
account_sid = 'ACb31d702360bbaea4edb6b2ca21f55867'
auth_token = '425e8d735fb12d20e64f5e74ed22bd40'
client = Client(account_sid, auth_token)

@app.route('/send-alert', methods=['POST'])
def send_whatsapp():
    data = request.json
    status = data.get('status')
    
    try:
        message = client.messages.create(
            from_='whatsapp:+14155238886', # Twilio Sandbox Number
            body=f"Agri-Vision AI Alert: Pump is now {status}! ✅",
            to='whatsapp:+918847374303' # Apna mobile number
        )
        return jsonify({"message": "Alert Sent!", "sid": message.sid}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)


    import serial
import time
import requests # WhatsApp alert trigger karne ke liye

# Arduino ka PORT check karke yahan dalo (e.g., 'COM3' or '/dev/ttyUSB0')
try:
    ser = serial.Serial('COM3', 9600, timeout=1)
    time.sleep(2)
except:
    print("Arduino not connected!")

def monitor_moisture():
    while True:
        if ser.in_waiting > 0:
            line = ser.readline().decode('utf-8').strip()
            if line.isdigit():
                moisture = int(line)
                print(f"Current Moisture: {moisture}%")

                # Logic: Agar moisture 30% se kam hai
                if moisture < 30:
                    print("Alert: Moisture Low! Starting Motor...")
                    # WhatsApp Alert bhejo
                    send_whatsapp_notification("LOW (Below 30%) - Motor Started")
                    # Hardware ko command bhejo motor ON karne ke liye
                    ser.write(b'ON') 
                else:
                    ser.write(b'OFF')

def send_whatsapp_notification(status):
    # Aapka purana WhatsApp alert route use karega
    url = "http://127.0.0.1:5000/send-alert"
    requests.post(url, json={"status": status})

# Is function ko alag thread mein chalana hoga



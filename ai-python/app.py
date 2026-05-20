from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# AI Prediction API
@app.route('/predict', methods=['POST'])
def predict():

    data = request.json

    expiry_time = data.get("expiryTime", "")

    # Simple AI Freshness Logic
    if "1" in expiry_time:

        result = "High Urgency"

    elif "2" in expiry_time or "3" in expiry_time:

        result = "Medium Urgency"

    else:

        result = "Safe"

    return jsonify({
        "prediction": result
    })


# Run Flask Server
if __name__ == '__main__':

    app.run(port=5000)
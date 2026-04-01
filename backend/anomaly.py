from flask import Flask, request, jsonify
from sklearn.ensemble import IsolationForest
import pandas as pd

app = Flask(__name__)

# ✅ Home route
@app.route('/')
def home():
    return "Anomaly Detection Service Running 🚀"

# ✅ Detect route
@app.route('/detect', methods=['POST'])
def detect():
    try:
        data = request.get_json()
        logs = data['logs']

        # Handle empty logs
        if len(logs) == 0:
            return jsonify([])

        df = pd.DataFrame(logs)

        # Convert level to numeric
        df['level_num'] = df['level'].map({
            'info': 1,
            'warning': 2,
            'error': 3
        }).fillna(0)

        # Train model
        model = IsolationForest(contamination=0.2, random_state=42)
        df['anomaly'] = model.fit_predict(df[['level_num']])

        return jsonify(df['anomaly'].tolist())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5001, debug=True)
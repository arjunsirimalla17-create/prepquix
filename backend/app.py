from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)   # ✅ allows React connection


# ================= QUESTIONS =================
questions = [
    {
        "id": 1,
        "question": "What is Artificial Intelligence?",
        "options": [
            "Machine Intelligence",
            "Human Brain",
            "Internet",
            "Database"
        ],
        "answer": "Machine Intelligence"
    },
    {
        "id": 2,
        "question": "2 + 2 = ?",
        "options": ["2", "3", "4", "5"],
        "answer": "4"
    },
    {
        "id": 3,
        "question": "Capital of India?",
        "options": ["Mumbai", "Delhi", "Chennai", "Hyderabad"],
        "answer": "Delhi"
    }
]


# ================= API =================
@app.route("/questions", methods=["GET"])
def get_questions():
    return jsonify({
        "questions": questions
    })


# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True, port=5000)
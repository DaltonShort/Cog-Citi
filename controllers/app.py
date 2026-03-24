from flask import Flask, jsonify, request
from repository import get_all_employees, create_employee
from repository.account_repository import get_all_accounts, create_account

app = Flask(__name__)

users = [
    {"id": 1, "name": "Rohit"},
    {"id": 2, "name": "Alex"}
]

@app.route('/')
def home():
    return "Welcome to Flask API!"

@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users)

@app.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = next((u for u in users if u["id"] == user_id), None)
    return jsonify(user if user else {"error": "User not found"})

@app.route('/users', methods=['POST'])
def add_user():
    new_user = request.json
    users.append(new_user)
    return jsonify(new_user), 201

@app.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    for user in users:
        if user["id"] == user_id:
            user["name"] = request.json.get("name", user["name"])
            return jsonify(user)
    return jsonify({"error": "User not found"}), 404

@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    users = [u for u in users if u["id"] != user_id]
    return jsonify({"message": "User deleted"})

@app.route("/employees", methods=["GET"])
def get_employees():
    employees = get_all_employees()
    return jsonify([{
        "id": e.id,
        "name": e.name,
        "department": e.department,
        "salary": float(e.salary)
    } for e in employees])

@app.route("/employees", methods=["POST"])
def add_employee():
    data = request.json
    emp = create_employee(
        data["name"],
        data["department"],
        data["salary"]
    )
    return jsonify({"id": emp.id}), 201

@app.route("/accounts", methods=["GET"])
def list_accounts():
    """List all accounts in the bank."""
    accounts = get_all_accounts()
    return jsonify([{
        "id": acc.id,
        "account_number": acc.account_number,
        "account_holder": acc.account_holder,
        "account_type": acc.account_type,
        "balance": float(acc.balance),
        "created_at": acc.created_at.isoformat()
    } for acc in accounts])

@app.route("/accounts", methods=["POST"])
def create_new_account():
    """Create a new account."""
    data = request.json
    acc = create_account(
        data["account_number"],
        data["account_holder"],
        data["account_type"],
        data["balance"]
    )
    return jsonify({"id": acc.id, "account_number": acc.account_number}), 201

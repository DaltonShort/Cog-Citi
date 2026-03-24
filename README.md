# Bank Design Project - Refactored Structure

## Folder Organization

```
Citi Project/
├── models/                    # Data models
│   ├── __init__.py
│   └── employee.py           # Employee model
├── controllers/              # Flask routes and request handlers
│   ├── __init__.py
│   └── app.py               # Main Flask application
├── services/                 # Business logic layer (ready for expansion)
│   └── __init__.py
├── repository/               # Data access layer
│   ├── __init__.py
│   └── employee_repository.py  # Employee database operations
├── database.py              # Database configuration and session
├── main.py                  # Application entry point
└── __pycache__/
```

## Architecture Pattern

This project follows a **Layered Architecture** with clear separation of concerns:

- **Models**: SQLAlchemy ORM models for database entities
- **Controllers**: Flask routes that handle HTTP requests/responses
- **Services**: Business logic layer (currently empty, ready for expansion)
- **Repository**: Data access objects that interact with the database
- **Database**: Database configuration and session management

## Running the Application

```bash
python main.py
```

The Flask server will start on `http://localhost:5000`

## Next Steps

Consider moving business logic into the `services/` folder to keep controllers lean and improve testability.

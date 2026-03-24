from models.account import Account
from database import SessionLocal

def get_all_accounts():
    """Retrieve all accounts from the database."""
    db = SessionLocal()
    return db.query(Account).all()

def get_account_by_id(account_id):
    """Retrieve a specific account by ID."""
    db = SessionLocal()
    return db.query(Account).filter(Account.id == account_id).first()

def get_account_by_number(account_number):
    """Retrieve a specific account by account number."""
    db = SessionLocal()
    return db.query(Account).filter(Account.account_number == account_number).first()

def create_account(account_number, account_holder, account_type, balance):
    """Create a new account."""
    db = SessionLocal()
    account = Account(
        account_number=account_number,
        account_holder=account_holder,
        account_type=account_type,
        balance=balance
    )
    db.add(account)
    db.commit()
    db.refresh(account)
    return account

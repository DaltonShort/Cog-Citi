from sqlalchemy import Column, Integer, String, DECIMAL, DateTime
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer, primary_key=True, index=True)
    account_number = Column(String(50), unique=True, index=True)
    account_holder = Column(String(100))
    account_type = Column(String(50))  # Checking, Savings, etc.
    balance = Column(DECIMAL(15, 2))
    created_at = Column(DateTime, default=datetime.utcnow)

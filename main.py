"""
Main entry point for the Bank Design application.
Run this file to start the Flask server.
"""

from controllers import app

if __name__ == '__main__':
    app.run(debug=True)

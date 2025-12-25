# Student Speaking Assessment Report

This project displays a student's speaking assessment scores with a visual chart and dynamic feedback.

## How to run the project
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm start` to launch the application at http://localhost:3000.

## Data Source
The scores are stored in a local JSON file located at `src/data.json`. This mimics a backend API response.

## Feedback Logic
The feedback is generated dynamically based on the score:
- **Score >= 8**: "Excellent performance with strong control."
- **Score 6-7**: "Good performance with minor inaccuracies."
- **Score < 6**: "Needs improvement."

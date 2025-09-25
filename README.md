# Two Sum Solver

A full-stack web application that solves the classic "Two Sum" algorithm problem. Users can input a target sum and a list of numbers, and the application will find two numbers in the list that add up to the target sum.

## Project Structure

```
twosum/
├── frontend/          # React + Vite frontend
├── backend/           # FastAPI backend
└── README.md         # This file
```

## Features

- **Interactive Web Interface**: Clean, user-friendly form for inputting data
- **Dynamic Number Input**: Add/remove number fields as needed
- **Real-time Validation**: Form validation and error handling
- **Fast Algorithm**: Uses hash map approach for O(n) time complexity
- **RESTful API**: Well-structured backend with controller-route-server pattern
- **CORS Support**: Frontend and backend can run on different ports
- **Detailed Results**: Shows found pairs with indices and values

## Quick Start

1. **Backend Setup**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python server.py
   ```
   Server will run on `http://localhost:3000`

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Application will run on `http://localhost:5173` (or next available port)

3. **Usage**:
   - Open the frontend URL in your browser
   - Enter a target sum
   - Add numbers to the list
   - Click "Find Two Sum" to get results

## Algorithm

The application uses the efficient hash map approach to solve the Two Sum problem:

- **Time Complexity**: O(n)
- **Space Complexity**: O(n)
- **Method**: Single pass through the array, storing complements in a hash map

## Tech Stack

- **Frontend**: React 18, Vite, CSS3
- **Backend**: FastAPI, Python 3.13, Uvicorn
- **API**: RESTful JSON API with CORS support
# Two Sum Backend

FastAPI backend service that solves the Two Sum algorithm problem using a clean controller-route-server architecture pattern.

## Architecture

```
backend/
├── server.py                      # Main FastAPI application with CORS
├── requirements.txt               # Python dependencies
├── routes/
│   ├── __init__.py
│   └── twoSumRoutes.py           # API route definitions
└── controllers/
    ├── __init__.py
    └── twoSumController.py       # Two Sum algorithm implementation
```

## Features

- **FastAPI Framework**: Modern, fast web framework for building APIs
- **CORS Support**: Cross-Origin Resource Sharing enabled for frontend integration
- **Clean Architecture**: Separation of concerns with controllers and routes
- **Input Validation**: Pydantic models for request/response validation
- **Error Handling**: Comprehensive error handling and status codes
- **Efficient Algorithm**: Hash map implementation with O(n) time complexity

## Installation & Setup

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation Steps

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Server

### Development Mode

```bash
python server.py
```

The server will start on `http://localhost:3000`

### Production Mode

```bash
uvicorn server:app --host 0.0.0.0 --port 3000
```

## API Documentation

### Endpoint: POST /twosum

Solves the Two Sum problem for a given target and array of numbers.

**Request Body:**
```json
{
  "target_sum": 9,
  "numsArr": [2, 7, 11, 15]
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Found pair: 2 + 7 = 9",
  "indices": [0, 1],
  "values": [2, 7],
  "target": 9,
  "input": [2, 7, 11, 15]
}
```

**Response (No Solution):**
```json
{
  "success": false,
  "message": "No two numbers sum to the target",
  "indices": null,
  "values": null,
  "target": 10,
  "input": [1, 2, 3]
}
```

### Interactive API Documentation

Once the server is running, visit:
- **Swagger UI**: `http://localhost:3000/docs`
- **ReDoc**: `http://localhost:3000/redoc`

## Algorithm Details

The Two Sum controller implements an efficient hash map approach:

### TwoSumController Methods

1. **solve_two_sum(nums, target)**:
   - Core algorithm implementation
   - Returns tuple of indices or None
   - Time: O(n), Space: O(n)

2. **solve_two_sum_with_values(nums, target)**:
   - Wrapper method with detailed response
   - Handles edge cases and error messages
   - Returns comprehensive result dictionary

### Algorithm Steps

1. Create an empty hash map to store numbers and their indices
2. Iterate through the array once
3. For each number, calculate its complement (target - current number)
4. Check if complement exists in hash map
5. If found, return the indices; otherwise, store current number and index
6. If no solution found after full iteration, return None

## Dependencies

- **fastapi**: Web framework for building APIs
- **uvicorn**: ASGI server implementation
- **pydantic**: Data validation using Python type hints
- **python-multipart**: For handling multipart/form-data requests

## Environment Variables

The server uses default configurations but can be customized:

- `HOST`: Server host (default: 0.0.0.0)
- `PORT`: Server port (default: 3000)

## Error Handling

The API handles various error scenarios:

- Invalid input data (400 Bad Request)
- Server errors (500 Internal Server Error)
- Missing required fields (422 Unprocessable Entity)

## Development

### Project Structure

- **server.py**: Main application entry point with CORS and route registration
- **routes/twoSumRoutes.py**: Route definitions and request/response models
- **controllers/twoSumController.py**: Business logic and algorithm implementation

### Adding New Features

1. Add new controller methods in `controllers/`
2. Define routes in `routes/`
3. Register routes in `server.py`
4. Update this README with new endpoints

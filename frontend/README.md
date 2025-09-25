# Two Sum Frontend

A modern React-based frontend application for solving the Two Sum algorithm problem. Features a clean, interactive interface that allows users to input a target sum and dynamically add numbers to find pairs that sum to the target.

## Features

- **Interactive Form**: Clean, user-friendly interface for data input
- **Dynamic Number Fields**: Add/remove number input fields as needed
- **Real-time Validation**: Form validation with required field checking
- **Responsive Design**: Works well on desktop and mobile devices
- **Smart Result Display**: Color-coded results showing success, failure, or errors
- **Loading States**: Visual feedback during API requests

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with flexbox and grid
- **Fetch API**: For HTTP requests to backend

## Project Structure

```
frontend/
├── public/
│   └── vite.svg              # Vite logo
├── src/
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── main.jsx              # React app entry point
│   ├── index.css             # Global styles
│   └── assets/
│       └── react.svg         # React logo
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint configuration
```

## Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port)

### Build for Production

```bash
npm run build
```

Built files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### Basic Usage

1. **Enter Target Sum**: Input the number you want two array elements to sum to
2. **Add Numbers**: 
   - Start with the default number field
   - Click "Add Number" to add more input fields
   - Click "Remove" to delete specific number fields (minimum 1 required)
3. **Submit**: Click "Find Two Sum" to send the request to the backend
4. **View Results**: See the color-coded results below the form

### Result Types

#### ✅ Success (Pair Found)
- Shows the two numbers that sum to the target
- Displays their positions in the array (indices)
- Shows the mathematical equation

#### ❌ No Solution Found
- Indicates no valid pair exists
- Shows what target was searched for
- Explains why no solution was found

#### 🚨 Error
- Network connection issues
- Server errors
- Invalid input data

## Component Details

### App Component State

- `targetSum`: Stores the target sum value (string)
- `numsArr`: Array of number input values (array of strings)
- `isLoading`: Loading state during API requests (boolean)
- `result`: API response data (object or null)

### Key Functions

- `addNumberField()`: Adds a new empty number input field
- `updateNumber(index, value)`: Updates a specific number in the array
- `removeNumberField(index)`: Removes a number field (if more than 1 exists)
- `handleSubmit(e)`: Processes form submission and API call

## API Integration

The frontend communicates with the backend via HTTP POST requests:

**Endpoint**: `http://localhost:3000/twosum`

**Request Format**:
```json
{
  "target_sum": 9,
  "numsArr": [2, 7, 11, 15]
}
```

**Response Handling**:
- Parses JSON response from backend
- Handles network errors gracefully
- Displays appropriate user feedback

## Styling

### CSS Architecture

- **App.css**: Main component styles
- **index.css**: Global styles and CSS reset
- **Responsive Design**: Flexbox-based layout
- **Color Scheme**: Professional blue/green/red color palette

### Key Style Classes

- `.container`: Main application wrapper
- `.form`: Form styling with background and padding
- `.form-group`: Individual form field containers
- `.number-input-group`: Number input with remove button
- `.result`: Result display area with color coding
- `.success-message`, `.error-message`, `.no-solution-message`: Result state styles

## Configuration

### Backend URL

The frontend is configured to send requests to `http://localhost:3000/twosum`. To change this:

1. Open `src/App.jsx`
2. Find the `fetch` call in `handleSubmit`
3. Update the URL to match your backend location

### Development Server Port

To change the development server port:

1. Open `vite.config.js`
2. Add server configuration:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     server: {
       port: 3001 // Your desired port
     }
   })
   ```

## Dependencies

### Production Dependencies
- **react**: Core React library
- **react-dom**: React DOM rendering

### Development Dependencies
- **@vitejs/plugin-react**: Vite React plugin
- **vite**: Build tool and dev server
- **eslint**: Code linting
- **@eslint/js**: ESLint JavaScript support
- **eslint-plugin-react**: React-specific linting rules
- **eslint-plugin-react-hooks**: React hooks linting
- **eslint-plugin-react-refresh**: React refresh linting
- **globals**: Global variables for ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Adding New Features

1. **New Components**: Create in `src/components/` (if you add this directory)
2. **New Styles**: Add to `App.css` or create component-specific CSS files
3. **State Management**: Use React hooks (useState, useEffect, etc.)
4. **API Calls**: Follow the existing fetch pattern in `handleSubmit`

### Debugging

- Use browser developer tools
- Check network tab for API requests
- Console logs are helpful for state debugging
- React Developer Tools browser extension recommended

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

import { useState } from 'react'
import './App.css'

function App() {
  const [targetSum, setTargetSum] = useState('')
  const [numsArr, setNumsArr] = useState([''])
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)

  const addNumberField = () => {
    setNumsArr([...numsArr, ''])
  }

  const updateNumber = (index, value) => {
    const updatedNums = [...numsArr]
    updatedNums[index] = value
    setNumsArr(updatedNums)
  }

  const removeNumberField = (index) => {
    if (numsArr.length > 1) {
      const updatedNums = numsArr.filter((_, i) => i !== index)
      setNumsArr(updatedNums)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setResult(null)

    try {
      const numbers = numsArr
        .filter(num => num.trim() !== '')
        .map(num => parseFloat(num))
        .filter(num => !isNaN(num))

      const payload = {
        target_sum: parseFloat(targetSum),
        numsArr: numbers
      }

      const response = await fetch('http://localhost:3000/twosum', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
      setResult({ error: 'Failed to connect to server' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Two Sum Solver</h1>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="target-sum">Target Sum:</label>
          <input
            id="target-sum"
            type="number"
            value={targetSum}
            onChange={(e) => setTargetSum(e.target.value)}
            placeholder="Enter target sum"
            required
          />
        </div>

        <div className="form-group">
          <label>Numbers:</label>
          {numsArr.map((num, index) => (
            <div key={index} className="number-input-group">
              <input
                type="number"
                value={num}
                onChange={(e) => updateNumber(index, e.target.value)}
                placeholder={`Number ${index + 1}`}
                required
              />
              {numsArr.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeNumberField(index)}
                  className="remove-btn"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          
          <button
            type="button"
            onClick={addNumberField}
            className="add-btn"
          >
            Add Number
          </button>
        </div>

        <button type="submit" disabled={isLoading} className="submit-btn">
          {isLoading ? 'Solving...' : 'Find Two Sum'}
        </button>
      </form>

      {result && (
        <div className="result">
          <h2>Result:</h2>
          {result.error ? (
            <div className="error-message">
              <p><strong>Error:</strong> {result.error}</p>
            </div>
          ) : result.success ? (
            <div className="success-message">
              <p><strong>Pair Found!</strong></p>
              <p>{result.message}</p>
              <div className="solution-details">
                <p><strong>Values:</strong> {result.values[0]} and {result.values[1]}</p>
                <p><strong>Indices:</strong> {result.indices[0]} and {result.indices[1]}</p>
                <p><strong>Sum:</strong> {result.values[0]} + {result.values[1]} = {result.target}</p>
              </div>
            </div>
          ) : (
            <div className="no-solution-message">
              <p><strong>No Solution Found</strong></p>
              <p>{result.message}</p>
              <p>No two numbers in the array sum to {result.target}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App

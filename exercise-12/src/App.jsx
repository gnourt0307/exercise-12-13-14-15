import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')
  const [isTextVisible, setIsTextVisible] = useState(false)

  return (
    <main className="app">
      <h1>React State Exercises</h1>

      <section className="exercise-panel" aria-labelledby="counter-title">
        <div>
          <h2 id="counter-title">Simple Counter</h2>
          <p className="result-text">Current number: {count}</p>
        </div>
        <button type="button" onClick={() => setCount((count) => count + 1)}>
          Increment
        </button>
      </section>

      <section className="exercise-panel" aria-labelledby="input-title">
        <div>
          <h2 id="input-title">Controlled Input Field</h2>
          <p className="result-text">Typed text: {message || 'Nothing yet'}</p>
        </div>
        <label className="field">
          <span>Enter text</span>
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type something..."
          />
        </label>
      </section>

      <section className="exercise-panel" aria-labelledby="toggle-title">
        <div>
          <h2 id="toggle-title">Toggle Visibility</h2>
          {isTextVisible && (
            <p className="result-text">This text is now visible.</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsTextVisible((isVisible) => !isVisible)}
        >
          {isTextVisible ? 'Hide' : 'Show'}
        </button>
      </section>
    </main>
  )
}

export default App

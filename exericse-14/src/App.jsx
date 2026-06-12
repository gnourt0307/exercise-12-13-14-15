import { useReducer } from 'react'
import './App.css'

function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1
    case 'DECREMENT':
      return state - 1
    case 'RESET':
      return 0
    default:
      return state
  }
}

function Counter() {
  const [count, dispatch] = useReducer(counterReducer, 0)

  return (
    <section className="counter-panel" aria-labelledby="counter-title">
      <h2 id="counter-title">Counter</h2>
      <p className="count-value">{count}</p>

      <div className="counter-actions">
        <button
          type="button"
          aria-label="Increment count"
          onClick={() => dispatch({ type: 'INCREMENT' })}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Decrement count"
          onClick={() => dispatch({ type: 'DECREMENT' })}
        >
          -
        </button>
        <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
          Reset
        </button>
      </div>
    </section>
  )
}

function App() {
  return (
    <main className="app">
      <h1>useReducer Exercise</h1>
      <Counter />
    </main>
  )
}

export default App

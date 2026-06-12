import { useEffect, useState } from 'react'
import './App.css'

function UserPosts({ userId }) {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPosts() {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Could not load posts.')
        }

        const data = await response.json()
        setPosts(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
          setPosts([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchPosts()

    return () => {
      controller.abort()
    }
  }, [userId])

  return (
    <section className="exercise-panel" aria-labelledby="posts-title">
      <div className="panel-header">
        <div>
          <h2 id="posts-title">User Posts</h2>
          <p>Showing posts for user ID {userId}</p>
        </div>
      </div>

      {isLoading && <p className="status-text">Loading posts...</p>}
      {error && <p className="status-text error">{error}</p>}
      {!isLoading && !error && (
        <ul className="posts-list">
          {posts.map((post) => (
            <li key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function CountdownTimer({ initialValue }) {
  const [timeRemaining, setTimeRemaining] = useState(initialValue)

  useEffect(() => {
    if (initialValue <= 0) {
      return undefined
    }

    const timerId = setInterval(() => {
      setTimeRemaining((currentTime) => {
        if (currentTime <= 1) {
          clearInterval(timerId)
          return 0
        }

        return currentTime - 1
      })
    }, 1000)

    return () => {
      clearInterval(timerId)
    }
  }, [initialValue])

  return (
    <section className="exercise-panel timer-panel" aria-labelledby="timer-title">
      <div>
        <h2 id="timer-title">Countdown Timer</h2>
        <p className="timer-text">Time Remaining: {timeRemaining}</p>
      </div>
    </section>
  )
}

function App() {
  const [userId, setUserId] = useState(1)
  const [timerStart, setTimerStart] = useState(10)

  return (
    <main className="app">
      <h1>useEffect Exercises</h1>

      <div className="controls">
        <label className="field">
          <span>User ID</span>
          <select
            value={userId}
            onChange={(event) => setUserId(Number(event.target.value))}
          >
            {[1, 2, 3, 4, 5].map((id) => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Timer Start</span>
          <input
            type="number"
            min="0"
            value={timerStart}
            onChange={(event) => setTimerStart(Number(event.target.value))}
          />
        </label>
      </div>

      <UserPosts userId={userId} />
      <CountdownTimer key={timerStart} initialValue={timerStart} />
    </main>
  )
}

export default App

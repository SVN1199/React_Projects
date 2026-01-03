import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [seconds, setSeconds] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [hours, setHours] = useState(0)
  const [isExecute, setIsExecute] = useState(false)

  let intervalRef = useRef(null)

  const handlePlay = () => {
    setIsExecute(true)
  }

  const handlePause = () => {
    setIsExecute(false)
    clearInterval(intervalRef.current)

  }

  const handleStop = () => {
    setIsExecute(false)
    clearInterval(intervalRef.current)
    setSeconds(0)
    setMinutes(0)
    setHours(0)
  }

  useEffect(() => {

    if (isExecute) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    }

    return () => clearInterval(intervalRef.current)

  }, [isExecute])

  useEffect(() => {

    if (seconds == 60) {
      setSeconds(0)
      setMinutes(prev => prev + 1)
    }

    if (minutes == 60) {
      setMinutes(0)
      setHours(prev => prev + 1)
    }

  }, [seconds, minutes])

  return (
    <div>

      <div className="stop-watch-container">

        <div className="box">

          <div className="box-time">
            <div>{hours > 0 ? (hours < 10 ? `0${hours}` : hours) : "00"}</div>
            <span>:</span>
            <div>{minutes > 0 ? (minutes < 10 ? `0${minutes}` : minutes) : "00"}</div>
            <span>:</span>
            <div>{seconds > 0 ? (seconds < 10 ? `0${seconds}` : seconds) : "00"}</div>

          </div>

          <div className="box-btn">
            <button onClick={handlePlay} >Play</button>
            <button onClick={handlePause}>Pause</button>
            <button onClick={handleStop}>Stop</button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default App

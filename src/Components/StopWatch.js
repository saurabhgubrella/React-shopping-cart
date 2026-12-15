import React from 'react'

const StopWatch = () => {
    const [time, setTime] = React.useState(0);
    const [isRunning, setIsRunning] = React.useState(false);
    React.useEffect(() => {
        if (!isRunning) return;
        const interval = setInterval(() => {
            setTime(prevTime => prevTime + 1);
        }, 1000);
        return () => clearInterval(interval);
},[isRunning]);

const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  }
  const handlePause = () => {
    setIsRunning(false);
  }

  const handleStart = () => {
    setIsRunning(true);
  } 

  const formatTime = (time) => {
    const getSeconds  = time % 60;
    const getMinutes = Math.floor(time / 60) % 60;
    const getHours = Math.floor(time / 3600);
    return `${getHours.toString().padStart(2, '0')}:${getMinutes.toString().padStart(2, '0')}:${getSeconds.toString().padStart(2, '0')}`;
  }
  return (
    <div> 
      {formatTime(time)}
      <button onClick={handleStart}>
        Start
      </button>
      <button onClick={handlePause}>    
        Pause
      </button>
      <button onClick={handleStop}>
        Stop
      </button>
    </div>
  )
}

export default StopWatch;
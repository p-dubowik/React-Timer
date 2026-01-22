import { useEffect, useState } from "react";
import RenderTime from "./components/RenderTime/RenderTime";
import Button from "./components/Button/Button";





function App() {

  const [time, setTime] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  useEffect(() => {
    return() => {
      if(intervalId) clearInterval(intervalId);
    };
  }, []);



  const handleStart = () => {

    if(intervalId != null) return;
    
    const id = setInterval(() => {
      setTime(prevValue => prevValue + 1)
    }, 1);

    setIntervalId(id);
  };

  const handleStop = () => {
    clearInterval(intervalId);
    setIntervalId(null);
  }

  const handleReset = () => {
    clearInterval(intervalId);
    setIntervalId(null);
    setTime(0);
  }


  return (
    <div className="App">
      <RenderTime time={time} />

      <Button onClick={handleStart}>Start</Button>
      <Button onClick={handleStop}>Stop</Button>
      <Button onClick={handleReset}>Reset</Button>
    </div>
  );
}

export default App;

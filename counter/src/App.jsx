import { useState } from "react";
import "./index.css";

let time = null;

function App() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(0);
  const alarm = new Audio(
    "https://www.soundjay.com/buttons/sounds/beep-07.mp3"
  );

  let hr = 0, mn = 0, ss = count;
  if (ss >= 60) {
    mn = Math.floor(ss / 60);
    ss = ss % 60;
  }

  if (mn >= 60) {
    hr = Math.floor(mn / 60);
    mn = mn % 60;
  }
  function start() {
    if (time !== null) return;
    time = setInterval(() => {
      setCount(prev => {
        if (target > 0 && prev + 1 === target) {
          clearInterval(time);
          time = null;
          alarm.play();
          return prev + 1;
        }
        return prev + 1;
      });
    }, 1000);
  }
  function stop() {
    clearInterval(time);
    time = null;
  }
  function zero() {
    clearInterval(time);
    time = null;
    setCount(0);
  }
  return (
    <>
      <div className="container">
        <div className="timer">
          <h2>
            {hr < 10 ? "0" + hr : hr} :
            {mn < 10 ? "0" + mn : mn} :
            {ss < 10 ? "0" + ss : ss}
          </h2>
        </div>

        <input
          className="timeinput"
          type="number"
          placeholder="Set Time (seconds)"
          onChange={(e) => setTarget(Number(e.target.value))}
        />

        <div className="buttons">
          <button className="btn1" onClick={start}>START</button>
          <button className="btn2" onClick={stop}>STOP</button>
          <button className="btn3" onClick={zero}>RESET</button>
        </div>

        <h3>Alarm Will Sound At Seconds</h3>
      </div>
    </>
  );
}

export default App;

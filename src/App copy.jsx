import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/src/assets/ganitham.jpeg'
import GanithamFullLogo from "/src/assets/GanithamFullLogo.png";

import './App.css';
import {capitalize,shortDept, slugify, toINR} from "./utils/format";
import  Button from "./components/Button.jsx";
import Card from "./components/Card.jsx";
import Counter from './components/Counter.jsx';
import Clock from "./components/Clock";

function App() {
  const sampleName = "muralee pai";
  const dept = "clair";
  const amount = 1250000;
  const handleGreet = () => alert("Hello from Ganitham!");
  const handleLearn = () => alert("Let's learn React deeply!");
  return (
    <div>
       <img src={GanithamFullLogo} alt="Ganitham Logo" style={{ width: 120, marginBottom: 5 }} />
      <div style={{ padding: 10, fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>React Learning Sandbox </h1>
      <p>Welcome to Ganitham React Learning Project.</p>

      <hr style={{ margin: "4px 0" }} />

      <h2 style={{ marginBottom: 8 }}>Utilities Demo</h2>
      <div style={{ display: "inline-block", textAlign: "left" }}>
        <p><strong>capitalize:</strong> {capitalize(sampleName)}</p>
        <p><strong>shortDept:</strong> {shortDept(dept)}</p>
        <p><strong>slugify:</strong> {slugify(sampleName)}</p>
        
      </div>
      <h1>Reusable Components Demo</h1>
      <p>Building composable UIs with React.</p>

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        <Card title="Greetings">
          <p>Click to see reusable button behavior:</p>
          <Button label="Greet" onClick={handleGreet} />
        </Card>

        <Card title="Learning React">
          <p>Try a secondary button variant:</p>
          <Button label="Learn" onClick={handleLearn} type="secondary" />
        </Card>
      </div>
      </div>

       <div style={{ padding: 10, fontFamily: "sans-serif", textAlign: "center" }}>
     
      <h1>State & Interactivity</h1>

      <p>Basic counter (stateful component):</p>
      <Counter initial={10} step={1} />
      </div>

      <div>
        <h1>React useEffect Demo</h1>

      <Clock />
    
      </div>

    </div>
  )
}

export default App

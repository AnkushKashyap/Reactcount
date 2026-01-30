import { useState } from 'react'
import "./App.css"

function App(){
const [state , setState] = useState(0)

function add(){
  setState(state + 1)
}

function sub(){
  if(state == 0){
    state = 0
  }
  else{
  setState(state - 1)
  }
}

function zero(){
  setState(0)
}

return(<>
<div id = "f">
<img id="img" src="src/React-icon.png"></img>
<div id="t">
  <h1 id="n">Counter App</h1>
  <h1 id="t">{state}</h1>
  <div id="d">
  <button id="p" onClick={add}>+</button>
  <button id="s" onClick={sub}>-</button>
  <button id="z" onClick={zero}>0</button>
  </div>
  </div>
  </div>
</>)
}

export default App
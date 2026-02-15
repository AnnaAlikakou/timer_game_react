import { useState } from 'react'
import './App.css'
import Player from './components/Player'
import TimerChallenge from './components/TimerChallenge'

function App() {


  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge title="Easy" time={1} />
        <TimerChallenge title="Medium" time={5} />
        <TimerChallenge title="Hard" time={10} />
        <TimerChallenge title="Very Hard" time={15} />
      </div>
    </>
  )
}

export default App

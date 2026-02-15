import { useState, useRef } from "react"; 

export default function Player() {
    const playerNameNew = useRef();

    const [playerName, setPlayerName] = useState(null);

    function handleClick() {
        setPlayerName(playerNameNew.current.value);
        playerNameNew.current.value = '';
    }
  return (
    <section id="player">
      <h2>Welcome {playerName ?? 'unknown entity'}</h2>
      <p>
        <input ref={playerNameNew} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}

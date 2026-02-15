import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, time }) {
    const timer = useRef();
    const dialog = useRef();

    const [remainTime, setRemainTime] = useState(time * 1000);

    const timerIsActive = remainTime > 0 && remainTime < time * 1000;

    if (remainTime <= 0) {
        clearInterval(timer.current);       
        dialog.current.open();
    }

    function handleReset() {
        setRemainTime(time * 1000);
    }
    
    function handleStart() {
        timer.current = setInterval(() => {
            setRemainTime(prevRemainTime => prevRemainTime - 10);
        }, 10);
    }
    
    function handleStop() {
        dialog.current.open();
        clearInterval(timer.current);
    }
    
    return (
        <>
        <ResultModal 
            ref={dialog} 
            targetTime={time} 
            remainTime={remainTime}
            onReset={handleReset} />
        <section className="challenge">
            <h2>{title}</h2>
            {timerIsActive && <p>You lost</p>}
            <p className="timer">
                {time} second{time > 1 ? 's' : ''}
            </p>
            <p>
                <button onClick={timerIsActive ? handleStop : handleStart}>
                    {timerIsActive ? 'Stop' : 'Start'} time
                </button>
            </p>
            <p className={timerIsActive ? 'active' : ''}>
                {timerIsActive ? 'Time is running...' : 'Timer Inactive'}   
            </p>
        </section>
        </>
    );
}
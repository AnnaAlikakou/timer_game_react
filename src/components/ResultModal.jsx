import { useImperativeHandle, useRef } from "react";

export default function ResultModal({ref, targetTime, remainTime, onReset}) {

    const dialog = useRef();

    const userLost = remainTime <= 0;
    const formattedTimeRemain = (remainTime / 1000).toFixed(2);
    const score = Math.round((1 - remainTime / (targetTime * 1000)) * 100);

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        };
    });

    return (
       <dialog ref={dialog} className="resultModal">
        {userLost && <h2>You Lost</h2>}
        {!userLost && <h2>Your Score: {score}</h2>}
        <p>The target time was: <strong>{targetTime} seconds</strong></p>
        <p>You stopped the timer with <strong>{formattedTimeRemain} seconds left</strong></p>
        <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
        </form>
       </dialog>
    );
}
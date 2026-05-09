export default function GameOver({ winnerName, onRematch }) {
    return (
        <div id="game-over">
            <h2>Game-Over!</h2>
            {winnerName && <p>{winnerName} won!</p>}
            {!winnerName && <p>it's a draw</p>}
            <p>
                <button onClick={onRematch}>Rematch!</button>
            </p>
        </div>
    )
}
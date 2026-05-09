
export default function GameBoard({ board, onSelectSquare, winningCells }) {

    function isWinningCells(row, col) {
        return winningCells?.some(
            ([r, c]) => r === row && c === col
        );
    }

    return (
        <ol id="game-board">
            {board.map((row, rowIndx) => (
                <li key={rowIndx}>
                    <ol>
                        {row.map((playerSymbol, colIndx) => (
                            <li key={colIndx}>
                                <button onClick={() => onSelectSquare(rowIndx, colIndx)} className={isWinningCells(rowIndx, colIndx) ? "winning" : ""}>{playerSymbol}</button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}
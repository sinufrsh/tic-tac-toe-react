import Player from "./Components/Player"
import GameBoard from "./Components/GameBoard"
import Log from "./Components/Log";
import { WINNING_COMBINATIONS } from "./WinningCombination"
import { useState } from "react"
import GameOver from "./Components/GameOver";


function checkWinner(board) {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;

    const first = board[a[0]][a[1]];

    if (
      first &&
      first === board[b[0]][b[1]] &&
      first === board[c[0]][c[1]]
    ) {
      return {
        winner: first,
        combination: [a, b, c]
      };
    }
  }

  return null;
}



function App() {



  const [gameBoard, setGameBoard] = useState([
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ]);

  const [activePlayer, setActivePlayer] = useState("X");
  const [gameLog, setGameLog] = useState([]);
  const [player, setPlayer] = useState({
    X: "sinu",
    O: "sonu"
  })



  const result = checkWinner(gameBoard);

  const winner = result?.winner;
  const winningCells = result?.combination;
  const winnerName = winner ? player[winner] : null;


  const draw = gameLog.length === 9 && !winner

  function handleSelectSquare(rowIndx, colIndx) {

    if (winner) return;
    setGameBoard((prevBoard) => {
      const updateBoard = prevBoard.map((row) => [...row]);

      if (updateBoard[rowIndx][colIndx] !== "") return prevBoard;

      updateBoard[rowIndx][colIndx] = activePlayer;

      setGameLog((prevLog) => [...prevLog, { player: activePlayer, row: rowIndx, col: colIndx },])

      setActivePlayer((prev) => (prev === "X" ? "O" : "X"));
      return updateBoard;
    });


  }

  function handleUndo() {
    setGameLog((prevLog) => {
      if (prevLog.length === 0) return prevLog;

      const updatedLog = prevLog.slice(0, -1);

      const updatedBoard = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
      ];

      for (const move of updatedLog) {
        updatedBoard[move.row][move.col] = move.player;
      }

      setGameBoard(updatedBoard);
      setActivePlayer(updatedLog.length % 2 === 0 ? "X" : "O");

      return updatedLog;
    })
  }

  function handleRematch() {
    setGameBoard([
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ]);

    setGameLog([]);
    setActivePlayer("X");
  }

  return (

    <main>

      <div id="game-container">

        <ol id="players" className="highlight-player">
          <Player name={player.X} symbole="X" isActive={activePlayer === 'X'} onChangeName={(newName) => {
            setPlayer(prev => ({ ...prev, X: newName }))
          }} />
          <Player name={player.O} symbole="O" isActive={activePlayer === 'O'} onChangeName={(newName) => {
            setPlayer(prev => ({ ...prev, O: newName }))
          }} />
        </ol>

        {(winner || draw) && <GameOver winnerName={winnerName} onRematch={handleRematch} />}
        <GameBoard board={gameBoard} onSelectSquare={handleSelectSquare} winningCells={winningCells} />
        {winner && <p>Winner: {winnerName}</p>}
        <button onClick={handleUndo} disabled={gameLog.length === 0}>
          Undo
        </button>
      </div>
      <Log gameLog={gameLog} />
    </main>
  )
}

export default App

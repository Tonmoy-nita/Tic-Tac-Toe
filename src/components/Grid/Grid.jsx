import { useState } from "react";
import isWinner from "../../helpers/checkWinner";
import Card from "../Card/Card";
import "./Grid.css";

function Grid({ numberOfCards }) {
  const [board, setBoard] = useState(Array(numberOfCards).fill(""));
  const [turn, setTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  function play(index) {
    if (turn == true) {
      board[index] = "O";
    } else {
      board[index] = "X";
    }
    const win = isWinner(board, turn ? "O" : "X");
    if (win) {
      setWinner(win);
    }
    setBoard([...board]);
    setTurn(!turn);
  }

  function reset() {
    setTurn(true);
    setWinner(null);
    setBoard(Array(numberOfCards).fill(""));
  }

  const isDraw = !winner && board.every((cell) => cell !== "");

  return (
    <div className="grid-wrapper">
      {winner && (
        <>
          <h1 className="turn-highlight">Winner is {winner}</h1>
          <button className="reset" onClick={reset}>
            Reset Game
          </button>
        </>
      )}
      {isDraw && (
        <>
          <h1 className="turn-highlight">Game Draw!</h1>
          <button className="reset" onClick={reset}>
            Reset Game
          </button>
        </>
      )}
      {!winner && !isDraw && (
        <h1 className="turn-highlight">Current turn : {turn ? "O" : "X"}</h1>
      )}
      <div className="grid">
        {board.map((el, idx) => (
          <Card
            gameEnd={winner || isDraw ? true : false}
            key={idx}
            onPlay={play}
            player={el}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}

export default Grid;

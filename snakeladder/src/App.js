import React, { useState } from "react";
import "./App.css";

const MOVES = {
  // ladders (up)
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  51: 67,
  63: 81,
  71: 91,
  // snakes (down)
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

function generateBoard() {
  const cells = [];
  for (let row = 10; row >= 1; row--) {
    const start = (row - 1) * 10 + 1;
    const rowNums = Array.from({ length: 10 }, (_, i) => start + i);
    if (row % 2 === 0) rowNums.reverse();
    cells.push(...rowNums);
  }
  return cells;
}

const BOARD = generateBoard();

export default function App() {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);
  const [turn, setTurn] = useState(1);
  const [dice, setDice] = useState(null);
  const [message, setMessage] = useState("");
  const [winner, setWinner] = useState(null);

  const resetGame = () => {
    setP1(0);
    setP2(0);
    setTurn(1);
    setDice(null);
    setMessage("");
    setWinner(null);
  };

  const rollDice = () => {
    if (winner) return;
    const d = Math.floor(Math.random() * 6) + 1;
    setDice(d);

    if (turn === 1) movePlayer(1, d);
    else movePlayer(2, d);
  };

  const movePlayer = (player, d) => {
    const pos = player === 1 ? p1 : p2;
    const target = pos + d;

    if (target > 100) {
      setMessage("Need exact 100 to win. Move not allowed.");
      setTurn(player === 1 ? 2 : 1);
      return;
    }

    let newPos = target;

    if (MOVES[newPos]) {
      newPos = MOVES[newPos];
    }

    if (player === 1) setP1(newPos);
    else setP2(newPos);

    setMessage("");

    if (newPos === 100) {
      setWinner(player);
      setMessage(`Player ${player} wins!`);
      return;
    }

    setTurn(player === 1 ? 2 : 1);
  };

  const renderToken = (num) => {
    const tokens = [];
    if (p1 === num) tokens.push(<span key="p1" className="token p1"></span>);
    if (p2 === num) tokens.push(<span key="p2" className="token p2"></span>);
    return tokens;
  };

  return (
    <div className="sl-root">
      <div className="sl-card">
        <h2 className="sl-title">Snake &amp; Ladders</h2>

        <div className="top-row">
          <div className="turn-indicator">
            Turn: <span className={`turn-dot ${turn === 1 ? "p1" : "p2"}`}></span> P{turn}
          </div>

          <div className="win-indicator">
            {winner ? (
              <>
                🏆 Player {winner} wins!{" "}
                <span className="lose">Player {winner === 1 ? 2 : 1} loses</span>
              </>
            ) : null}
          </div>

          <div className="player-legend">
            <span className="legend p1"></span> P1 &nbsp;
            <span className="legend p2"></span> P2
          </div>
        </div>

        <div className="board">
          {BOARD.map((num, idx) => {
            const isSnake =
              Object.keys(MOVES).map(Number).includes(num) &&
              MOVES[num] < num;

            const isLadder =
              Object.keys(MOVES).map(Number).includes(num) &&
              MOVES[num] > num;

            return (
              <div key={idx} className="cell">
                <div className="cell-num">{num}</div>

                <div className="cell-tags">
                  {isLadder && <span className="lad">↑{MOVES[num]}</span>}
                  {isSnake && <span className="snk">↓{MOVES[num]}</span>}
                </div>

                <div className="cell-token">{renderToken(num)}</div>
              </div>
            );
          })}
        </div>

        <div className="controls">
          <div className="dice">🎲 {dice !== null ? `(${dice})` : ""}</div>
          <button className="roll-btn" onClick={rollDice} disabled={!!winner}>
            Roll Dice
          </button>
          <button className="reset-btn" onClick={resetGame}>Reset</button>
        </div>

        <div className="rule">
          Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
        </div>
      </div>
    </div>
  );
}

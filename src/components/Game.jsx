import { useState } from "react";
import Board from "./Board";
import { moveUp, moveDown } from "../services/gameMovements.js";

const startSquares = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  "X",
  "X",
  "X",
  "X",
];

const keysCode = ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"];

export default function Game() {
  const [squares, setSquares] = useState([...startSquares]);

  const arrowPressHandler = (e) => {
    if (keysCode.includes(e.code)) {
      if (e.code === "ArrowUp") {
        console.log("Hello from move up");
        setSquares(moveUp([...squares]));
      } else if (e.code === "ArrowDown") {
        console.log("Hello from move up");
        setSquares(moveDown([...squares]));
      }
    }
  };
  return (
    <div className="mx-auto mt-[50px] max-w-[900px]">
      <Board squares={squares} onPress={arrowPressHandler} />
    </div>
  );
}

import { useState } from "react";
import Board from "./Board";

const startSquares = [
  "X",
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
  null,
  null,
  null,
];

const keysCode = ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"];

export default function Game() {
  const [squares, setSquares] = useState([...startSquares]);

  const arrowPressHandler = (e) => {
    if (keysCode.includes(e.code)) {
      setSquares([
        null,
        "X",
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
        null,
        null,
      ]);
    }
  };
  return (
    <div className="mx-auto mt-[50px] max-w-[900px]">
      <Board squares={squares} onPress={arrowPressHandler} />
    </div>
  );
}

export default function Board({ squares, onPress }) {
  return (
    <div
      tabIndex={0}
      onKeyDown={onPress}
      className=" w-[800px] h-[800px] p-[8px] bg-blue-400  grid grid-cols-4 grid-rows-4 gap-2 place-content-center"
    >
      {squares.map((val, index) => (
        <div
          key={index}
          className="bg-blue-600 flex justify-center items-center text-7xl"
        >
          {val}
        </div>
      ))}
    </div>
  );
}

import PieceSymbols from "./components/PieceSymbols";
import BlackPieces from "./components/BlackPieces";
import BlackPawns from "./components/BlackPawns";
import EmptyRows from "./components/EmptyRows";
import WhitePawns from "./components/WhitePawns";
import WhitePieces from "./components/WhitePieces";
import Heading from "./components/Heading";

export default function App() {
  return (
    <>
      <PieceSymbols />
      <Heading />
      <div className="board">
        <BlackPieces />
        <BlackPawns />
        <EmptyRows />
        <WhitePawns />
        <WhitePieces />
      </div>
    </>
  );
}
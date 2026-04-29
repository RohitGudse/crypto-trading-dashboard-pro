import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";
import PortfolioItem from "./PortfolioItem";

export default function Portfolio() {
  const { portfolio } = useContext(CryptoContext);

  return (
    <div>
      {portfolio.map((coin, i) =>
        <PortfolioItem key={i} coin={coin} />
      )}
    </div>
  );
}
import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";

export default function CryptoCard({ coin }) {
  const { buyCoin } = useContext(CryptoContext);

  return (
    <div>
      <h3>{coin.name}</h3>
      <p>${coin.current_price}</p>
      <button onClick={() => buyCoin(coin)}>Buy</button>
    </div>
  );
}
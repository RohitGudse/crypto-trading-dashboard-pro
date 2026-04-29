import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";
import CryptoCard from "./CryptoCard";

export default function CryptoList() {
  const { coins } = useContext(CryptoContext);

  return (
    <div>
      {coins.map(c => <CryptoCard key={c.id} coin={c} />)}
    </div>
  );
}
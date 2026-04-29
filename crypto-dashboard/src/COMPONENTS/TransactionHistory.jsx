import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";

export default function TransactionHistory() {
  const { transactions } = useContext(CryptoContext);

  return (
    <div>
      {transactions.map((t, i) => (
        <p key={i}>{t.type} - {t.coin.name}</p>
      ))}
    </div>
  );
}
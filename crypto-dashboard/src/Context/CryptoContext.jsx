import { createContext, useState, useEffect } from "react";
import { getCoins } from "../services/api";

export const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getCoins().then(res => setCoins(res.data));
  }, []);

  const buyCoin = (coin) => {
    setPortfolio([...portfolio, coin]);
    setTransactions([...transactions, { type: "BUY", coin }]);
  };

  const sellCoin = (coin) => {
    setPortfolio(portfolio.filter(c => c.id !== coin.id));
    setTransactions([...transactions, { type: "SELL", coin }]);
  };

  return (
    <CryptoContext.Provider value={{
      coins,
      portfolio,
      transactions,
      buyCoin,
      sellCoin
    }}>
      {children}
    </CryptoContext.Provider>
  );
};
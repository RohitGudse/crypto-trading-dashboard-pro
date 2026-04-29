export default function BuySellPanel({ onBuy, onSell }) {
  return (
    <div>
      <button onClick={onBuy}>Buy</button>
      <button onClick={onSell}>Sell</button>
    </div>
  );
}
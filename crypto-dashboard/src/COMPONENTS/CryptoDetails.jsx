export default function CryptoDetails({ coin }) {
  return (
    <div>
      <h2>{coin?.name}</h2>
      <p>{coin?.symbol}</p>
    </div>
  );
}
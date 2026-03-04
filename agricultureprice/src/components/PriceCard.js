export default function PriceCard({ data }) {
  return (
    <div className="card">
      <h3>{data.crop}</h3>
      <p>📍 Market: {data.market}</p>
      <p>💰 Price: {data.price} ETB / Quintal</p>
    </div>
  );
}
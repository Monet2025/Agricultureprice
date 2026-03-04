import { useState } from "react";
import marketData from "../data";
import PriceCard from "./PriceCard";
import SearchBar from './SearchBar';

export default function Dashboard() {
  const [search, setSearch] = useState("");

  const filteredData = marketData.filter((item) =>
    item.crop.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <SearchBar setSearch={setSearch} />
      <div className="grid">
        {filteredData.map((item) => (
          <PriceCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}
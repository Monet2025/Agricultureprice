export default function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search crop..."
      className="search"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
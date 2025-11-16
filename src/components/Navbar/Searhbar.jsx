import { Children, useState } from "react";
import NumResult from "./NumResult.jsx";

export default function Searchbar( { children } ) {
  const [query, setQuery] = useState('');

  return (
    <div className="search-container">
      <input className="search" type="text" placeholder="Search anime..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {children}
  </div>
  );
}
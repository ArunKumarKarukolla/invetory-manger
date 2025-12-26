import { useState, useEffect } from "react";
import itemsData from "./data/items";
import ItemTable from "./components/ItemTable";
import ItemCard from "./components/ItemCard";
import ItemForm from "./components/ItemForm";
import Pagination from "./components/pagination";

function App() {
  const [items, setItems] = useState(itemsData);
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 4;

  // 🔁 Debounce (500ms)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredItems = items.filter(i =>
    i.name.toLowerCase().includes(debounced.toLowerCase())
  );

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div style={{ padding: 20 }}>
      <h2>Inventory Manager</h2>

      <input
        placeholder="Search item..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setView("table")}>Table View</button>
      <button onClick={() => setView("card")}>Card View</button>

      <ItemForm items={items} setItems={setItems} />

      {view === "table"
        ? <ItemTable items={paginatedItems} />
        : <ItemCard items={paginatedItems} />
      }

      <Pagination
        total={filteredItems.length}
        perPage={ITEMS_PER_PAGE}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export default App;


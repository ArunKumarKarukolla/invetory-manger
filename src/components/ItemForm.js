import { useState } from "react";

function ItemForm({ items, setItems }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: ""
  });
  const [error, setError] = useState("");

  const submit = () => {
    if (!form.name || !form.price || !form.category) {
      setError("Name, Price, Category are required");
      return;
    }

    setItems([...items, { ...form, id: Date.now() }]);
    setForm({ name: "", price: "", category: "", stock: "" });
    setError("");
  };

  return (
    <div>
      <h3>Add Item</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input type="number" placeholder="Price"
        value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} />
      <input placeholder="Category"
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })} />
      <input type="number" placeholder="Stock"
        value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })} />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default ItemForm;

function ItemCard({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
      {items.map(i => (
        <div key={i.id} style={{ border: "1px solid #ccc", padding: 10 }}>
          <h4>{i.name}</h4>
          <p>₹{i.price}</p>
          <p>{i.category}</p>
        </div>
      ))}
    </div>
  );
}

export default ItemCard;

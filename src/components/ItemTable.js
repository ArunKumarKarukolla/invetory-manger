function ItemTable({ items }) {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
        </tr>
      </thead>
      <tbody>
        {items.map(i => (
          <tr key={i.id}>
            <td>{i.name}</td>
            <td>₹{i.price}</td>
            <td>{i.category}</td>
            <td>{i.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemTable;
 
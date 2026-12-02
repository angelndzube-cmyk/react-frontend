export default function Products() {
  const listProducts = [
    { id: 1, name: 'Product 1' },
    { id: 2, name: 'Product 2' },
    { id: 3, name: 'Product 3' },
  ];

  return (
    <div>
      {listProducts.length > 0 ? (
        <ul>
          {listProducts.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      ) : (
        <p>No Products to display</p>
      )}

      {listProducts.length > 0 && <p>We have products!</p>}
    </div>
  );
}
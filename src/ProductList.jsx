function ProductList({ products }) {

  if (products.length === 0) {
    return <h3>No products found</h3>;
  }

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          {product.name} - {product.category} - {product.price} rs.
        </div>
      ))}
    </div>
  );
}

export default ProductList;
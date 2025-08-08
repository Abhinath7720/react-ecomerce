import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

function ProductDetails() {
  const { productId } = useParams();
  const [queryParams] = useSearchParams();
  const priceFromQuery = queryParams.get('price');
  const brand = queryParams.get('brand');
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error('Error fetching product:', error));
  }, [productId]);

  if (!product) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Loading product details...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Product Details</h2>
      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.image} />
        <div style={styles.info}>
          <h3 style={styles.title}>{product.title}</h3>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.price}><strong>API Price:</strong> ${product.price}</p>
          {priceFromQuery && (
            <p style={styles.query}><strong>Query Price:</strong> ${priceFromQuery}</p>
          )}
          {brand && (
            <p style={styles.query}><strong>Brand:</strong> {brand}</p>
          )}
        </div>
      </div>
    </div>
  );
}


const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
  },
  heading: {
    fontSize: '28px',
    marginBottom: '25px',
    color: '#333',
  },
  card: {
    display: 'flex',
    flexDirection: 'row',
    gap: '30px',
    padding: '25px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  image: {
    width: '250px',
    height: 'auto',
    objectFit: 'contain',
    borderRadius: '10px',
    backgroundColor: '#f1f1f1',
    padding: '10px',
  },
  info: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  title: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#222',
  },
  description: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6',
  },
  price: {
    fontSize: '18px',
    color: '#007bff',
    fontWeight: '500',
  },
  query: {
    fontSize: '16px',
    color: '#666',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
  },
  loadingText: {
    fontSize: '18px',
    color: '#888',
  },
};

export default ProductDetails;

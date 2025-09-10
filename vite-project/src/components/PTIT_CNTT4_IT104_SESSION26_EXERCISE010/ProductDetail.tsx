import React from 'react';
import { useParams } from 'react-router-dom';

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const productList: Product[] = JSON.parse(localStorage.getItem('products') || '[]');
    const product = productList.find((p) => p.id === Number(id));

    if (!product) return <h3>Không tìm thấy sản phẩm!</h3>;

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Chi tiết sản phẩm</h2>
      <img src={product.image} alt={product.name} style={{ width: 300, height: 300, objectFit: 'cover' }} />
      <p><b>Id:</b> {product.id}</p>
      <p><b>ProductName:</b> {product.name}</p>
      <p><b>Price:</b> {product.price.toLocaleString()} VND</p>
    </div>
  );
}

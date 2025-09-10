import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const products = [
    {
        id: 1,
        name: 'Điện thoại iPhone 15 Pro',
        price: 30000000,
        image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-plus-256gb_2.png',
    },
    {
        id: 2,
        name: 'Điện thoại OPPO Reno11 5G',
        price: 10600000,
        image: 'https://sonpixel.vn/wp-content/uploads/2024/03/oppo-reno-11-pro-xanh.webp',
    },
    {
        id: 3,
        name: 'Điện thoại vivo Y17s',
        price: 3300000,
        image: 'https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1694593967188/bc602fd1d28fb526dfd354fa0eab59bf.png',
    },
    {
        id: 4,
        name: 'Điện thoại Nokia 8210 4G',
        price: 3300000,
        image: 'https://cdn.nguyenkimmall.com/images/companies/_1/Content/dien-thoai/nokia/dien-thoai-nokia-8210-4g-3.jpg',
    },
];

export default function ListProduct() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, []);

    const handleSearch = () => {
        if (searchValue.trim()) {
        setSearchParams({ name: searchValue.trim() });
        } else {
        setSearchParams({});
        }
    };

    const keyword = searchParams.get('name')?.toLowerCase() || '';

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(keyword)
    );

    const handleViewDetail = (id: number) => {
        navigate(`/product/${id}`);
    };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>List product</h2>

      {/* tìm kiếm */}
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <input type="text" placeholder="Tìm kiếm theo tên" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} style={{ padding: 5, width: 250 }} />
        <button onClick={handleSearch} style={{ padding: '6px 12px', marginLeft: 10, backgroundColor: '#007bff', color: '#fff', border: 'none', }}>Tìm kiếm</button>
      </div>

      {/* Danh sách sp */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} style={{ width: 200, border: '1px solid #ccc', padding: 10, textAlign: 'center' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: 200, objectFit: 'cover' }}/>
              <p>{product.name}</p>
              <p>{product.price.toLocaleString()} VND</p>
              <button onClick={() => handleViewDetail(product.id)}>Xem chi tiết</button>
            </div>
          ))
        ) : (
          <p>Không tìm thấy sản phẩm phù hợp.</p>
        )}
      </div>
    </div>
  );
}
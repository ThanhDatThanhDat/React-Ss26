import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListProduct from './ListProduct';
import ProductDetail from './ProductDetail';

function Exercise10() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="list" element={<ListProduct />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Exercise10;
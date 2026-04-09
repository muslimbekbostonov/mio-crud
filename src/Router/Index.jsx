import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../Layout/Dashboard";

import Story from "../Pages/story/App";
import Banner from "../Pages/banner/App";
import Catalog from "../Pages/Catalog";
import Product from "../Pages/Product";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route path="story" element={<Story />} />
          <Route path="banner" element={<Banner />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="product" element={<Product />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProductsPage from "../pages/ProductsPage";
import GameDetailPage from "../pages/GameDatailPage";
import Layout from "../components/layout/Layout";
import HomePage from "../pages/HomePage";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/games" element={<ProductsPage />} />
          <Route path="/game/:id" element={<GameDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default AppRouter;

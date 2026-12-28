import { BrowserRouter, Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import { CatgegoryPage } from "./pages/CatgegoryPage";
import ContactPage from "./pages/ContactPage";
import WebLayout from "./components/layouts/WebLayout";
import LoginPage from "./pages/LoginPage";
import CategoryDetailsPage from "./pages/CategoryDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WebLayout />}>
          <Route path="" element={<HomePage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/category" element={<CatgegoryPage />} />
          <Route path="/category/:slug" element={<CategoryDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
        /* Auth Layout */
        <Route path="/">
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import Dashboard from "./pages/Dashboard";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Panier from "./pages/Panier";
import ProductDetailPage from "./pages/ProductDetailPage";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import Error404 from "./components/errors/Error404";
import ComingSoon from "./components/errors/ComingSoon";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/Produit",
    element: <Dashboard />,
  },
  {
    path: "/Produit/:id",
    element: <ProductDetailPage />,
  },
  {
    path: "/Inscription",
    element: <RegisterPage />,
  },
  {
    path: "/Connexion",
    element: <LoginPage />,
  },
  {
    path: "/Panier",
    element: <Panier />,
  },
  {
    path: "*",
    element: <Error404 />,
  },
  // page en chantier
  {
    path: "/contact",
    element: <ComingSoon title="Contact" />,
  },
  {
    path: "/profil",
    element: <ComingSoon title="Mon profil" />,
  },
  {
    path: "/parametres",
    element: <ComingSoon title="Paramètres" />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
        }}
      />
    </CartProvider>
  </StrictMode>,
);

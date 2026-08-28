import { HashRouter, Route, Routes } from "react-router-dom";
import { StoreProvider } from "./store";
import { AmbientBackground, Toasts } from "./components/ui";
import { Footer, Navbar, ScrollToTop } from "./components/layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import BookDetail from "./pages/BookDetail";
import { About, Contact, Faq, Legal, NotFound } from "./pages/StaticPages";
import AdminGate from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import BooksAdmin from "./pages/admin/Books";
import BookWizard from "./pages/admin/BookWizard";
import CategoriesAdmin from "./pages/admin/Categories";
import { OrdersAdmin, ClientsAdmin } from "./pages/admin/Orders";
import { PricingAdmin, PaymentsAdmin, ParamsAdmin } from "./pages/admin/SettingsAdmin";

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* ——— Espace administrateur (sans habillage public) ——— */}
          <Route path="/admin" element={<AdminGate />}>
            <Route index element={<Dashboard />} />
            <Route path="livres" element={<BooksAdmin />} />
            <Route path="livres/nouveau" element={<BookWizard />} />
            <Route path="livres/:id/modifier" element={<BookWizard />} />
            <Route path="categories" element={<CategoriesAdmin />} />
            <Route path="commandes" element={<OrdersAdmin />} />
            <Route path="clients" element={<ClientsAdmin />} />
            <Route path="prix" element={<PricingAdmin />} />
            <Route path="paiements" element={<PaymentsAdmin />} />
            <Route path="parametres" element={<ParamsAdmin />} />
          </Route>

          {/* ——— Site public ——— */}
          <Route
            path="/*"
            element={
              <>
                <AmbientBackground />
                <div className="relative z-10 flex min-h-screen flex-col">
                  <Navbar />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/catalogue" element={<Catalog />} />
                      <Route path="/livres/:slug" element={<BookDetail />} />
                      <Route path="/a-propos" element={<About />} />
                      <Route path="/faq" element={<Faq />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/conditions-generales" element={<Legal kind="conditions-generales" />} />
                      <Route path="/confidentialite" element={<Legal kind="confidentialite" />} />
                      <Route path="/mentions-legales" element={<Legal kind="mentions-legales" />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </>
            }
          />
        </Routes>
        <Toasts />
      </HashRouter>
    </StoreProvider>
  );
}

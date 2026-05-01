import Header from "../Components/common/Header";
import Footer from "../Components/common/Footer";
import { Outlet } from "react-router-dom";
import ChatFloating from "../Components/common/ChatFloating";
import CartDrawer from "../Components/common/CartDrawer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <ChatFloating/>
      <CartDrawer />

      <Footer />
    </div>
  );
}
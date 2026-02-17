import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./Routes";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
}

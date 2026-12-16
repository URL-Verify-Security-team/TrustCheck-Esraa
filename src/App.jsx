import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Safety from "./pages/Safety";

// the pages that exist in this small project
const links = [
  { to: "/safety", text: "Safety" }
];

function App() {
  return (
    <div className="app">
      <Navbar links={links} />

      <main className="main">
        <Routes>
          <Route path="/safety" element={<Safety />} />
          <Route path="*" element={<Safety />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;

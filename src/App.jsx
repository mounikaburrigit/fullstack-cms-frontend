import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PageDetails from "./pages/PageDetails";
import NotFound from "./pages/NotFound";
import Pages from "./pages/Pages";
import Footer from "./components/Footer"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      {/* Dynamic CMS Pages */}
      <Route path="/:slug" element={<PageDetails />} />
      <Route path="/pages" element={<Pages />} />

      <Route path="*" element={<NotFound />} />
      <Route path="/footer" element={<Footer/>}/>
      
    </Routes>
  );
}

export default App;
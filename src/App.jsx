import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ArtTherapy from './pages/ArtTherapy.jsx';
import Reviews from './pages/Reviews.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import ServicePage from './pages/ServicePage.jsx';
import ClipPaths from './components/ClipPaths.jsx';


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <ScrollToTop />
        <Navbar />
        <ClipPaths />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/arttherapy" element={<ArtTherapy />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/:slug" element={<ServicePage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import Homepage from '@/src/pages/Homepage';
import Portfoliopage from '@/src/pages/Portfoliopage';
import BookExpertSession from '@/src/pages/BookExpertSession';
import ScrollToTop from '@/src/components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/portfolio" element={<Portfoliopage />} />
            <Route path="/book" element={<BookExpertSession />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

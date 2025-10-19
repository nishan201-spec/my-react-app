import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Contact from './pages/Contact.jsx';
import Footer from './pages/Footer.jsx';
import Header from './pages/Header.jsx';
import Skills from './components/Skills.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Home />
    <About />
    <Skills /> 
    <Portfolio />
    <Contact />
    <Footer />
  </StrictMode>,
)

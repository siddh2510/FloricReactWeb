import Header from "./components/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Explore from "./Pages/Explore";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return(
    <Router>

      <Header />
      

      <Routes>
        
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Explore" element={<Explore />} />
        
      </Routes>

    </Router>
  )
}

export default App;
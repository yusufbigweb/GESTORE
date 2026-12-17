
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Body from "./components/Body";
import Ebooks from "./Pages/Ebooks";
import EbookDetails from "./Pages/EbookDetails";
import Login from "./Pages/Login";
import Courses from "./Pages/Courses";
import Templates from "./Pages/Templates";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Account from "./Pages/Account";
import Admin from "./Pages/Admin";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/ebooks" element={<Ebooks />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/ebooks/:id" element={<EbookDetails />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;

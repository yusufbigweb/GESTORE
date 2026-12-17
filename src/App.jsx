
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminRoute from "./components/AdminRoute";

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
        <Route path="/ebooks/:id" element={<EbookDetails />} />

        <Route path="/courses" element={<Courses />} />
        <Route path="/templates" element={<Templates />} />

        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        {/* Admin Protected Route */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route index element={<Admin />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;

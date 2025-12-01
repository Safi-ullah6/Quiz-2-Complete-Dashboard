// import React from "react";
// import "./App.css";
// import TopText from "./components/TopText";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import  Collection from "./components/Collection";
// import  Sellers from "./components/Sellers";
// import News from "./components/News";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer"

// function App() {
//   return (
//     <>
//       <TopText />
//       <Navbar/>
//       <Hero/>
//       <Collection/>
//       <Sellers/>
//       <News />
//       <Contact />
//       <Footer />

//     </>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import TopText from "./components/TopText";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import Sellers from "./components/Sellers";
import News from "./components/News";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";
// Tier-1 pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Services from "./pages/Services";
import Home from "./pages/Home";
import AdminProducts from "./pages/AdminProducts";
import AdminProductForm from "./pages/AdminProductForm";
import AdminRoute from "./components/AdminRoute";

function HomePage() {
  return (
    <>
      {/* <TopText /> */}
      <Hero />
      <Collection />
      <Sellers />
    </>
  );
}

function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <AdminRoute>
              <AdminProducts />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products/new"
          element={
            <AdminRoute>
              <AdminProductForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products/edit/:id"
          element={
            <AdminRoute>
              <AdminProductForm />
            </AdminRoute>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

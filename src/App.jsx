import { useState } from 'react'
import { BrowserRouter as Router, Route, Routes, Form, BrowserRouter } from "react-router-dom";
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={Home} />
        {/* <Route path="/Foro" Component={Foro1} />
        <Route path="/Promociones" Component={Promociones} /> */}
        {/* <Route path="/Historia" Component={Historia} />
        <Route path="/gallery" Component={gallery} />
        <Route path="/Deportistas" Component={Deportistaect} /> */}
      </Routes>
    </BrowserRouter>

  );
};

export default App;
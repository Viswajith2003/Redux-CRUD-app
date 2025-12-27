import React from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Create from "./components/Create";
import Read from "./components/Read";
import Update from "./components/Update";
import Counter from "./components/Counter";
import Result from "./components/Result";


export default function App() {
  return (
    <BrowserRouter>
     {/* <Navbar /> */}
     <Routes>
           {/* <Route path="/" element={<Read />} />
    //     <Route path="/create" element={<Create />} />
    //     <Route path="/read" element={<Read />} />
    //     <Route path="/edit/:id" element={<Update />} /> */}
            <Route path="/" element={<Counter/>}></Route>
            <Route path="/res" element={<Result/>}></Route>
    
      </Routes>
    </BrowserRouter>
  
  );
}

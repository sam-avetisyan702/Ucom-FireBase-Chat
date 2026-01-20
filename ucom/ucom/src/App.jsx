import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import ForHome from "./Pages/ForHome/ForHome";
import PhoneConnection from "./Pages/PhoneConnection/PhoneConnection";
import Roaming from "./Pages/Roaming/Roaming";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forhome" element={<ForHome />} />
          <Route path="/phoneconnection" element={<PhoneConnection />} />
          <Route path="/roaming" element={<Roaming />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import ForHome from "./Pages/ForHome/ForHome";
import PhoneConnection from "./Pages/PhoneConnection/PhoneConnection";
import Roaming from "./Pages/Roaming/Roaming";
import FiveG from './Pages/FiveG/FiveG'
import Chat from "./Pages/Chat/Chat";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forhome" element={<ForHome />} />
          <Route path="/phoneconnection" element={<PhoneConnection />} />
          <Route path="/roaming" element={<Roaming />} />
          <Route path="/fiveg" element={<FiveG />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

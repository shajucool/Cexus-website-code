import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Vision from "./pages/Vision";
import Evolution from "./pages/Evolution";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/evolution" element={<Evolution />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

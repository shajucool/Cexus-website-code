import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Vision from "./pages/Vision";
import Evolution from "./pages/Evolution";
import { LanguageProvider } from "./context/LanguageContext";
import LanguageToggle from "./components/LanguageToggle";

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <BrowserRouter>
          <LanguageToggle />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/evolution" element={<Evolution />} />
          </Routes>
        </BrowserRouter>
      </div>
    </LanguageProvider>
  );
}

export default App;

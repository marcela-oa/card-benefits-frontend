import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Dashboard } from "./pages/dashboard/dashboard";
import { BenefitsPage } from "./pages/benefits/benefits";
import { NavBar } from './components/navbar/NavBar';


function App() {
  return (
    <BrowserRouter>
    <div className="background" style={{ minHeight: '100vh' }}>
    <NavBar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/benefits" element={<BenefitsPage mode="ACTIVE" />} />
        <Route path="/add-benefits" element={<BenefitsPage mode="AVAILABLE" />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
} 

export default App

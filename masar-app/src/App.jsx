import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AssessmentPage from "./pages/AssessmentPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import Roadmap from './components/Roadmap';

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/home"
        element={<HomePage onStartJourney={() => navigate("/assessment")} />}
      />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/assessment" element={<AssessmentPage />} />
      <Route path="/roadmap" element={<Roadmap />} />

      {/* السطر ده لازم يبقى آخر حاجة عشان يشتغل صح */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
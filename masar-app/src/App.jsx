import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AssessmentPage from "./pages/AssessmentPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import Roadmap from './components/Roadmap';
import ProfilePage from "./pages/ProfilePage"; import RequireAuth from "./components/RequireAuth";
import LearningStyleFlow from "./components/QuestionsFlow/LearningStyleFlow";


function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      {/* <Route path="/" element={<LoginPage />} /> */}
      <Route
        path="/"
        element={<HomePage onStartJourney={() => navigate("/assessment")} />}
      />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/home"
        element={<HomePage onStartJourney={() => navigate("/assessment")} />}
      />
      <Route path="/assessment" element={<RequireAuth><AssessmentPage /></RequireAuth>} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/learning-style" element={<RequireAuth><LearningStyleFlow /></RequireAuth>} />
      {/* السطر ده لازم يبقى آخر حاجة عشان يشتغل صح */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
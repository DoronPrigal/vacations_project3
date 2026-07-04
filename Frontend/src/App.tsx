import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import { PrivateRoute, AdminRoute } from './PrivateRoute';
import Navbar from './Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Vacations from './pages/Vacations';
import VacationForm from './pages/VacationForm';
import Reports from './pages/Reports';
import AiRecommend from './pages/AiRecommend';
import About from './pages/About';
import McpChat from './pages/McpChat';

// Placeholder pages — will be replaced in next steps
const AddVacation  = () => <VacationForm />;
const EditVacation = () => <VacationForm />;


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/vacations" replace />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />

            <Route path="/vacations" element={
              <PrivateRoute><Vacations /></PrivateRoute>
            } />
            <Route path="/ai" element={
              <PrivateRoute><AiRecommend /></PrivateRoute>
            } />
            <Route path="/mcp" element={
              <PrivateRoute><McpChat /></PrivateRoute>
            } />

            <Route path="/vacations/add" element={
              <AdminRoute><AddVacation /></AdminRoute>
            } />
            <Route path="/vacations/edit/:id" element={
              <AdminRoute><EditVacation /></AdminRoute>
            } />
            <Route path="/reports" element={
              <AdminRoute><Reports /></AdminRoute>
            } />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}


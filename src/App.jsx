import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Forbidden from './pages/Forbidden'
import './App.css'

function App() {
  return <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/forbidden" element={<Forbidden />} />
    <Route element={<ProtectedRoute />}><Route element={<AdminRoute />}><Route path="/" element={<Dashboard />} /><Route path="/dashboard" element={<Dashboard />} /></Route></Route>
  </Routes>
}

export default App

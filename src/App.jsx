import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/Login'
import RegisterPage from './pages/Register'
import Dashboard from './pages/Dashboard'
import { ToastContainer } from 'react-toastify'
import ProtectedRoute from './components/ProtectedRoute'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<LoginPage />}></Route>
          <Route path='/register' element={<RegisterPage />}></Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route path='*' element={<h1>404 not found</h1>}></Route>

        </Routes>
      </BrowserRouter>

        <ToastContainer />
    </>
  )
}

export default App

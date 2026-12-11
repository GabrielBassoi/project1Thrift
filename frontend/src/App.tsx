import './App.css'
import AdminPage from './pages/AdminPage'
import BrowsePage from './pages/BrowsePage'
import CustomerPage from './pages/CustomerPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotAuthorizedPage from './pages/NotAuthorizedPage'
import PageNotFound from './pages/PageNotFound'
import PrivateRoute from './components/PrivateRoute'
import RegisterPage from './pages/RegisterPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/browse" element={<BrowsePage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/register" element={<RegisterPage/>}/>
          <Route element={<PrivateRoute requiredRole = "customer"/>}>
            <Route path="/shop" element={<CustomerPage/>}/>
          </Route> 
          <Route element={<PrivateRoute requiredRole="admin"/>}>
            <Route path="/admin" element={<AdminPage/>}/>
          </Route>
          <Route path="/not-authorized" element={<NotAuthorizedPage/>}/>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App

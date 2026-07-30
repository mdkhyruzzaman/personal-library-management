import { StrictMode } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from './components/Login'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import AuthorsPage from './pages/AuthorsPage'
import CategoriesPage from './pages/CategoriesPage'
import BooksPage from './pages/BooksPage'
import MyLibraryPage from './pages/MyLibraryPage'

function ProtectedLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function RequireAuth() {
  const token = localStorage.getItem('access_token');
  if (!token) return <Navigate to="/login" />;
  return <ProtectedLayout />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/authors" element={<AuthorsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/my-library" element={<MyLibraryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

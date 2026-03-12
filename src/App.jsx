import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AdminLayout from './pages/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import AdminQRCodes from './pages/AdminQRCodes'

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Redirect root to admin dashboard */}
        <Route path="/" element={<Navigate to="/admin" replace />} />
        
        <Route path="/scan/:uuid" element={<LandingPage />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="qrcodes" element={<AdminQRCodes />} />
        </Route>
        
        <Route path="*" element={<div className="p-10 text-center text-slate-500">404 - Mobile Product Not Found</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './components/Login'
import Dashboard from './components/DashboardAdmin'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardVend from './components/DashboardVend'
import DashboardDep from './components/DahboardDep'
import NotFound from './components/notFound'
import ConsultaVend from './components/ConsultaVend'

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path='/' element={<Navigate to="/login" replace />}></Route>
          <Route path='/login' element={<Login />}></Route>

          {/* Ruta Protegida: Solo para Admin (idTipo = 1) */}
          <Route path='/dashboard' element={
            <ProtectedRoute allowedRoles={[1]}>
              <Dashboard />
            </ProtectedRoute>
          }></Route>
          <Route path='/dashboard-vend' element={
            <ProtectedRoute allowedRoles={[2]}>
              <DashboardVend />
            </ProtectedRoute>
          }></Route>
          <Route path='/dashboard-dep' element={
            <ProtectedRoute allowedRoles={[3]}>
              <DashboardDep />
            </ProtectedRoute>
          }></Route>
          <Route path='/consulta-producto-vendedor' element={
            <ProtectedRoute allowedRoles={[2]}>
              <ConsultaVend />
            </ProtectedRoute>
          }></Route>

          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App

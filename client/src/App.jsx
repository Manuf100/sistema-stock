import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path='/login' element={<Login />}></Route>
          
          {/* Ruta Protegida: Solo para Admin (idTipo = 1) */}
          <Route path='/dashboard' element={
            <ProtectedRoute allowedRoles={[1]}>
              <Dashboard />
            </ProtectedRoute>
          }></Route>
          
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App

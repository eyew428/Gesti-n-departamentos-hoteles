import NotFound from './pages/Not found';
import { Route, Routes } from 'react-router';
import MainLayout from './layout/MainLayout';
import Login from './pages/Login';
import BuscarAlojamientos from './pages/BuscarAlojamientos';
import CrearCliente from './pages/CrearUsuario';
import { SideBar } from './layout/SideBar';
import './styles/login.css';
import Home from './pages/Home';
import Logout from './pages/Logout';

function App() {

return (
  <Routes>
    <Route path='Login' element={<Login />} />
    <Route path="/logout" element={<Logout />} />
    
      <Route element={<MainLayout />} >
      <Route index element={<Home />} />
      <Route path='SideBar' element={<SideBar />} />
      <Route path="crearCliente" element={<CrearCliente />} />
      <Route path='BuscarAlojamientos' element={<BuscarAlojamientos />} />

        <Route path="*" element={<NotFound />} />
      </Route>
  </Routes>
)
}

export default App;

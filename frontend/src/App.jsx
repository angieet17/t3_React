import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import theme from './shared/theme';
import Navbar from './shared/components/Navbar';
import Catalog from './feature/books/components/Catalog';

const Main = lazy(() => import('./feature/landing/components/Main'));
const Login = lazy(() => import('./feature/auth/components/Login'));
const UserMain = lazy(() => import('./feature/user/components/UserMain'));
const AdminMain = lazy(() => import('./feature/admin/components/AdminMain'));
const Contact = lazy(() => import('./feature/landing/components/Contact'));
const UsersAdmin = lazy(() => import('./feature/admin/components/UsersAdmin'));
const Register = lazy(() => import('./feature/auth/components/Register'));

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Navbar />
        <main id="main-content">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/login" element={<Login />} />
              <Route path="/user" element={<UserMain />} />
              <Route path="/admin" element={<AdminMain />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/admin/usuarios" element={<UsersAdmin />} />
              <Route path="/registro" element={<Register />} />
            </Routes>
          </Suspense>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
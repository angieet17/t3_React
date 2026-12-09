import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import theme from './shared/theme';
import Navbar from './shared/components/Navbar';
import Footer from './shared/components/Footer';
import Catalog from './feature/books/components/Catalog';
import ProtectedRoute from './shared/components/ProtectedRoute';

const Main = lazy(() => import('./feature/landing/components/Main'));
const Authors = lazy(() => import('./feature/books/components/Authors'));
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
              <Route path="/autores" element={<Authors />} />
              <Route path="/login" element={<Login />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/registro" element={<Register />} />
              <Route element={<ProtectedRoute allowedRole="user" />}>
                <Route path="/user" element={<UserMain />} />
              </Route>
              <Route element={<ProtectedRoute allowedRole="admin" />}>
                <Route path="/admin" element={<AdminMain />} />
                <Route path="/admin/usuarios" element={<UsersAdmin />} />
              </Route>
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

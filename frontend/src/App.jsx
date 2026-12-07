import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import theme from './shared/theme';
import Navbar from './shared/components/Navbar';
import Main from './feature/landing/components/Main';
import Login from './feature/auth/components/Login';
import Catalog from './feature/books/components/Catalog';
import UserMain from './feature/user/components/UserMain';
import AdminMain from './feature/admin/components/AdminMain';
import Contact from './feature/landing/components/Contact';
import UsersAdmin from './feature/admin/components/UsersAdmin';
import Register from './feature/auth/components/Register';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Navbar />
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
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
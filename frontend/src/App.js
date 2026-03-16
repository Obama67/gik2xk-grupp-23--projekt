import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Container, ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Våra sidor och komponenter
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartView from './pages/CartView';
import CreateProduct from './pages/CreateProduct';
import EditProduct from './pages/EditProduct';

const theme = createTheme({
  palette: {
    primary: { main: '#2c3e50' },
    secondary: { main: '#e67e22' },
    background: { default: '#f8f9fa' }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    button: { textTransform: 'none', fontWeight: 'bold' }
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        
        {/* Här använder vi vår nya fristående komponent! */}
        <Navbar />

        <Container sx={{ marginTop: 5, marginBottom: 5 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartView />} />
            <Route path="/admin/create" element={<CreateProduct />} />
            <Route path="/admin/edit/:id" element={<EditProduct />} />
          </Routes>
        </Container>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
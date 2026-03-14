import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// Vi importerar Theme-verktygen från Material UI
import { AppBar, Toolbar, Typography, Button, Container, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
// Importera ikoner
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartView from './pages/CartView';
import CreateProduct from './pages/CreateProduct';
import EditProduct from './pages/EditProduct';

// 1. SKAPA ETT EGET TEMA
const theme = createTheme({
  palette: {
    primary: {
      main: '#2c3e50', // En snygg, mörk blå/grå färg för Navbar och knappar
    },
    secondary: {
      main: '#e67e22', // En orange accentfärg (bra för "Lägg i varukorg")
    },
    background: {
      default: '#f8f9fa', // Gör bakgrunden lite mjukare än kritvit
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none', // Gör så att knappar inte alltid skrivs i CAPS LOCK
      fontWeight: 'bold',
    }
  }
});

function App() {
  return (
    // 2. SVEP IN HELA APPEN I DITT NYA TEMA
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Denna nollställer webbläsarens fula standardmarginaler */}
      <BrowserRouter>
        
        {/* Vår uppdaterade Navigeringsmeny */}
        <AppBar position="sticky" elevation={4}>
          <Toolbar>
            {/* Butiks-ikon bredvid loggan */}
            <StorefrontIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              Vår Grymma Webbshop
            </Typography>
            
            {/* Knappar med ikoner! */}
            <Button color="inherit" component={Link} to="/" startIcon={<StorefrontIcon />}>
              Produkter
            </Button>
            <Button color="inherit" component={Link} to="/cart" startIcon={<ShoppingCartIcon />}>
              Varukorg
            </Button>
            <Button color="inherit" component={Link} to="/admin/create" startIcon={<AddCircleOutlineIcon />}>
              Lägg till
            </Button>
          </Toolbar>
        </AppBar>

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
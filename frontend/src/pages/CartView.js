import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Paper, List, Button, Box, CircularProgress } from '@mui/material';
import CartItem from '../components/CartItem';

function CartView() {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState(false);

  // Hämtar användarens senaste varukorg från backend när komponenten laddas
  useEffect(() => {
    // Vi använder en hårdkodad användare (ID: 1) för detta projekt
    axios.get('http://localhost:3000/users/1/getCart')
      .then(response => setCart(response.data))
      .catch(err => {
        console.error("Kunde inte hämta varukorgen:", err);
        setError(true);
      });
  }, []);

  // Visar ett felmeddelande om varukorgen är tom eller inte kunde hämtas
  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" color="text.secondary">Din varukorg är tom.</Typography>
      </Container>
    );
  }

  // Visar en laddningsindikator i väntan på svar från API:et
  if (!cart) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  // Beräknar totalsumman genom att multiplicera priset med antalet för varje produkt i varukorgen
  const totalPrice = cart.products ? cart.products.reduce((total, product) => {
    return total + (product.price * product.cart_row.amount);
  }, 0) : 0;

  // Hanterar klick på kassaknappen
  const handleCheckout = () => {
    alert("Bruh 💸");
  };

  return (
    <Container sx={{ marginTop: 4, maxWidth: '800px' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
        Din Varukorg
      </Typography>

      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 2 }}>
        <List disablePadding>
          {/* Loopar igenom varukorgens produkter och renderar en underkomponent för varje rad */}
          {cart.products && cart.products.map((product) => (
            <CartItem key={product.id} product={product} />
          ))}
        </List>
        
        {/* Sammanställning av totalsumman */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4, p: 3, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
          <Typography variant="h6">Totalsumma:</Typography>
          <Typography variant="h5" color="secondary" sx={{ fontWeight: 'bold' }}>
            {totalPrice} kr
          </Typography>
        </Box>

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            variant="contained" 
            color="primary" 
            size="large" 
            onClick={handleCheckout}
            sx={{ px: 5, py: 1.5, fontSize: '1.1rem', fontWeight: 'bold' }}
          >
            Gå till kassan
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default CartView;
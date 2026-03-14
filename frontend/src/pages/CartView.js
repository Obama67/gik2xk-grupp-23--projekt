import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Paper, List, ListItem, ListItemText, Divider, Button, Box } from '@mui/material';

function CartView() {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Vi hämtar varukorgen för vår dummy-användare (ID 1)
    axios.get('http://localhost:3000/users/1/getCart')
      .then(response => {
        setCart(response.data);
      })
      .catch(err => {
        console.error("Kunde inte hämta varukorgen:", err);
        setError(true);
      });
  }, []);

  // Om användaren inte har någon varukorg än, eller om något gick fel
  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5">Din varukorg är tom.</Typography>
      </Container>
    );
  }

  // Visas medan vi väntar på svar från servern
  if (!cart) {
    return <Typography sx={{ mt: 4, textAlign: 'center' }}>Laddar varukorg...</Typography>;
  }

  // Räkna ut totalsumman för hela varukorgen
  // Vi multiplicerar priset med antalet (som ligger inbakat i cart_row)
  const totalPrice = cart.products ? cart.products.reduce((total, product) => {
    return total + (product.price * product.cart_row.amount);
  }, 0) : 0;

  return (
    <Container sx={{ marginTop: 4, maxWidth: '800px' }}>
      <Typography variant="h4" gutterBottom>
        Din Varukorg
      </Typography>

      <Paper elevation={3} sx={{ p: 2 }}>
        <List>
          {cart.products && cart.products.map((product) => (
            <React.Fragment key={product.id}>
              <ListItem sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText 
                  primary={product.title} 
                  secondary={`Antal: ${product.cart_row.amount} st x ${product.price} kr`} 
                />
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  {product.price * product.cart_row.amount} kr
                </Typography>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
        
        {/* Sammanställning och Totalsumma */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mt: 3, 
          p: 2, 
          backgroundColor: '#f5f5f5', 
          borderRadius: 1 
        }}>
          <Typography variant="h6">
            Totalsumma:
          </Typography>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
            {totalPrice} kr
          </Typography>
        </Box>

        {/* Låtsas-knapp för att gå till kassan */}
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            variant="contained" 
            color="success" 
            size="large" 
            onClick={() => alert('Här hade vi skickat dig till Swish eller Klarna! 💸')}
          >
            Gå till kassan
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default CartView;
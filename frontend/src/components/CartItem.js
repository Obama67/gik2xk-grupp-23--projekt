import React from 'react';
import { ListItem, ListItemText, Typography, Divider } from '@mui/material';

// Denna komponent tar emot EN produkt från varukorgen via props
function CartItem({ product }) {
  // Räkna ut vad just denna rad kostar (pris * antal)
  const rowPrice = product.price * product.cart_row.amount;

  return (
    <React.Fragment>
      <ListItem sx={{ display: 'flex', justifyContent: 'space-between', py: 2 }}>
        <ListItemText 
          primary={product.title} 
          primaryTypographyProps={{ variant: 'h6' }}
          secondary={`Antal: ${product.cart_row.amount} st x ${product.price} kr`} 
        />
        <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          {rowPrice} kr
        </Typography>
      </ListItem>
      <Divider />
    </React.Fragment>
  );
}

export default CartItem;
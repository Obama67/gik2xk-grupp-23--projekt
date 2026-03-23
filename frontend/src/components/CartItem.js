import React from 'react';
import { ListItem, ListItemText, Typography, Divider, Box, IconButton } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

// Renderar en produkt-rad i varukorgen med antal-kontroller och ta bort-knapp
function CartItem({ product, cartId, onCartUpdate }) {
  const rowPrice = product.price * product.cart_row.amount;

  // Ökar antalet med 1 och laddar om varukorgen via onCartUpdate
  const handleIncrease = () => {
    axios.put('http://localhost:3000/cart/updateProduct', {
      cartId,
      productId: product.id,
      amount: product.cart_row.amount + 1
    }).then(() => onCartUpdate());
  };

  // Minskar antalet med 1, men aldrig under 1
  const handleDecrease = () => {
    if (product.cart_row.amount <= 1) return;
    axios.put('http://localhost:3000/cart/updateProduct', {
      cartId,
      productId: product.id,
      amount: product.cart_row.amount - 1
    }).then(() => onCartUpdate());
  };

  // Tar bort produkten helt från varukorgen
  const handleRemove = () => {
    axios.delete('http://localhost:3000/cart/removeProduct', {
      data: { cartId, productId: product.id }
    }).then(() => onCartUpdate());
  };

  return (
    <React.Fragment>
      <ListItem sx={{ display: 'flex', justifyContent: 'space-between', py: 2 }}>
        <ListItemText 
          primary={product.title} 
          primaryTypographyProps={{ variant: 'h6' }}
          secondary={`${product.price} kr / st`} 
        />

        {/* Plus/minus-knappar för att justera antal */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="primary" onClick={handleDecrease} disabled={product.cart_row.amount <= 1}>
            <RemoveCircleIcon />
          </IconButton>
          <Typography variant="body1" sx={{ minWidth: '20px', textAlign: 'center' }}>
            {product.cart_row.amount}
          </Typography>
          <IconButton color="primary" onClick={handleIncrease}>
            <AddCircleIcon />
          </IconButton>
        </Box>

        {/* Radsumma: pris * antal */}
        <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '1.2rem', minWidth: '80px', textAlign: 'right' }}>
          {rowPrice} kr
        </Typography>

        {/* Ta bort produkten helt från varukorgen */}
        <IconButton color="error" onClick={handleRemove} sx={{ ml: 1 }}>
          <DeleteIcon />
        </IconButton>
      </ListItem>
      <Divider />
    </React.Fragment>
  );
}

export default CartItem;
import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

function Navbar() {
  return (
    <AppBar position="sticky" elevation={4}>
      <Toolbar>
        <StorefrontIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Vår Grymma Webbshop
        </Typography>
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
  );
}

export default Navbar;
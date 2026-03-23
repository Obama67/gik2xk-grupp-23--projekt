import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

function Navbar() {
  return (
    <AppBar position="sticky" elevation={4}>
      <Toolbar>
        
        {/* Här wrappar vi både ikonen och texten i en Box som agerar länk */}
        <Box 
          component={Link} 
          to="/" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            textDecoration: 'none', 
            color: 'inherit' 
          }}
        >
          <StorefrontIcon sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Triple-T Webbshop
          </Typography>
        </Box>

        {/* Tomm Box som tar upp all extra plats och knuffar över knapparna till höger */}
        <Box sx={{ flexGrow: 1 }} />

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
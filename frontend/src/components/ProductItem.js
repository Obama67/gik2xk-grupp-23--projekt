import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardMedia, CardContent, Typography, Box, Chip, Button } from '@mui/material';

// Vi tar emot 'product' som en prop (skickad från Home.js)
function ProductItem({ product }) {
  const navigate = useNavigate();

  return (
    <Card 
      onClick={() => navigate(`/products/${product.id}`)}
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 20px rgba(0,0,0,0.1)' }
      }}
    >
      <CardMedia
        component="img"
        height="250"
        image={product.imageUrl || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
        alt={product.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          {product.title}
        </Typography>
        
        <Box sx={{ mt: 'auto', pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip label={`${product.price} kr`} color="secondary" sx={{ fontWeight: 'bold', fontSize: '1.1rem', px: 1 }} />
          
          <Button 
            variant="contained" 
            color="primary" 
            component={Link} 
            to={`/products/${product.id}`}
            onClick={(e) => e.stopPropagation()} // Hindrar att kortets onClick också triggas
          >
            Mer...
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProductItem;
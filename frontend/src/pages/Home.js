import React, { useState, useEffect } from 'react';
import axios from 'axios';
// Vi lägger till Box och Chip i vår import från Material UI
import { Grid, Card, CardMedia, CardContent, Typography, Button, Container, Box, Chip } from '@mui/material';
import { Link } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error("Kunde inte hämta produkter:", error);
      });
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 5, color: 'primary.main' }}>
        Upptäck Våra Produkter
      </Typography>
      
      <Grid container spacing={4}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            
            {/* Här ligger magin för hover-effekten! */}
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all 0.3s ease', // Gör animationen mjuk
                '&:hover': {
                  transform: 'translateY(-8px)', // Lyfter kortet 8 pixlar uppåt
                  boxShadow: '0 12px 20px rgba(0,0,0,0.1)', // Lägger till en snygg skugga
                }
              }}
            >
              <CardMedia
                component="img"
                height="250"
                // Om ni glömt lägga in en bild-URL får produkten automatiskt en snygg klädbild från Unsplash
                image={product.imageUrl || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                alt={product.title}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {product.title}
                </Typography>
                
                {/* Vi trycker ner priset och knappen till botten av kortet */}
                <Box sx={{ mt: 'auto', pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  
                  {/* Snygg orange prislapp som använder secondary-färgen vi valde i App.js */}
                  <Chip 
                    label={`${product.price} kr`} 
                    color="secondary" 
                    sx={{ fontWeight: 'bold', fontSize: '1.1rem', px: 1 }} 
                  />
                  
                  <Button 
                    variant="contained" 
                    color="primary" 
                    component={Link} 
                    to={`/products/${product.id}`}
                  >
                    Köp nu
                  </Button>
                </Box>
              </CardContent>
            </Card>

          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;
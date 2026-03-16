import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Typography, Container } from '@mui/material';
import ProductItem from '../components/ProductItem'; // Importera vår nya komponent!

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
        {/* Vi loopar igenom produkterna och skickar varje produkt som en "prop" till ProductItem */}
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductItem product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;
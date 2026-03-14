import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, TextField, Button, Paper, Box, Alert } from '@mui/material';

function EditProduct() {
  const { id } = useParams(); // Hämtar produktens ID från URL:en
  const navigate = useNavigate(); // Används för att skicka tillbaka oss till startsidan när vi är klara

  const [product, setProduct] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: ''
  });
  const [success, setSuccess] = useState(false);

  // 1. Hämta den nuvarande informationen om produkten när sidan laddas
  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`)
      .then(response => {
        // Fyller formuläret med produktens nuvarande data
        setProduct({
          title: response.data.title,
          description: response.data.description,
          price: response.data.price,
          imageUrl: response.data.imageUrl || ''
        });
      })
      .catch(error => console.error("Kunde inte hämta produkten:", error));
  }, [id]);

  // Uppdaterar state när vi skriver i formuläret
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // 2. Skicka den uppdaterade datan till backend (PUT)
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3000/products/${id}`, product)
      .then(() => {
        setSuccess(true);
        // Skicka tillbaka användaren till detaljvyn efter 2 sekunder
        setTimeout(() => {
          navigate(`/products/${id}`);
        }, 2000);
      })
      .catch(error => console.error("Kunde inte uppdatera produkten:", error));
  };

  return (
    <Container sx={{ mt: 4, maxWidth: '600px' }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Ändra produkt</Typography>
        
        {success && <Alert severity="success" sx={{ mb: 2 }}>Produkten uppdaterades!</Alert>}

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Titel" name="title" value={product.title} onChange={handleChange} required />
            <TextField label="Beskrivning" name="description" value={product.description} onChange={handleChange} multiline rows={3} />
            <TextField label="Pris (kr)" name="price" type="number" value={product.price} onChange={handleChange} required />
            <TextField label="Bild-URL" name="imageUrl" value={product.imageUrl} onChange={handleChange} />
            <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 2 }}>
              Spara ändringar
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default EditProduct;
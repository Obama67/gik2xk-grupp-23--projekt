import React, { useState } from 'react';
import axios from 'axios';
import { Container, Typography, TextField, Button, Paper, Box, Alert } from '@mui/material';

function CreateProduct() {
  // Här sparar vi det som skrivs in i formuläret
  const [product, setProduct] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: ''
  });

  // För att visa ett meddelande när produkten har skapats
  const [success, setSuccess] = useState(false);

  // Denna funktion körs varje gång du skriver en bokstav i ett textfält
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // Denna funktion körs när vi klickar på "Spara produkt"
  const handleSubmit = (e) => {
    e.preventDefault(); // Hindrar sidan från att laddas om
    
    // Vi skickar vår product-state till backend
    axios.post('http://localhost:3000/products', product)
      .then(response => {
        setSuccess(true); // Visa framgångsmeddelandet
        // Töm formuläret
        setProduct({ title: '', description: '', price: '', imageUrl: '' });
        
        // Göm meddelandet efter 3 sekunder
        setTimeout(() => setSuccess(false), 3000);
      })
      .catch(error => console.error("Kunde inte skapa produkten:", error));
  };

  return (
    <Container sx={{ mt: 4, maxWidth: '600px' }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Lägg till ny produkt
        </Typography>

        {/* Visas bara om success är true */}
        {success && <Alert severity="success" sx={{ mb: 2 }}>Produkten skapades i databasen!</Alert>}

        {/* Själva formuläret */}
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField 
              label="Titel" 
              name="title" 
              value={product.title} 
              onChange={handleChange} 
              required 
            />
            <TextField 
              label="Beskrivning" 
              name="description" 
              value={product.description} 
              onChange={handleChange} 
              multiline 
              rows={3} 
            />
            <TextField 
              label="Pris (kr)" 
              name="price" 
              type="number" 
              value={product.price} 
              onChange={handleChange} 
              required 
            />
            <TextField 
              label="Bild-URL (frivilligt)" 
              name="imageUrl" 
              value={product.imageUrl} 
              onChange={handleChange} 
            />
            <Button 
              type="submit" 
              variant="contained" 
              color="primary" 
              size="large"
              sx={{ mt: 2 }}
            >
              Spara produkt
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default CreateProduct;
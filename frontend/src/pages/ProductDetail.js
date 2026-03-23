import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
// Vi importerar lite fler snygga komponenter och ikoner från Material UI
import { Container, Typography, Grid, CardMedia, Box, Button, Divider, Rating, Chip, Paper, TextField, 
  CircularProgress, Snackbar, Alert, Collapse, List, ListItem } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

function ProductDetail() {
  const [showRatings, setShowRatings] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [amount, setAmount] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const fetchProduct = () => {
    axios.get(`http://localhost:3000/products/${id}`)
      .then(response => setProduct(response.data))
      .catch(error => console.error("Kunde inte hämta produkten:", error));
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const submitRating = () => {
    if (userRating === 0) return;
    axios.post(`http://localhost:3000/products/${id}/rate`, { rating: userRating })
      .then(() => {
        setUserRating(0);
        fetchProduct();
      })
      .catch(error => console.error("Kunde inte spara betyget:", error));
  };

  const addToCart = () => {
    axios.post('http://localhost:3000/cart/addProduct', {
      userId: 1,
      productId: id,
      amount: Number(amount)
    })
    .then(() => setSnackbarOpen(true)) 
    .catch(error => console.error("Kunde inte lägga i varukorg:", error));
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm("Är du säker på att du vill ta bort denna produkt?");
    if (confirmDelete) {
      axios.delete(`http://localhost:3000/products/${id}`)
        .then(() => {
          alert("Produkten är borttagen!");
          navigate('/');
        })
        .catch(error => console.error("Kunde inte ta bort produkten:", error));
    }
  };

  if (!product) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  const totalRatings = product.ratings ? product.ratings.length : 0;
  const averageRating = totalRatings > 0 
    ? product.ratings.reduce((sum, current) => sum + current.rating, 0) / totalRatings 
    : 0;

  return (
    <Container sx={{ mt: 6, mb: 6, maxWidth: '1000px' }}>
      <Paper elevation={4} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Grid container spacing={6}>
          
          {/*På vänster sida har vi Bilden */}
          <Grid item xs={12} md={6}>
            <CardMedia
              component="img"
              image={product.imageUrl || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
              alt={product.title}
              sx={{ 
                width: '100%', 
                height: 'auto', 
                maxHeight: '500px', 
                objectFit: 'cover', 
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)' // Ger bilden lite djup
              }}
            />
          </Grid>

          {/* På höger sida har vi Information och knappar */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
            
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              {product.title}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
              <Chip label={`${product.price} kr`} color="secondary" sx={{ fontWeight: 'bold', fontSize: '1.2rem', px: 1, py: 2.5 }} />
              
              {/* Visar snittbetyget precis bredvid priset */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Rating value={averageRating} precision={0.5} readOnly size="small" />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  ({totalRatings} omdömen)
                </Typography>
              </Box>
            </Box>
            
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', color: 'text.secondary', mb: 4 }}>
              {product.description}
            </Typography>

            <Divider sx={{ mb: 4 }} />

            {/* Varukorgssektionen */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <TextField 
                type="number" 
                label="Antal" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                InputProps={{ inputProps: { min: 1 } }}
                sx={{ width: '100px' }}
              />
              <Button 
                variant="contained" 
                color="secondary" 
                size="large" 
                onClick={addToCart}
                startIcon={<ShoppingCartIcon />}
                sx={{ py: 1.5, px: 4, fontWeight: 'bold' }}
              >
                Lägg i varukorg
              </Button>
            </Box>

            {/* Betygssektionen */}
            <Box sx={{ p: 3, backgroundColor: 'background.default', borderRadius: 2, mb: 4 }}>
              <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                Vad tyckte du om produkten?
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Rating 
                  value={userRating} 
                  onChange={(event, newValue) => setUserRating(newValue)} 
                  size="large"
                />
                <Button 
                  variant="outlined" 
                  color="primary" 
                  onClick={submitRating}
                  disabled={userRating === 0}
                >
                  Skicka betyg
                </Button>
              </Box>
            </Box>
            
            {/* Lista av alla betyg */}
            <Box sx={{ mt: 2 }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => setShowRatings(!showRatings)}
                endIcon={showRatings ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                disabled={totalRatings === 0}
              >
                {showRatings ? 'Dölj betyg' : `Visa alla betyg (${totalRatings} st)`}
              </Button>

              <Collapse in={showRatings}>
                <List dense sx={{ mt: 1, bgcolor: 'background.default', borderRadius: 2, p: 1 }}>
                  {product.ratings && product.ratings.map((r, index) => (
                    <ListItem key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ minWidth: '30px' }}>
                        #{index + 1}
                      </Typography>
                      <Rating value={r.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {r.rating} / 5
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            </Box>
            

            {/* Admin-knappar i botten */}
            <Box sx={{ mt: 'auto', pt: 2, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="text" color="primary" component={Link} to={`/admin/edit/${product.id}`} startIcon={<EditIcon />}>
                Ändra
              </Button>
              <Button variant="text" color="error" onClick={handleDelete} startIcon={<DeleteIcon />}>
                Ta bort
              </Button>
            </Box>

          </Grid>
        </Grid>
      </Paper>
      {/* grafisk feedback när en produkt läggs i varukorgen.*/}
      <Snackbar 
        open={snackbarOpen} 
        autoHideDuration={4000} 
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity="success" 
          sx={{ width: '100%', fontSize: '1.2rem', padding: '15px 25px', alignItems: 'center', boxShadow: 3 }}
        >
          Produkten lades till i varukorgen!
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default ProductDetail;
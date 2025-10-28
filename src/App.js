import React from 'react';
import './App.css';
import {
  Container,
  Typography,
  Grid,
  Button,
  Box,
  Paper,
  TextField,
  Alert,
} from '@mui/material';
import backgroundImage from "./bank-image-3.jpg";

/**
 * Partner Portal
 * - Lets user fill in basic info once (email, phone, etc.)
 * - Then select which insurance they want to apply for.
 * - On click, it passes validated data to the insurance provider via sessionStorage.
 */
function App() {
  const [formData, setFormData] = React.useState({
    email: '',
    phone: '',
    age: '',
  });
  const [alert, setAlert] = React.useState({ type: '', message: '' });

  // Handles input updates
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Basic form validation
  const isValidForm = () => {
    const { email, phone, age } = formData;
    if (!email || !phone || !age) return false;
    if (!/^\S+@\S+\.\S+$/.test(email)) return false;
    if (!/^\d{10}$/.test(phone)) return false;
    if (age < 18 && age > 75) return false;
    return true;
  };

  // Simulates partner → provider handoff
  const handleInsuranceSelect = (type) => {
    if (!isValidForm()) {
      setAlert({ type: 'error', message: 'Please fill valid user details first.' });
      return;
    }

    const payload = {
      ...formData,
      insuranceType: type,
      timestamp: new Date().toISOString(),
    };

    // Open provider in a new tab
    const providerWindow = window.open('http://localhost:3001/', '_blank');

    // Wait for provider to load, then send data
    const sendMessage = () => {
      if (providerWindow) {
        providerWindow.postMessage(
          { type: 'HANDOFF_DATA', payload },
          'http://localhost:3001' // must match provider origin
        );
      }
    };

    // Attempt to send message every 500ms for 3 seconds (in case provider loads slowly)
    const interval = setInterval(sendMessage, 100);
    setTimeout(() => clearInterval(interval), 3000);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
      }}
    >
      <Box
        sx={{
            flex: 4,   // 40%
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            padding: 4,
          }}
      >
        <Container sx={{
            width: '500px',                 // fixed width container
            bgcolor: 'rgba(255,255,255,0.9)', // semi-transparent card
            borderRadius: 3,
            boxShadow: 6,
            padding: 3,
          }}>
          <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight={600}>
              Partner Portal (Bank)
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Fill in your details and select an insurance type to continue.
            </Typography>

            {alert.message && (
              <Alert severity={alert.type} sx={{ mb: 2 }}>
                {alert.message}
              </Alert>
            )}

            {/* Basic details form */}
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  name="email"
                  fullWidth
                  value={formData.email}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Phone Number"
                  name="phone"
                  fullWidth
                  value={formData.phone}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Age"
                  name="age"
                  fullWidth
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            {/* Insurance type buttons */}
            <Typography variant="subtitle1" sx={{ mt: 4, mb: 2 }}>
              Choose Insurance Type
            </Typography>
            <Grid container spacing={2}>
              {['car', 'travel', 'life'].map((type) => (
                <Grid item xs={12} sm={4} key={type}>
                  <Button
                    variant="contained"
                    fullWidth
                    color="primary"
                    onClick={() => handleInsuranceSelect(type)}
                  >
                    {type.split(' ')[0]}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Container>
    </Box>
    <Box
      sx={{
        flex: 8,  // 60%
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
    </Box>
  );
}

export default App;

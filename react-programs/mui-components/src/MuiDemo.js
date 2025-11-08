// src/MuiDemo.js
import React from 'react';
import { Button, TextField, Card, CardContent, Typography, Checkbox, FormControlLabel } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

function MuiDemo() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <Typography variant="h4" gutterBottom>
        MUI Components Demo
      </Typography>

      {/* 1️⃣ Button */}
      <Button variant="contained" color="primary" startIcon={<FavoriteIcon />}>
        Like
      </Button>

      <br /><br />

      {/* 2️⃣ TextField */}
      <TextField label="Enter your name" variant="outlined" />

      <br /><br />

      {/* 3️⃣ Checkbox */}
      <FormControlLabel control={<Checkbox />} label="I agree" />

      <br /><br />

      {/* 4️⃣ Card */}
      <Card style={{ width: 300, margin: "0 auto" }}>
        <CardContent>
          <Typography variant="h6">Card Title</Typography>
          <Typography variant="body2">
            This is a simple Material UI card component example.
          </Typography>
        </CardContent>
      </Card>

      <br />

      {/* 5️⃣ Typography */}
      <Typography variant="subtitle1" color="textSecondary">
        © 2025 MUI Demo Example
      </Typography>
    </div>
  );
}

export default MuiDemo;

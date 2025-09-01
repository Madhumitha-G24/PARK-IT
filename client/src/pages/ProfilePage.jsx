import React, { useEffect, useState } from "react";
import { Box, Container, Typography, TextField, Button, Paper, Grid, Avatar } from "@mui/material";
import { DirectionsCar as CarIcon } from "@mui/icons-material";
import toast from 'react-hot-toast';

const STORAGE_KEY = "userProfile";

const defaultProfile = {
  fullName: "Guest User",
  email: "guest@example.com",
  phone: "",
  vehicleNumber: "",
};

const ProfilePage = () => {
  const [profile, setProfile] = useState(defaultProfile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setProfile(JSON.parse(saved));
    } catch {}
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  };

  const handleSave = () => {
    setSaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      toast.success('Profile saved');
    } catch (e) {
      toast.error('Failed to save profile');
    } finally {
      setTimeout(() => setSaving(false), 300);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
            <CarIcon />
          </Avatar>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>Profile</Typography>
            <Typography variant="body2" color="text.secondary">Manage your personal details</Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Full Name" name="fullName" value={profile.fullName} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email" name="email" type="email" value={profile.email} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Phone" name="phone" value={profile.phone} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Vehicle Number" name="vehicleNumber" value={profile.vehicleNumber} onChange={handleChange} />
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save Changes'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProfilePage;

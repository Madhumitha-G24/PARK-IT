import React, { useEffect, useState } from "react";
import { Box, Container, Typography, Paper, FormGroup, FormControlLabel, Switch, Divider, Button } from "@mui/material";
import toast from 'react-hot-toast';

const STORAGE_KEY = "userSettings";

const defaultSettings = {
  notifications: true,
  emailUpdates: false,
  darkMode: false,
};

const SettingsPage = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setSettings(JSON.parse(saved));
    } catch {}
  }, []);

  const handleToggle = (key) => (e) => {
    setSettings((s) => ({ ...s, [key]: e.target.checked }));
  };

  const handleSave = () => {
    setSaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      toast.success('Settings saved');
    } catch (e) {
      toast.error('Failed to save settings');
    } finally {
      setTimeout(() => setSaving(false), 300);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Settings</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Control your app preferences</Typography>
        <Divider sx={{ mb: 2 }} />

        <FormGroup>
          <FormControlLabel control={<Switch checked={settings.notifications} onChange={handleToggle('notifications')} />} label="Enable notifications" />
          <FormControlLabel control={<Switch checked={settings.emailUpdates} onChange={handleToggle('emailUpdates')} />} label="Email me booking updates" />
          <FormControlLabel control={<Switch checked={settings.darkMode} onChange={handleToggle('darkMode')} />} label="Dark mode (UI theme)" />
        </FormGroup>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save Preferences'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default SettingsPage;

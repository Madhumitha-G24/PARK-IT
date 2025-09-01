import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  InputBase,
  alpha,
  styled,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  BookOnline as BookOnlineIcon,
  Map as MapIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  DirectionsCar as CarIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  width: '100%',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1.5),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(3)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
  },
}));

const AdvancedNavbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your parking booking is confirmed!', read: false },
    { id: 2, message: 'New parking spots available near you', read: false },
    { id: 3, message: 'Payment successful for booking #12345', read: false },
  ]);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleSearch = (e) => {
    e?.preventDefault?.();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
      toast.success(`Searching for: ${q}`);
    }
  };

  const handleNotificationClick = () => {
    const unreadCount = notifications.filter(n => !n.read).length;
    if (unreadCount > 0) {
      toast.success(`You have ${unreadCount} unread notifications`);
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } else {
      toast('No new notifications');
    }
  };

  const handleProfileAction = (action) => {
    handleMenuClose();
    switch (action) {
      case 'profile':
        navigate('/profile');
        break;
      case 'settings':
        navigate('/settings');
        break;
      case 'bookings':
        navigate('/bookings');
        break;
      case 'logout':
        toast.success('Logged out successfully');
        navigate('/');
        break;
      default:
        break;
    }
  };

  const menuId = 'primary-search-account-menu';
  const isMenuOpen = Boolean(anchorEl);
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const navigationItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Book Parking', icon: <BookOnlineIcon />, path: '/booking' },
    { text: 'Map View', icon: <MapIcon />, path: '/map' },
    { text: 'My Bookings', icon: <HistoryIcon />, path: '/bookings' },
  ];

  const drawer = (
    <Box sx={{ width: 260 }}>
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
          🚗 ParkIT
        </Typography>
      </Box>
      <Divider />
      <List>
        {navigationItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => { navigate(item.path); setMobileOpen(false); }}
            selected={location.pathname === item.path}
            sx={{
              '&.Mui-selected': {
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.15) },
              },
            }}
          >
            <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{
        background: 'linear-gradient(135deg, #0d6efd 0%, #6ea8fe 100%)',
      }}>
        <Toolbar sx={{
          display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'nowrap', minHeight: 64, px: { xs: 1, sm: 2 }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', maxWidth: 1200, mx: 'auto', gap: 1 }}>
            {isTablet && (
              <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={handleDrawerToggle}>
                <MenuIcon />
              </IconButton>
            )}

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <Typography variant="h6" noWrap component="div" sx={{ cursor: 'pointer', fontWeight: 700, fontSize: { xs: '1.1rem', sm: '1.3rem' } }} onClick={() => navigate('/')}>🚗 ParkIT</Typography>
            </motion.div>

            {!isTablet && (
              <Box sx={{ display: 'flex', gap: 1.5, ml: 2, flexShrink: 0 }}>
                {navigationItems.map((item) => (
                  <Button key={item.text} color="inherit" onClick={() => navigate(item.path)}>{item.text}</Button>
                ))}
              </Box>
            )}

            <Box sx={{ flexGrow: 1 }} />

            {!isMobile && (
              <Box sx={{ width: '100%', maxWidth: { sm: 260, md: 360 }, mx: 1 }}>
                <Search>
                  <SearchIconWrapper>
                    <SearchIcon />
                  </SearchIconWrapper>
                  <form onSubmit={handleSearch}>
                    <StyledInputBase placeholder="Search…" inputProps={{ 'aria-label': 'search' }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </form>
                </Search>
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
              <Tooltip title={`${unreadNotifications} unread notifications`}>
                <IconButton size="large" color="inherit" onClick={handleNotificationClick}>
                  <Badge badgeContent={unreadNotifications} color="error">
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Tooltip title="Account menu">
                <IconButton size="large" edge="end" color="inherit" onClick={handleProfileMenuOpen}>
                  <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                    <CarIcon />
                  </Avatar>
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        id={menuId}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={isMenuOpen}
        onClose={handleMenuClose}
        PaperProps={{ sx: { mt: 1, minWidth: 260, borderRadius: 2 } }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: 'secondary.main' }}><CarIcon /></Avatar>
          <Box>
            <Typography sx={{ fontWeight: 600 }}>Guest User</Typography>
            <Typography variant="body2" color="text.secondary">guest@example.com</Typography>
          </Box>
        </Box>
        <Divider />
        <MenuItem onClick={() => handleProfileAction('profile')}>
          <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem onClick={() => handleProfileAction('bookings')}>
          <ListItemIcon><HistoryIcon fontSize="small" /></ListItemIcon>
          My Bookings
        </MenuItem>
        <MenuItem onClick={() => handleProfileAction('settings')}>
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => handleProfileAction('logout')}>
          <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 260 } }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default AdvancedNavbar;

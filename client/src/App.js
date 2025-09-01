import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { Toaster } from 'react-hot-toast';

// Import theme and components
import theme from "./theme/theme";
import AdvancedNavbar from "./components/AdvancedNavbar";

// Import pages
import AdvancedHome from "./pages/AdvancedHome";
import BookingPage from "./pages/BookingPage";
import PaymentPage from "./pages/PaymentPage";
import SuccessPage from "./pages/SuccessPage";
import ManualBooking from "./pages/ManualBooking";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import parkingData from "./data/parkingData";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AdvancedNavbar />
        
        <Routes>
          <Route path="/" element={<AdvancedHome />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/manual-booking" element={<ManualBooking />} />
          <Route path="/bookings" element={<SuccessPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
        </Routes>
        
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </Router>
    </ThemeProvider>
  );
};

// Search Results Page Component (uses shared parkingData)
const SearchResultsPage = () => {
  const [searchParams] = React.useState(new URLSearchParams(window.location.search));
  const query = (searchParams.get('q') || '').toLowerCase();

  // Flatten parkingData into searchable list of {city, name}
  const allSlots = Object.entries(parkingData).flatMap(([city, slots]) =>
    slots.map((slot, idx) => ({ id: `${city}-${idx}`, city, name: slot.name }))
  );

  const results = allSlots.filter(item =>
    item.city.includes(query) || item.name.toLowerCase().includes(query)
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Search Results</h1>
      <p>Searching for: <strong>{query}</strong></p>
      
      {results.length > 0 ? (
        <div style={{ marginTop: '2rem' }}>
          <h2>Found {results.length} parking locations:</h2>
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {results.map(result => (
              <div key={result.id} style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '1rem',
                backgroundColor: '#f9f9f9'
              }}>
                <h3>{result.name}</h3>
                <p><strong>City:</strong> {result.city}</p>
                <button style={{
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <h2>No results found</h2>
          <p>Try searching with different keywords (e.g., a city like "hosur" or a landmark).</p>
        </div>
      )}
    </div>
  );
};

export default App;

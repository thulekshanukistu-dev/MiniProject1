import React, { useState, useEffect } from 'react';
import RestaurantList from '../components/RestaurantList';
import WeatherWidget from '../components/WeatherWidget';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [location, setLocation] = useState('Colombo');
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async (city) => {
    setLoading(true);
    
   
    setTimeout(() => {
      const mockRestaurants = [
        {
          id: '1',
          name: 'Fine Dining Restaurant',
          rating: 4.5,
          price: '$$$',
          categories: [{ title: 'Fine Dining' }, { title: 'European' }],
          image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
          location: {
            address1: '123 Main Street',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 128,
          phone: '+94 11 234 5678',
          hours: [
            {
              open: [
                { day: 0, start: '1100', end: '2200' },
                { day: 1, start: '1100', end: '2200' },
                { day: 2, start: '1100', end: '2200' },
                { day: 3, start: '1100', end: '2200' },
                { day: 4, start: '1100', end: '2300' },
                { day: 5, start: '1100', end: '2300' },
                { day: 6, start: '1000', end: '2300' }
              ]
            }
          ]
        },
        {
          id: '2',
          name: 'Local Food Hub',
          rating: 4.2,
          price: '$$',
          categories: [{ title: 'Local' }, { title: 'Street Food' }],
          image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
          location: {
            address1: '456 Food Street',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 89,
          phone: '+94 11 345 6789',
          hours: [
            {
              open: [
                { day: 1, start: '0800', end: '2000' },
                { day: 2, start: '0800', end: '2000' },
                { day: 3, start: '0800', end: '2000' },
                { day: 4, start: '0800', end: '2000' },
                { day: 5, start: '0800', end: '2100' },
                { day: 6, start: '0800', end: '2100' }
              ]
            }
          ]
        },
        {
          id: '3',
          name: 'Seafood Paradise',
          rating: 4.7,
          price: '$$$',
          categories: [{ title: 'Seafood' }, { title: 'Fine Dining' }],
          image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
          location: {
            address1: '789 Ocean Avenue',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 156,
          phone: '+94 11 456 7890',
          hours: [
            {
              open: [
                { day: 0, start: '1200', end: '2300' },
                { day: 1, start: '1200', end: '2300' },
                { day: 2, start: '1200', end: '2300' },
                { day: 3, start: '1200', end: '2300' },
                { day: 4, start: '1200', end: '0000' },
                { day: 5, start: '1200', end: '0000' },
                { day: 6, start: '1200', end: '0000' }
              ]
            }
          ]
        },
        {
          id: '4',
          name: 'Italian Kitchen',
          rating: 4.3,
          price: '$$',
          categories: [{ title: 'Italian' }, { title: 'Pizza' }],
          image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
          location: {
            address1: '101 Pasta Lane',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 75,
          phone: '+94 11 567 8901',
          hours: [
            {
              open: [
                { day: 0, start: '1100', end: '2200' },
                { day: 1, start: '1100', end: '2200' },
                { day: 2, start: '1100', end: '2200' },
                { day: 3, start: '1100', end: '2200' },
                { day: 4, start: '1100', end: '2300' },
                { day: 5, start: '1100', end: '2300' },
                { day: 6, start: '1100', end: '2300' }
              ]
            }
          ]
        },
        {
          id: '5',
          name: 'Sushi Master',
          rating: 4.8,
          price: '$$$',
          categories: [{ title: 'Japanese' }, { title: 'Sushi' }],
          image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
          location: {
            address1: '202 Fish Avenue',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 203,
          phone: '+94 11 678 9012',
          hours: [
            {
              open: [
                { day: 0, start: '1200', end: '2200' },
                { day: 1, start: '1200', end: '2200' },
                { day: 2, start: '1200', end: '2200' },
                { day: 3, start: '1200', end: '2200' },
                { day: 4, start: '1200', end: '2300' },
                { day: 5, start: '1200', end: '2300' },
                { day: 6, start: '1200', end: '2300' }
              ]
            }
          ]
        },
        {
          id: '6',
          name: 'Vegetarian Delight',
          rating: 4.4,
          price: '$$',
          categories: [{ title: 'Vegetarian' }, { title: 'Healthy' }],
          image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
          location: {
            address1: '303 Green Road',
            city: city || 'Colombo',
            country: 'Sri Lanka'
          },
          review_count: 92,
          phone: '+94 11 789 0123',
          hours: [
            {
              open: [
                { day: 0, start: '0900', end: '2100' },
                { day: 1, start: '0900', end: '2100' },
                { day: 2, start: '0900', end: '2100' },
                { day: 3, start: '0900', end: '2100' },
                { day: 4, start: '0900', end: '2100' },
                { day: 5, start: '0900', end: '2200' },
                { day: 6, start: '0900', end: '2200' }
              ]
            }
          ]
        }
      ];
      
      setRestaurants(mockRestaurants);
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchRestaurants(location);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (location.trim()) {
      fetchRestaurants(location);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <form 
          onSubmit={handleSearch} 
          style={{ 
            display: 'flex', 
            gap: '1rem', 
            flexWrap: 'wrap', 
            alignItems: 'center',
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '15px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}
        >
          <div style={{ flex: 1, minWidth: '250px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#333',
              fontSize: '0.9rem'
            }}>
              Search Restaurants
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter city name (e.g., Colombo, Kandy)"
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: '12px',
                border: '2px solid #e0e0e0',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s ease',
              }}
              onFocus={(e) => e.target.style.borderColor = '#e07722'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <button 
              type="submit" 
              className="btn"
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                backgroundColor: '#e07722',
                color: 'white',
                border: 'none',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                minWidth: '150px'
              }}
            >
              🔍 Search
            </button>
          </div>
        </form>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 350px', 
        gap: '2rem',
        alignItems: 'start'
      }}>
        <div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '1.5rem' 
          }}>
            <h2 style={{ 
              margin: 0, 
              color: '#333',
              fontSize: '1.8rem',
              fontWeight: '600'
            }}>
              Restaurants in {location}
              <span style={{ 
                fontSize: '1rem', 
                color: '#666',
                fontWeight: 'normal',
                marginLeft: '10px'
              }}>
                ({restaurants.length} found)
              </span>
            </h2>
          </div>
          
          {loading ? (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'center', 
              alignItems: 'center', 
              minHeight: '300px',
              backgroundColor: 'white',
              borderRadius: '15px',
              padding: '2rem'
            }}>
              <div className="loading-spinner" style={{ marginBottom: '1rem' }}></div>
              <p style={{ color: '#666', fontSize: '16px' }}>Loading restaurants...</p>
            </div>
          ) : (
            <RestaurantList restaurants={restaurants} />
          )}
        </div>
        
        <div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ 
              margin: '0 0 1rem 0', 
              color: '#333',
              fontSize: '1.3rem',
              fontWeight: '600'
            }}>
              Weather in {location}
            </h3>
            <WeatherWidget city={location} />
          </div>
          
          <div style={{
            backgroundColor: 'white',
            borderRadius: '15px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            marginTop: '1.5rem'
          }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#333' }}>💡 Tips</h4>
            <ul style={{ 
              margin: 0, 
              paddingLeft: '1.2rem',
              color: '#555',
              lineHeight: '1.6'
            }}>
              <li>Click "View Details" for restaurant information</li>
              <li>Check weather before planning your visit</li>
              <li>Restaurants are sorted by rating</li>
              <li>Price range: $ (budget) to $$$$ (luxury)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
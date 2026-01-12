import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantList = ({ restaurants }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem',
      padding: '1rem 0'
    }}>
      {restaurants.map((restaurant) => (
        <div
          key={restaurant.id}
          style={{
            backgroundColor: 'white',
            border: '1px solid #eaeaea',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
          }}
        >
          <div style={{ position: 'relative', height: '200px' }}>
            <img
              src={restaurant.image_url}
              alt={restaurant.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop';
              }}
            />
            <div style={{
              position: 'absolute',
              top: '15px',
              left: '15px',
              backgroundColor: 'rgba(224, 119, 34, 0.9)',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontWeight: '600',
              fontSize: '0.9rem',
            }}>
              {restaurant.price || '$$'}
            </div>
          </div>
          
          <div style={{ padding: '1.5rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1rem'
            }}>
              <h3 style={{
                margin: '0',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333',
                lineHeight: '1.4'
              }}>
                {restaurant.name}
              </h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff8e1',
                padding: '4px 10px',
                borderRadius: '20px',
                fontWeight: '600',
                color: '#ff9800',
                fontSize: '0.9rem'
              }}>
                ⭐ {restaurant.rating}
              </div>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                {restaurant.categories?.map((category, index) => (
                  <span
                    key={index}
                    style={{
                      backgroundColor: '#f0f9ff',
                      color: '#0284c7',
                      padding: '4px 10px',
                      borderRadius: '15px',
                      fontSize: '0.85rem',
                      fontWeight: '500',
                    }}
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            </div>
            
            {restaurant.location?.address1 && (
              <p style={{
                color: '#666',
                fontSize: '0.9rem',
                margin: '0 0 1rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                📍 {restaurant.location.address1}
              </p>
            )}
            
            <Link to={`/restaurant/${restaurant.id}`} state={{ restaurant }}>
              <button
                style={{
                  width: '100%',
                  backgroundColor: '#e07722',
                  color: 'white',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#d2691e';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#e07722';
                }}
              >
                View Details →
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RestaurantList;
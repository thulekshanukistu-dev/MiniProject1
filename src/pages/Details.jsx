import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

const Details = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const restaurant = location.state?.restaurant;

  if (!restaurant) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem',
        backgroundColor: 'white',
        borderRadius: '15px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      }}>
        <h2>Restaurant not found</h2>
        <p>Please go back and select a restaurant from the list.</p>
        <button 
          onClick={() => navigate('/')}
          className="btn"
          style={{ marginTop: '1rem' }}
        >
          ← Back to Home
        </button>
      </div>
    );
  }


  const formatTime = (timeString) => {
    if (!timeString) return 'Closed';
    const time = parseInt(timeString);
    const hours = Math.floor(time / 100);
    const minutes = time % 100;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  
  const getDayName = (dayNumber) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayNumber];
  };

  return (
    <div>
      <button 
        onClick={() => navigate('/')}
        className="btn"
        style={{ 
          marginBottom: '2rem',
          backgroundColor: '#e07722',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '10px',
          cursor: 'pointer',
          fontSize: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        ← Back to Restaurants
      </button>

      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
      }}>
        {}
        <div style={{ position: 'relative', height: '300px' }}>
          <img
            src={restaurant.image_url}
            alt={restaurant.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
            padding: '2rem',
            color: 'white'
          }}>
            <h1 style={{ 
              margin: 0, 
              fontSize: '2.5rem',
              fontWeight: '700'
            }}>
              {restaurant.name}
            </h1>
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              alignItems: 'center',
              marginTop: '0.5rem',
              flexWrap: 'wrap'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '5px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '6px 12px',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)'
              }}>
                ⭐ <span style={{ fontWeight: '600' }}>{restaurant.rating}</span>
                <span style={{ opacity: 0.9, marginLeft: '5px' }}>
                  ({restaurant.review_count || 0} reviews)
                </span>
              </div>
              <div style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '6px 12px',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)',
                fontWeight: '600'
              }}>
                {restaurant.price}
              </div>
              {restaurant.categories?.map((cat, idx) => (
                <div 
                  key={idx}
                  style={{ 
                    backgroundColor: 'rgba(224, 119, 34, 0.8)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontWeight: '500'
                  }}
                >
                  {cat.title}
                </div>
              ))}
            </div>
          </div>
        </div>

        {}
        <div style={{ padding: '2rem' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem'
          }}>
            {}
            <div>
              {}
              <div style={{ 
                backgroundColor: '#f8f9fa',
                borderRadius: '15px',
                padding: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <h3 style={{ 
                  margin: '0 0 1rem 0',
                  color: '#333',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  📍 Contact Information
                </h3>
                
                {restaurant.location?.address1 && (
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start',
                    gap: '12px',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ 
                      backgroundColor: '#e07722',
                      color: 'white',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      📍
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', color: '#333' }}>
                        Address
                      </div>
                      <div style={{ color: '#555', lineHeight: '1.5' }}>
                        {restaurant.location.address1}<br />
                        {restaurant.location.city}, {restaurant.location.country}
                      </div>
                    </div>
                  </div>
                )}
                
                {restaurant.phone && (
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ 
                      backgroundColor: '#e07722',
                      color: 'white',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      📞
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', color: '#333' }}>
                        Phone
                      </div>
                      <a 
                        href={`tel:${restaurant.phone}`}
                        style={{ 
                          color: '#e07722',
                          textDecoration: 'none',
                          fontWeight: '500'
                        }}
                      >
                        {restaurant.phone}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {}
              {restaurant.hours?.[0]?.open && (
                <div style={{ 
                  backgroundColor: '#f8f9fa',
                  borderRadius: '15px',
                  padding: '1.5rem'
                }}>
                  <h3 style={{ 
                    margin: '0 0 1rem 0',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    🕒 Operating Hours
                  </h3>
                  <div>
                    {restaurant.hours[0].open.map((schedule, index) => (
                      <div 
                        key={index}
                        style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '10px 0',
                          borderBottom: index < restaurant.hours[0].open.length - 1 ? '1px solid #e0e0e0' : 'none'
                        }}
                      >
                        <span style={{ color: '#555', fontWeight: '500' }}>
                          {getDayName(schedule.day)}
                        </span>
                        <span style={{ fontWeight: '600', color: '#333' }}>
                          {formatTime(schedule.start)} - {formatTime(schedule.end)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {}
            <div>
              <div style={{ 
                backgroundColor: '#f8f9fa',
                borderRadius: '15px',
                padding: '1.5rem'
              }}>
                <h3 style={{ 
                  margin: '0 0 1rem 0',
                  color: '#333',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  ℹ️ About This Restaurant
                </h3>
                
                <div style={{ lineHeight: '1.6', color: '#555' }}>
                  <p>
                    {restaurant.name} is a {restaurant.categories?.[0]?.title?.toLowerCase()} restaurant 
                    located in {restaurant.location?.city || 'the city'}. 
                    {restaurant.rating >= 4.5 ? ' With excellent reviews,' : 
                     restaurant.rating >= 4.0 ? ' Highly rated by customers,' : 
                     ' Popular among locals,'} this establishment offers 
                    {restaurant.price?.length > 2 ? ' a premium dining experience' : ' great value for money'}.
                  </p>
                  
                  <div style={{ marginTop: '1.5rem' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>
                      What to Expect:
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                      <li>Rating: {restaurant.rating}/5 stars</li>
                      <li>Price Range: {restaurant.price}</li>
                      <li>Cuisine: {restaurant.categories?.map(c => c.title).join(', ')}</li>
                      {restaurant.review_count && (
                        <li>Based on {restaurant.review_count} customer reviews</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {}
              <div style={{ 
                display: 'flex', 
                gap: '1rem',
                marginTop: '1.5rem',
                flexWrap: 'wrap'
              }}>
                <button
                  className="btn"
                  style={{
                    flex: 1,
                    minWidth: '150px',
                    backgroundColor: '#e07722'
                  }}
                  onClick={() => window.open(`tel:${restaurant.phone}`)}
                >
                  📞 Call Now
                </button>
                
                <button
                  className="btn"
                  style={{
                    flex: 1,
                    minWidth: '150px',
                    backgroundColor: '#28a745'
                  }}
                  onClick={() => {
                    const address = `${restaurant.location?.address1}, ${restaurant.location?.city}`;
                    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`);
                  }}
                >
                  🗺️ Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
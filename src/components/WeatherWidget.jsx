import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { WiThermometer, WiHumidity, WiBarometer, WiStrongWind, WiSunrise, WiSunset } from 'react-icons/wi';
import { FaMapMarkerAlt, FaSyncAlt, FaEye } from 'react-icons/fa';

const WeatherWidget = ({ city = 'colombo' }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      
      setTimeout(() => {
        const mockWeather = {
          name: city,
          main: {
            temp: 28,
            feels_like: 30,
            temp_min: 26,
            temp_max: 32,
            humidity: 75,
            pressure: 1013
          },
          weather: [{
            main: 'Clear',
            description: 'Sunny',
            icon: '01d'
          }],
          wind: { speed: 5.5 },
          sys: {
            sunrise: Math.floor(Date.now() / 1000) - 3600 * 6,
            sunset: Math.floor(Date.now() / 1000) + 3600 * 6
          },
          visibility: 10000
        };
        setWeather(mockWeather);
        setLoading(false);
      }, 500);
      
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError('Using demo data');
      
      
      const fallbackWeather = {
        name: city,
        main: { temp: 28, feels_like: 30, humidity: 75, pressure: 1013 },
        weather: [{ description: 'Sunny', main: 'Clear' }],
        wind: { speed: 5.5 },
        sys: { sunrise: 1679896800, sunset: 1679940000 },
        visibility: 10000
      };
      
      setWeather(fallbackWeather);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div style={{
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '1.5rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '20px',
      padding: '1.5rem',
      color: 'white',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            padding: '10px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FaMapMarkerAlt size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{weather.name}</h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.9rem' }}>
              {weather.weather[0].description}
            </p>
          </div>
        </div>
        <button
          onClick={fetchWeather}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <FaSyncAlt size={18} />
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '3.5rem', fontWeight: '300', lineHeight: 1 }}>
          {Math.round(weather.main.temp)}°
        </div>
        <div style={{ fontSize: '1rem', opacity: 0.9 }}>
          Feels like {Math.round(weather.main.feels_like)}°C
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <WiHumidity size={24} />
          <div style={{ fontSize: '1.2rem', fontWeight: '600', margin: '5px 0' }}>
            {weather.main.humidity}%
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Humidity</div>
        </div>

        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <WiStrongWind size={24} />
          <div style={{ fontSize: '1.2rem', fontWeight: '600', margin: '5px 0' }}>
            {Math.round(weather.wind.speed)} km/h
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Wind</div>
        </div>

        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <WiBarometer size={24} />
          <div style={{ fontSize: '1.2rem', fontWeight: '600', margin: '5px 0' }}>
            {weather.main.pressure} hPa
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Pressure</div>
        </div>

        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <FaEye size={20} />
          <div style={{ fontSize: '1.2rem', fontWeight: '600', margin: '5px 0' }}>
            {Math.round(weather.visibility / 1000)} km
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Visibility</div>
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        paddingTop: '1rem',
        borderTop: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <WiSunrise size={24} />
          <div style={{ fontSize: '0.9rem', marginTop: '5px' }}>
            {formatTime(weather.sys.sunrise)}
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Sunrise</div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <WiSunset size={24} />
          <div style={{ fontSize: '0.9rem', marginTop: '5px' }}>
            {formatTime(weather.sys.sunset)}
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Sunset</div>
        </div>
      </div>

      {error && (
        <div style={{
          marginTop: '1rem',
          padding: '8px',
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: '10px',
          fontSize: '0.85rem',
          textAlign: 'center',
          opacity: 0.9
        }}>
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
import React, { useState } from 'react';
import { Cloud, Search, MapPin, Calendar } from 'lucide-react';
import ShinyText from './common/ShinyText';
import './styles/WeatherForecast.css';

const API_KEY = '9e066223c05c01e23b03a6cc27767bd0';

const WeatherForecast = () => {
  const [city, setCity] = useState('');
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchForecast = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      setForecast(data);
    } catch (err) {
      setError(err.message);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const groupForecastByDay = (forecastList) => {
    const grouped = {};
    
    forecastList.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });
    
    return Object.entries(grouped).slice(0, 5);
  };

  return (
    <div className="weather-project-container">
      <div className="glass-card weather-project-card">
        <div className="project-content">
          <div className="project-header">
            <h3 className="project-title">
              <ShinyText text="Weather Forecast Application" speed={3} />
            </h3>
          </div>
          
          <p className="project-description">
            <ShinyText text="Real-time weather forecast application that provides 5-day weather predictions for any city worldwide. Features responsive design and clean UI." speed={2} />
          </p>
          
          <div className="project-technologies">
            <span className="tech-tag">
              <ShinyText text="React" speed={1.5} />
            </span>
            <span className="tech-tag">
              <ShinyText text="OpenWeather API" speed={1.5} />
            </span>
            <span className="tech-tag">
              <ShinyText text="JavaScript" speed={1.5} />
            </span>
            <span className="tech-tag">
              <ShinyText text="CSS" speed={1.5} />
            </span>
          </div>
          
          <div className="weather-input-section">
            <input
              type="text"
              placeholder="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchForecast()}
              className="weather-city-input cursor-target"
            />
            <button onClick={fetchForecast} disabled={loading} className="weather-demo-btn cursor-target">
              <Search size={18} />
              <span>
                <ShinyText text={loading ? 'Loading...' : 'Get Forecast'} speed={2} />
              </span>
            </button>
          </div>

          {error && (
            <div className="weather-error">
              <ShinyText text={error} speed={2} />
            </div>
          )}
        </div>
      </div>

      {/* Weather Results - Project Cards Grid */}
      {forecast && (
        <div className="weather-results-grid">
          <div className="weather-city-card glass-card weather-project-card">
            <div className="project-content">
              <div className="project-header">
                <h3 className="project-title">
                  <ShinyText text={forecast.city.name} speed={3} />
                </h3>
                <div className="project-date">
                  <MapPin size={16} />
                  <span>
                    <ShinyText text={forecast.city.country} speed={2} />
                  </span>
                </div>
              </div>
              
              <p className="project-description">
                <ShinyText text="5-Day Weather Forecast" speed={2} />
              </p>
              
              <div className="project-technologies">
                <span className="tech-tag">
                  <ShinyText text="Live Data" speed={1.5} />
                </span>
                <span className="tech-tag">
                  <ShinyText text="Real-time" speed={1.5} />
                </span>
              </div>
            </div>
          </div>

          {groupForecastByDay(forecast.list).map(([date, items]) => (
            <div key={date} className="glass-card weather-project-card">
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">
                    <ShinyText 
                      text={new Date(date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                      speed={3}
                    />
                  </h3>
                  <div className="project-date">
                    <Cloud size={16} />
                    <span>
                      <ShinyText text="Forecast" speed={2} />
                    </span>
                  </div>
                </div>
                
                <div className="weather-forecasts">
                  {items.slice(0, 2).map((item, index) => (
                    <div key={index} className="weather-forecast-item">
                      <div className="forecast-time-temp">
                        <span className="forecast-time">
                          <ShinyText text={item.dt_txt.slice(11, 16)} speed={1.5} />
                        </span>
                        <span className="forecast-temp">
                          <ShinyText text={`${Math.round(item.main.temp)}°C`} speed={1.5} />
                        </span>
                      </div>
                      <img
                        src={`https://openweathermap.org/img/w/${item.weather[0].icon}.png`}
                        alt={item.weather.description}
                        className="weather-icon"
                        loading="lazy"
                      />
                      <span className="forecast-desc">
                        <ShinyText text={item.weather[0].description} speed={1.5} />
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="project-technologies">
                  <span className="tech-tag">
                    <ShinyText text={`${Math.round(items[0].main.humidity)}% Humidity`} speed={1.5} />
                  </span>
                  <span className="tech-tag">
                    <ShinyText text={`${Math.round(items[0].wind.speed)} m/s Wind`} speed={1.5} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherForecast;

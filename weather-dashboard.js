/**
 * Weather Dashboard - Main Application Logic
 */

class WeatherDashboard {
    constructor() {
        this.currentWeatherData = null;
        this.currentLocation = null;
        this.init();
    }

    /**
     * Initialize dashboard
     */
    init() {
        this.setupEventListeners();
        this.loadDefaultCity();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const locationBtn = document.getElementById('locationBtn');
        const cityInput = document.getElementById('cityInput');

        searchBtn.addEventListener('click', () => this.handleSearch());
        locationBtn.addEventListener('click', () => this.handleLocationSearch());
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // City suggestions
        cityInput.addEventListener('input', (e) => this.handleCitySuggestions(e.target.value));
    }

    /**
     * Load default city (São Paulo)
     */
    async loadDefaultCity() {
        try {
            await this.searchCity('São Paulo');
        } catch (error) {
            console.warn('Erro ao carregar cidade padrão:', error);
        }
    }

    /**
     * Handle search button click
     */
    async handleSearch() {
        const cityInput = document.getElementById('cityInput');
        const cityName = cityInput.value.trim();

        if (!cityName) {
            this.showError('Por favor, digite o nome de uma cidade');
            return;
        }

        await this.searchCity(cityName);
    }

    /**
     * Handle location button click
     */
    async handleLocationSearch() {
        try {
            this.showLoading(true);
            const weather = await weatherAPI.getWeatherByLocation();
            this.displayWeather(weather);
            
            // Update input with city name
            const cityName = await weatherAPI.getCityName(
                weather.latitude,
                weather.longitude
            );
            document.getElementById('cityInput').value = cityName;
        } catch (error) {
            this.showError(error.message || 'Erro ao obter localização');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Handle city suggestions
     */
    async handleCitySuggestions(query) {
        const suggestionsDiv = document.getElementById('suggestions');

        if (!query || query.trim().length < 2) {
            suggestionsDiv.classList.remove('active');
            return;
        }

        try {
            const cities = await weatherAPI.searchCities(query);

            if (cities.length === 0) {
                suggestionsDiv.classList.remove('active');
                return;
            }

            suggestionsDiv.innerHTML = '';
            cities.forEach(city => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                div.textContent = city.fullName;
                div.addEventListener('click', () => {
                    document.getElementById('cityInput').value = city.fullName;
                    this.searchCityCoordinates(city.latitude, city.longitude);
                    suggestionsDiv.classList.remove('active');
                });
                suggestionsDiv.appendChild(div);
            });

            suggestionsDiv.classList.add('active');
        } catch (error) {
            console.error('Erro nas sugestões:', error);
        }
    }

    /**
     * Search for city weather
     */
    async searchCity(cityName) {
        try {
            this.showLoading(true);
            this.clearError();

            const coordinates = await weatherAPI.getCoordinates(cityName);
            await this.searchCityCoordinates(coordinates.latitude, coordinates.longitude);
        } catch (error) {
            this.showError(error.message || 'Cidade não encontrada');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Search weather by coordinates
     */
    async searchCityCoordinates(latitude, longitude) {
        try {
            this.showLoading(true);
            const weather = await weatherAPI.getWeather(latitude, longitude);
            this.displayWeather(weather);
        } catch (error) {
            this.showError(error.message || 'Erro ao buscar dados de tempo');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Display weather data
     */
    displayWeather(weatherData) {
        this.currentWeatherData = weatherData;

        // Hide error and suggestions
        this.clearError();
        document.getElementById('suggestions').classList.remove('active');

        // Display current weather
        this.displayCurrentWeather(weatherData);

        // Display 5-day forecast
        this.displayForecast(weatherData);

        // Display hourly forecast
        this.displayHourlyForecast(weatherData);

        // Update last update time
        this.updateLastUpdateTime();
    }

    /**
     * Display current weather
     */
    displayCurrentWeather(weatherData) {
        const current = weatherData.current;
        const timezone = weatherData.timezone;

        const weatherDesc = weatherAPI.getWeatherDescription(current.weather_code);
        const weatherIcon = weatherAPI.getWeatherIcon(current.weather_code);

        // Update elements
        document.getElementById('cityName').textContent = 
            `📍 ${document.getElementById('cityInput').value || 'Local'}`;
        document.getElementById('weatherDescription').textContent = weatherDesc.description;
        document.getElementById('temperature').textContent = Math.round(current.temperature_2m);
        document.getElementById('weatherIcon').src = weatherIcon;
        document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
        document.getElementById('windSpeed').textContent = `${Math.round(current.wind_speed_10m)} km/h`;
        document.getElementById('pressure').textContent = `${Math.round(current.pressure_msl)} hPa`;
        document.getElementById('visibility').textContent = `${Math.round(current.visibility / 1000)} km`;
        document.getElementById('feelsLike').textContent = `${Math.round(current.apparent_temperature)}°C`;
        document.getElementById('rainChance').textContent = `${current.precipitation || 0}mm`;

        // Show current weather section
        document.getElementById('currentWeather').style.display = 'block';
    }

    /**
     * Display 5-day forecast
     */
    displayForecast(weatherData) {
        const daily = weatherData.daily;
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '';

        for (let i = 0; i < daily.time.length; i++) {
            const date = new Date(daily.time[i]);
            const isToday = i === 0;
            const isTomorrow = i === 1;

            let dateText = date.toLocaleDateString('pt-BR', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });

            if (isToday) dateText = 'Hoje';
            if (isTomorrow) dateText = 'Amanhã';

            const weatherDesc = weatherAPI.getWeatherDescription(daily.weather_code[i]);
            const icon = weatherAPI.getWeatherIcon(daily.weather_code[i], true);

            const forecastItem = document.createElement('div');
            forecastItem.className = 'forecast-item';
            forecastItem.innerHTML = `
                <div class="forecast-date">${dateText}</div>
                <div class="forecast-icon">
                    <img src="${icon}" alt="${weatherDesc.description}">
                </div>
                <div class="forecast-temp">
                    <span class="temp-max">${Math.round(daily.temperature_2m_max[i])}°</span>
                    <span class="temp-min">${Math.round(daily.temperature_2m_min[i])}°</span>
                </div>
                <div class="forecast-description">${weatherDesc.description}</div>
                <div class="forecast-rainfall">🌧️ ${Math.round(daily.precipitation_sum[i] * 10) / 10}mm</div>
            `;

            forecastContainer.appendChild(forecastItem);
        }

        document.getElementById('forecastSection').style.display = 'block';
    }

    /**
     * Display hourly forecast for next 24 hours
     */
    displayHourlyForecast(weatherData) {
        const hourly = weatherData.hourly;
        const hourlyContainer = document.getElementById('hourlyContainer');
        hourlyContainer.innerHTML = '';

        // Get current hour
        const now = new Date();
        const currentHour = now.getHours();
        const currentDay = now.getDate();

        // Display next 24 hours
        for (let i = 0; i < 24; i++) {
            const time = new Date(hourly.time[i]);
            const hour = time.getHours();
            const day = time.getDate();

            const timeText = `${String(hour).padStart(2, '0')}:00`;
            const weatherDesc = weatherAPI.getWeatherDescription(hourly.weather_code[i]);
            const icon = weatherAPI.getWeatherIcon(hourly.weather_code[i], hour >= 6 && hour < 18);
            const temp = Math.round(hourly.temperature_2m[i]);
            const rain = hourly.precipitation_probability[i];

            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item';
            hourlyItem.innerHTML = `
                <div class="hourly-time">${timeText}</div>
                <div class="hourly-icon">
                    <img src="${icon}" alt="${weatherDesc.description}">
                </div>
                <div class="hourly-temp">${temp}°C</div>
                <div class="hourly-rain">💧 ${rain}%</div>
            `;

            hourlyContainer.appendChild(hourlyItem);
        }

        document.getElementById('hourlySection').style.display = 'block';
    }

    /**
     * Show loading spinner
     */
    showLoading(show) {
        document.getElementById('loadingSpinner').style.display = show ? 'block' : 'none';
    }

    /**
     * Show error message
     */
    showError(message) {
        const errorDiv = document.getElementById('errorMessage');
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        errorDiv.style.display = 'block';
    }

    /**
     * Clear error message
     */
    clearError() {
        document.getElementById('errorMessage').style.display = 'none';
    }

    /**
     * Update last update time
     */
    updateLastUpdateTime() {
        const now = new Date();
        const timeText = now.toLocaleTimeString('pt-BR');
        document.getElementById('lastUpdate').textContent = timeText;
    }
}

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new WeatherDashboard();
});

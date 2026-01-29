// Adapter Pattern: API Wrapper
// Converts the interface of a class into another interface clients expect

// Third-party weather API (incompatible interface)
class WeatherAPI {
  getTempInFahrenheit(city: string): number {
    // Simulate API call
    return 75;
  }

  getHumidityPercent(city: string): number {
    return 65;
  }

  getWindSpeedMPH(city: string): number {
    return 12;
  }
}

// Our application expects this interface (Celsius, km/h)
interface WeatherService {
  getTemperature(city: string): number; // In Celsius
  getHumidity(city: string): number;
  getWindSpeed(city: string): number; // In km/h
}

// Adapter
class WeatherAPIAdapter implements WeatherService {
  private api: WeatherAPI;

  constructor() {
    this.api = new WeatherAPI();
  }

  getTemperature(city: string): number {
    const fahrenheit = this.api.getTempInFahrenheit(city);
    const celsius = ((fahrenheit - 32) * 5) / 9;
    return Math.round(celsius * 10) / 10;
  }

  getHumidity(city: string): number {
    return this.api.getHumidityPercent(city);
  }

  getWindSpeed(city: string): number {
    const mph = this.api.getWindSpeedMPH(city);
    const kmh = mph * 1.60934;
    return Math.round(kmh * 10) / 10;
  }
}

// Usage
export function runAdapterExample() {
  console.log('=== Adapter Pattern: API Wrapper ===\n');

  const weatherService: WeatherService = new WeatherAPIAdapter();

  const city = 'New York';
  console.log(`Weather in ${city}:`);
  console.log(`🌡️ Temperature: ${weatherService.getTemperature(city)}°C`);
  console.log(`💧 Humidity: ${weatherService.getHumidity(city)}%`);
  console.log(`💨 Wind Speed: ${weatherService.getWindSpeed(city)} km/h`);

  console.log('\n');
}

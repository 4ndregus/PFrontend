// datos para el frontend para mostrar el clima
export interface WeatherData {
  city: string;
  temperature: number; // en grados celsius
  humidity: number; // porcentaje
  description: string;
}

// respuesta simplificada de openweathermap
export interface OpenWeatherResponse {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
  cod: number | string;
  message?: string;
}

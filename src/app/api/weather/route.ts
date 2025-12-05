import { NextRequest, NextResponse } from "next/server";
import type { OpenWeatherResponse, WeatherData } from "@/types/weather";

const API_KEY = process.env.OPENWEATHER_API_KEY;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city");

  // valida que venga el parámetro city
  if (!city) {
    return NextResponse.json(
      { error: "El parámetro 'city' es obligatorio." },
      { status: 400 }
    );
  }

  // valida que exista la api key en variables de entorno
  if (!API_KEY) {
    return NextResponse.json(
      {
        error:
          "Error de configuración del servidor: falta la API key de OpenWeather.",
      },
      { status: 500 }
    );
  }

  try {
    // llama a la api de openweathermap con ciudad, api key, unidades métricas y que sea en español
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${API_KEY}&units=metric&lang=es`
    );

    // intenta leer el json de la respuesta
    const raw = (await res.json()) as Partial<OpenWeatherResponse> & {
      message?: string;
    };

    // si la respuesta no fue ok, mapea errores a mensajes más claros
    if (!res.ok) {
      let message = "No se pudo obtener el clima.";

      if (res.status === 404) {
        message =
          "No se encontró la ciudad. Verifica el nombre e intenta de nuevo.";
      } else if (res.status === 401) {
        message =
          "Error de autenticación con el proveedor de clima. Contacta al administrador.";
      } else if (res.status === 429) {
        message =
          "Se ha excedido el límite de peticiones al servicio de clima. Intenta más tarde.";
      } else if (raw.message) {
        message = raw.message;
      }

      return NextResponse.json({ error: message }, { status: res.status });
    }

    // acá la respuesta es exitosa y se adapta al tipo interno
    const data = raw as OpenWeatherResponse;

    const weather: WeatherData = {
      city: data.name,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      description: data.weather[0]?.description ?? "Sin descripción",
    };

    // devuelve datos del clima
    return NextResponse.json(weather);
  } catch (error) {
    // capturas de error
    console.error(error);
    return NextResponse.json(
      {
        error:
          "Ocurrió un error inesperado al consultar el clima. Intenta de nuevo más tarde.",
      },
      { status: 500 }
    );
  }
}

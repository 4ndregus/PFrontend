"use client";

import { useState } from "react";
import type { WeatherData } from "@/types/weather";

export default function HomePage() {
  // estados
  // texto de la ciudad
  const [city, setCity] = useState<string>("");
  // info de clima cuando se obtiene
  const [weather, setWeather] = useState<WeatherData | null>(null);
  // errores mensajes
  const [error, setError] = useState<string | null>(null);
  // mostrar si se está cargando la búsqueda
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSearch = async () => {
    const trimmedCity = city.trim();

    // validar campo vacío
    if (!trimmedCity) {
      setError("Ingresa el nombre de una ciudad.");
      setWeather(null);
      return;
    }

    // resetea estados antes de llamar a la api
    setIsLoading(true);
    setError(null);
    setWeather(null);

    try {
      // llama a la api interna de next que dentro se consume a openweathermap
      const res = await fetch(`/api/weather?city=${encodeURIComponent(trimmedCity)}`);

      let payload: unknown;

      try {
        payload = await res.json();
      } catch {
        payload = null;
      }

      // si la respuesta no fue ok, muestra el error del servidor si existe
      if (!res.ok) {
        const serverError =
          payload && typeof payload === "object" && "error" in payload
            ? (payload as { error: string }).error
            : "No se pudo obtener el clima.";

        setError(serverError);
        return;
      }

      // si fue ok interpreta el json como WeatherData
      const data = payload as WeatherData;
      setWeather(data);
    } catch {
      setError("Error de red. Verifica tu conexión e intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  // para busacar con enter
  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === "Enter") {
      void handleSearch();
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-lg px-6 py-8">
          <h1 className="text-3xl font-semibold text-slate-900 text-center mb-2">
            Aplicación de Clima
          </h1>
          <p className="text-sm text-slate-500 text-center mb-6">
            Ingresa una ciudad para ver el clima actual.
          </p>

          <div className="flex gap-3 mb-4">
            <input
              type="text"
              placeholder="Ejemplo: Guatemala,GT"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="Nombre de la ciudad"
            />

            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="px-4 py-2 rounded-lg bg-[#00b6f9] hover:bg-[#00a5e0] text-white text-sm font-medium cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "Buscando..." : "Buscar"}
            </button>
          </div>

          {error && (
            <div
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
              role="alert"
            >
              {error}
            </div>
          )}

          {weather && (
            <section
              aria-label="Información del clima"
              className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4"
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                {weather.city}
              </h2>

              <div className="flex flex-col gap-1 text-sm text-slate-700">
                <p>
                  <span className="font-medium">Temperatura:</span>{" "}
                  {Math.round(weather.temperature)} °C
                </p>
                <p>
                  <span className="font-medium">Humedad:</span>{" "}
                  {weather.humidity} %
                </p>
                <p className="capitalize">
                  <span className="font-medium">Descripción:</span>{" "}
                  {weather.description}
                </p>
              </div>
            </section>
          )}

          {!weather && !error && !isLoading && (
            <p className="mt-2 text-xs text-slate-400 text-center">
              Ejemplos: <span className="font-medium">Guatemala,GT</span>,{" "}
              <span className="font-medium">Madrid,ES</span>,{" "}
              <span className="font-medium">New York,US</span>.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

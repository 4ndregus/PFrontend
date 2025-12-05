import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import HomePage from "./page";

const mockFetch = jest.fn();

// se sobreescribe fetch global por un mock para controlar las respuestas
global.fetch = mockFetch as unknown as typeof fetch;

describe("HomePage - Aplicación de Clima", () => {
  beforeEach(() => {
    // reinicia el mock antes de cada prueba
    mockFetch.mockReset();
  });

  it("muestra la información del clima después de una búsqueda exitosa", async () => {
    // configura el mock para devolver una respuesta exitosa
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        city: "Guatemala City",
        temperature: 16.28,
        humidity: 92,
        description: "nubes",
      }),
    } as Response);

    render(<HomePage />);

    const input = screen.getByLabelText("Nombre de la ciudad");
    const button = screen.getByRole("button", { name: /buscar/i });

    fireEvent.change(input, { target: { value: "Guatemala,GT" } });
    fireEvent.click(button);

    await waitFor(() => {
      // verifica que se muestren los elementos principales del resultado
      expect(screen.getByText("Guatemala City")).toBeInTheDocument();
      expect(screen.getByText(/Temperatura:/i)).toBeInTheDocument();
      expect(screen.getByText(/Humedad:/i)).toBeInTheDocument();
      expect(screen.getByText(/Descripción:/i)).toBeInTheDocument();
    });
  });

  it("muestra un mensaje de error cuando la ciudad es inválida", async () => {
    // mock para respuesta con error desde la api
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({
        error:
          "No se encontró la ciudad. Verifica el nombre e intenta de nuevo.",
      }),
    } as Response);

    render(<HomePage />);

    const input = screen.getByLabelText("Nombre de la ciudad");
    const button = screen.getByRole("button", { name: /buscar/i });

    fireEvent.change(input, { target: { value: "CiudadInventada,XX" } });
    fireEvent.click(button);

    await waitFor(() => {
      // verifica que se muestra el mensaje de error
      expect(
        screen.getByText(/No se encontró la ciudad/i)
      ).toBeInTheDocument();
    });
  });

  it("el campo de entrada y el botón funcionan correctamente", async () => {
    // mock para respuesta exitosa con otra ciudad
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        city: "Madrid",
        temperature: 20,
        humidity: 50,
        description: "despejado",
      }),
    } as Response);

    render(<HomePage />);

    const input = screen.getByLabelText("Nombre de la ciudad");
    const button = screen.getByRole("button", { name: /buscar/i });

    fireEvent.change(input, { target: { value: "Madrid,ES" } });
    expect(input).toHaveValue("Madrid,ES");

    fireEvent.click(button);

    await waitFor(() => {
      // verifica que se llamó fetch y se mostró el resultado
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Madrid")).toBeInTheDocument();
    });
  });

  it("muestra error si se intenta buscar sin ingresar ciudad", async () => {
    render(<HomePage />);

    const button = screen.getByRole("button", { name: /buscar/i });
    fireEvent.click(button);

    await waitFor(() => {
      // valida el mensaje de error cuando el input está vacío
      expect(
        screen.getByText(/Ingresa el nombre de una ciudad/i)
      ).toBeInTheDocument();
    });
  });

  it("permite buscar presionando la tecla enter en el campo de texto", async () => {
    // mock para respuesta exitosa usando enter
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        city: "Buenos Aires",
        temperature: 22,
        humidity: 55,
        description: "algo de nubes",
      }),
    } as Response);

    render(<HomePage />);

    const input = screen.getByLabelText("Nombre de la ciudad");

    fireEvent.change(input, { target: { value: "Buenos Aires,AR" } });

    fireEvent.keyDown(input, {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    });

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
    });
  });
});

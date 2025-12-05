# PFrontend – Prueba de conocimiento Frontend Web

Aplicación de clima construida con **Next.js**, **TypeScript**, **Tailwind CSS**, **Jest** y **React Testing Library**.  
Permite consultar el clima actual de una ciudad usando la API pública de **OpenWeatherMap**.

---

## Configuración del entorno

### Requisitos previos

- Node.js 18 o superior
- npm

### Instalación

npm install

---

## Variables de entorno

La aplicación utiliza una variable de entorno para consumir la API de clima:

OPENWEATHER_API_KEY=api_key_de_openweather

Para la evaluación de la prueba se proporcionará ya el archivo `.env.local` listo para usar en la raíz del proyecto.

---

## Ejecución de la aplicación

Con las dependencias instaladas y el archivo `.env.local` configurado:

Ejecutar: `npm run dev` para iniciar el servidor de desarrollo de next.js.

La aplicación por defecto estará disponible en: http://localhost:3000

Flujo sugerido para probar manualmente:

1. Abrir `http://localhost:3000`.
2. Ingresar una ciudad en el input (por ejemplo: `Guatemala,GT`, `Madrid,ES`, `New York,US`).
3. Presionar el botón **Buscar** o la tecla **Enter**.
4. Verificar que se muestre:
   - Ciudad
   - Temperatura (°C)
   - Humedad (%)
   - Descripción

Casos adicionales que se pueden probar:

- Input vacío → debe mostrar un mensaje de validación.
- Ciudad no válida → debe mostrar un mensaje indicando que no se encontró la ciudad.

---

## Pruebas automatizadas

### Ejecución de pruebas

Para ejecutar todas las pruebas unitarias:

`npm test`

### Reportes de cobertura

Para ejecutar las pruebas y ver el reporte de cobertura:

`npm test -- --coverage`

---

## Cobertura

La configuración de Jest exige un mínimo de **80%** de cobertura global.

- Archivo de configuración: `jest.config.mjs`
- Archivo cubierto para coverage: `src/app/page.tsx`

Todas las pruebas alcanzan aproximadamente:

- **Statements:** ~93.75%
- **Branches:** ~88.88%
- **Functions:** 100%
- **Lines:** ~93.75%

---

## Pruebas implementadas

Archivo de pruebas: `src/app/page.test.tsx`.

Las pruebas se centran en la página principal de la aplicación y utilizan mocks de `fetch` para no depender de la API real.

Pruebas implementadas:

1. **Búsqueda exitosa de clima**  
   Simula una respuesta correcta desde la API interna y verifica que se muestren ciudad, temperatura, humedad y descripción.

2. **Ciudad inválida**  
   Simula una respuesta con error desde la API interna y verifica que el mensaje de error se muestre al usuario.

3. **Campo de entrada y botón**  
   Verifica que el input actualice su valor cuando el usuario escribe y que al hacer clic en el botón se invoque `fetch` y se muestre el resultado esperado.

4. **Búsqueda con campo vacío**  
   Intenta disparar la búsqueda sin escribir ninguna ciudad y verifica que se muestre un mensaje de validación indicando que se debe ingresar el nombre de una ciudad.

5. **Búsqueda mediante tecla Enter**  
   Simula escribir una ciudad en el input, presionar la tecla Enter y verifica que se invoque `fetch` y que se muestre la información de la ciudad en pantalla.

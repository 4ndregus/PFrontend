import nextJest from "next/jest.js";

// crea una config base de jest adaptada para next
const createJestConfig = nextJest({
  dir: "./",
});

/** @type {import("jest").Config} */
const customJestConfig = {
  // usa jsdom para simular el navegador en las pruebas
  testEnvironment: "jest-environment-jsdom",
  // configuración extra para testing library
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  // activa el cálculo de coverage
  collectCoverage: true,
  // solo se mide cobertura sobre la página principal
  collectCoverageFrom: ["src/app/page.tsx"],
  // ignorar rutas de api y node_modules
  coveragePathIgnorePatterns: ["/node_modules/", "app/api/"],
  // para exigir al menos 80% de cobertura global
  coverageThreshold: {
    global: {
      lines: 80,
      statements: 80,
      branches: 80,
      functions: 80,
    },
  },
};

export default createJestConfig(customJestConfig);

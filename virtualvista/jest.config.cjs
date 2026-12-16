/** @type {import('jest').Config} */
module.exports = {
  // Use jsdom to simulate the browser environment
  testEnvironment: "jest-environment-jsdom",

  // Setup files that run after the test framework is installed in each suite
  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.js"],

  // Transform JS/JSX files with Babel
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest"
  },

  // Stub out CSS and static asset imports
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(svg|png|jpg|jpeg|gif|webp|ico)$": "<rootDir>/src/test/__mocks__/fileMock.cjs"
  },

  // Extensions Jest resolves
  moduleFileExtensions: ["js", "jsx", "ts", "tsx", "json", "node"],

  // Where to find test files
  testMatch: ["<rootDir>/src/test/**/*.test.[jt]s?(x)"],

  // Coverage settings
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/test/**",
    "!src/**/*.d.ts"
  ],
  coverageReporters: ["text", "lcov", "html"],
  coverageDirectory: "coverage"
};

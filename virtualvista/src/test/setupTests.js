// Polyfill TextEncoder / TextDecoder for jsdom + react-router-dom compatibility
const { TextEncoder, TextDecoder } = require("util");
if (!globalThis.TextEncoder) {
  globalThis.TextEncoder = TextEncoder;
}
if (!globalThis.TextDecoder) {
  globalThis.TextDecoder = TextDecoder;
}

// Import jest-dom matchers (toBeInTheDocument, toHaveValue, etc.)
require("@testing-library/jest-dom");

// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Mock axios to avoid ESM parsing issues in Jest (CRA uses CommonJS in tests)
jest.mock('axios', () => {
  const mockResponse = Promise.resolve({ data: [] });
  const mockAxios = {
    create: () => mockAxios,
    get: jest.fn(() => mockResponse),
    post: jest.fn(() => mockResponse),
    put: jest.fn(() => mockResponse),
    delete: jest.fn(() => mockResponse),
    interceptors: {
      request: { use: jest.fn(), eject: jest.fn() },
      response: { use: jest.fn(), eject: jest.fn() },
    },
  };
  return { __esModule: true, default: mockAxios, ...mockAxios };
});

// Polyfill TextEncoder/TextDecoder for libs (e.g., jsPDF) in Jest/node
const { TextEncoder, TextDecoder } = require('util');
if (!global.TextEncoder) global.TextEncoder = TextEncoder;
if (!global.TextDecoder) global.TextDecoder = TextDecoder;

// Mock heavy browser-only libs used in payroll exports
jest.mock('jspdf', () => {
  return jest.fn().mockImplementation(() => ({
    addImage: jest.fn(),
    text: jest.fn(),
    save: jest.fn(),
    setFontSize: jest.fn(),
  }));
});

jest.mock('html2canvas', () => {
  return jest.fn().mockResolvedValue({
    toDataURL: () => '',
  });
});

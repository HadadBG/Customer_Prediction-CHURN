module.exports = {
    testEnvironment: 'jsdom',

    transform: {
        '^.+\\.[tj]sx?$': 'babel-jest'
    },

    setupFilesAfterEnv: [
        '<rootDir>/test/setup.ts'
    ],

    clearMocks: true,

    testMatch: [
        '**/?(*.)+(spec|test).[tj]s?(x)'
    ],

    moduleNameMapper: {
        "^\\./vite-env$": "<rootDir>/test/mocks/vite-env.ts",
        "\\.(css|less|scss|sass)$": "<rootDir>/test/styleMock.js",
    },

    // Coverage configuration
    collectCoverage: true,

    collectCoverageFrom: [
        '<rootDir>/src/**/*.{js,jsx,ts,tsx}',
        '!<rootDir>/src/**/*.d.ts',
        '!<rootDir>/src/**/*.test.{js,jsx,ts,tsx}',
        '!<rootDir>/src/**/*.spec.{js,jsx,ts,tsx}',
    ],

    coverageDirectory: 'coverage',
coveragePathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/src/main\\.tsx$",
    "<rootDir>/src/vite-env\\.ts$",
],
   coverageReporters: [
  "text",
  "lcov",
  "json-summary"
],

    // Quality Gate: minimum 80%
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
};
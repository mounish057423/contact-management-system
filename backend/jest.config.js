export default {
  testEnvironment: 'node',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/config/**',
    '!src/utils/**'
  ],
  testMatch: [
    '**/__tests__/**/*.js'
  ],
  transform: {}
};

/** @type {import('jest').Config} */
export default {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testRegex: '.spec.ts$',
  extensionsToTreatAsEsm: ['.ts'],
  // ソースは ESM の決まりどおり相対 import に `.js` を付けている。テストでは `.ts` を直接読むので拡張子を外して解決する
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.ts$': ['ts-jest', { useESM: true }],
  },
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
};

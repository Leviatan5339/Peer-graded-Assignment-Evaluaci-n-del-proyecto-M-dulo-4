// Karma + Jasmine + karma-junit-reporter. Ejecutar: npx karma start karma.conf.js --single-run
// Al terminar se genera test-results/junit.xml
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-junit-reporter'),
      require('karma-esbuild'),
    ],
    files: [{ pattern: 'src/app/state/**/*.spec.ts', watched: false }],
    preprocessors: { 'src/app/state/**/*.spec.ts': ['esbuild'] },
    esbuild: { target: 'es2022' },
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'test-results',
      outputFile: 'junit.xml',
      useBrowserName: false,
    },
    browsers: ['ChromeHeadlessSinSandbox'],
    customLaunchers: {
      ChromeHeadlessSinSandbox: { base: 'ChromeHeadless', flags: ['--no-sandbox'] },
    },
    singleRun: true,
    restartOnFileChange: false,
  })
}
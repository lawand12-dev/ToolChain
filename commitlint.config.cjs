module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'header-max-length': [2, 'always', 72],
    'body-max-line-length': [2, 'always', 72],
    'footer-max-line-length': [2, 'always', 72],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'docs', 'test', 'chore', 'perf', 'ci']
    ],
    'scope-enum': [
      2,
      'always',
      [
        'catalog-web',
        'mcp-server',
        'catalog-cli',
        'catalog-core',
        'catalog-schema',
        'catalog-store-sqlite',
        'catalog-ui',
        'source-adapters',
        'docs',
        'data',
        'evals',
        'generated',
        'migrations',
        'site-data',
        'skills',
        '*'
      ]
    ]
  }
};

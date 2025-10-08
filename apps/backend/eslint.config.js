import nodeConfig from '@repo/eslint-config/node.js';

export default [
    {
        ignores: ['dist', 'node_modules'],
    },
    ...nodeConfig,
];

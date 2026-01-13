// @ts-check
import eslint from '@eslint/js'
import { error } from 'console'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
    // GLOBAL IGNORES
    {
        ignores: [
            'dist/**',
            'node_modules/**',
            'eslint.config.mjs',
            'dist',
            'node_modules',
            'app.spec.ts',
            'jest.config.js',
            'tsconfig.json',
        ],
    },
    // Base JS rules
    eslint.configs.recommended,
    // TypeScript rules (type-aware)
    tseslint.configs.recommendedTypeChecked,
    // Project service config
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                allowDefaultProject: true,
            },
        },
        rules: {
            // 'no-console': 'off',
            'dot-notation': 'error',
        },
    },
)

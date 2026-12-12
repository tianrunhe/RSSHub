import { execFileSync } from 'node:child_process';

import { describe, expect, it } from 'vitest';

describe('vercel config', () => {
    it('bundles sanitize-html for ESM-only transitive dependencies', async () => {
        const { default: config } = await import('../tsdown-vercel.config');

        expect(config).toMatchObject({
            deps: {
                alwaysBundle: ['sanitize-html', /^entities(?:\/|$)/],
            },
        });
    });

    it('generates request headers when require(ESM) is disabled', () => {
        const userAgent = execFileSync(
            process.execPath,
            ['--no-require-module', '--input-type=module', '--eval', `import { generateHeaders } from './lib/utils/header-generator.ts'; process.stdout.write(generateHeaders()['user-agent']);`],
            { encoding: 'utf8' }
        );

        expect(userAgent).not.toBe('');
    });
});

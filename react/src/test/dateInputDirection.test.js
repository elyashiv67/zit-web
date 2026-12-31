import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';

// jsdom doesn't lay out native date fields, so this guards the CSS itself.
// Chrome in Hebrew forces its inner date fields to RTL, whatever `direction` the input has. As a flexbox they
// are then laid out backwards: 11:02:00 looks like 00:02:11, and 31/12/2026 like 2026/12/31.
describe('date and time inputs in a Hebrew browser', () => {
    const css = fs.readFileSync(path.join(import.meta.dirname, '../index.css'), 'utf8');
    const flexRules = [...css.matchAll(/([^{}]*::-webkit-datetime-edit-fields-wrapper)\s*\{([^}]*)\}/g)]
        .map(m => m[2]).filter(body => /display:\s*flex/.test(body));

    it('the flex wrapper around the date fields is explicitly LTR', () => {
        expect(flexRules.length).toBeGreaterThan(0);
        flexRules.forEach(body => expect(body).toMatch(/direction:\s*ltr/));
    });
});

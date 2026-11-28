/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

// The résumé is one tall page; a trailing blank page means the page height was cut short.
describe('generated resume.pdf', () => {
  it('has exactly one page', () => {
    const pdf = fs.readFileSync(path.resolve(__dirname, '../../public/resume.pdf'), 'latin1');
    const pages = pdf.match(/\/Type\s*\/Page(?!s)/g) ?? [];
    expect(pages.length).toBe(1);
  });
});

const MarkdownConverter = require('../src/converter');
const fs = require('fs');
const path = require('path');

describe('MarkdownConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new MarkdownConverter();
    });

    test('converts headers correctly', () => {
        const markdown = '# Header 1\n## Header 2\n### Header 3';
        const result = converter.convert(markdown);

        expect(result).toContain('<h1>Header 1</h1>');
        expect(result).toContain('<h2>Header 2</h2>');
        expect(result).toContain('<h3>Header 3</h3>');
    });

    test('converts bold and italic text', () => {
        const markdown = 'This is **bold** and *italic* text';
        const result = converter.convert(markdown);

        expect(result).toContain('<strong>bold</strong>');
        expect(result).toContain('<em>italic</em>');
    });

    test('converts inline code', () => {
        const markdown = 'Use `console.log()` for debugging';
        const result = converter.convert(markdown);

        expect(result).toContain('<code>console.log()</code>');
    });

    test('converts links', () => {
        const markdown = '[Google](https://google.com)';
        const result = converter.convert(markdown);

        expect(result).toContain('<a href="https://google.com">Google</a>');
    });

    test('converts images', () => {
        const markdown = '![Alt text](image.jpg)';
        const result = converter.convert(markdown);

        expect(result).toContain('<img src="image.jpg" alt="Alt text" />');
    });

    test('handles empty input', () => {
        const result = converter.convert('');
        expect(result).toBe('<p></p>');
    });

    test('handles complex markdown', () => {
        const markdown = `# Title

This is a paragraph with **bold** and *italic* text.

## Subtitle

Here's a [link](https://example.com) and some \`code\`.`;

        const result = converter.convert(markdown);

        expect(result).toContain('<h1>Title</h1>');
        expect(result).toContain('<h2>Subtitle</h2>');
        expect(result).toContain('<strong>bold</strong>');
        expect(result).toContain('<em>italic</em>');
        expect(result).toContain('<a href="https://example.com">link</a>');
        expect(result).toContain('<code>code</code>');
    });
});
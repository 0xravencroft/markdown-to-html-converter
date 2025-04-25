const HtmlTemplate = require('../src/template');

describe('HtmlTemplate', () => {
    let template;

    beforeEach(() => {
        template = new HtmlTemplate();
    });

    test('wraps content in valid HTML', () => {
        const content = '<h1>Test</h1>';
        const result = template.wrap(content);

        expect(result).toContain('<!DOCTYPE html>');
        expect(result).toContain('<html lang="en">');
        expect(result).toContain('<head>');
        expect(result).toContain('<body>');
        expect(result).toContain(content);
    });

    test('uses custom title', () => {
        const content = '<h1>Test</h1>';
        const result = template.wrap(content, { title: 'Custom Title' });

        expect(result).toContain('<title>Custom Title</title>');
    });

    test('includes default styles', () => {
        const content = '<h1>Test</h1>';
        const result = template.wrap(content);

        expect(result).toContain('<style>');
        expect(result).toContain('font-family');
        expect(result).toContain('line-height');
    });

    test('allows custom styles', () => {
        const content = '<h1>Test</h1>';
        const customStyles = 'body { background: red; }';
        const result = template.wrap(content, { styles: customStyles });

        expect(result).toContain(customStyles);
    });

    test('constructor accepts custom options', () => {
        const customTemplate = new HtmlTemplate({
            title: 'Default Title',
            styles: 'custom { color: blue; }'
        });

        const result = customTemplate.wrap('<p>Test</p>');

        expect(result).toContain('<title>Default Title</title>');
        expect(result).toContain('custom { color: blue; }');
    });
});
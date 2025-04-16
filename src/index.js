const MarkdownConverter = require('./converter');

function main() {
    const converter = new MarkdownConverter();

    // Simple test
    const testMarkdown = `# Hello World

This is a **bold** text and this is *italic*.

Here's a [link](https://example.com) and some \`code\`.

## Features

- Easy to use
- Fast conversion
- Clean output`;

    console.log('Testing markdown converter...');
    console.log(converter.convert(testMarkdown));
}

if (require.main === module) {
    main();
}

module.exports = { MarkdownConverter };
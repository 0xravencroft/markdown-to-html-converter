# Markdown to HTML Converter

A simple command-line tool to convert markdown files to clean, styled HTML.

## Installation

```bash
npm install
```

## Usage

### Command Line

```bash
# Convert a markdown file
./bin/md2html.js input.md

# Specify output file
./bin/md2html.js input.md -o output.html

# Custom title
./bin/md2html.js input.md -t "My Document"

# No styling
./bin/md2html.js input.md --no-style
```

### Programmatic

```javascript
const MarkdownConverter = require('./src/converter');

const converter = new MarkdownConverter();
const html = converter.convertFile('input.md', 'output.html');
```

## Features

- Headers (H1-H6)
- Bold and italic text
- Inline code
- Links and images
- Clean, responsive styling
- Command-line interface

## Examples

Input markdown:
```markdown
# Hello World

This is **bold** and *italic* text.

[Link to example](https://example.com)
```

Generates clean HTML with CSS styling.
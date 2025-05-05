# Markdown to HTML Converter

A lightweight command-line tool that converts markdown files to beautiful, styled HTML with multiple theme options.

## Installation

```bash
npm install
```

## Usage

### Command Line Interface

```bash
# Basic conversion
./bin/md2html.js document.md

# Specify output file and title
./bin/md2html.js document.md -o my-page.html -t "My Document"

# Use different themes
./bin/md2html.js document.md --theme dark
./bin/md2html.js document.md --theme minimal
./bin/md2html.js document.md --theme paper

# Disable styling completely
./bin/md2html.js document.md --no-style
```

### Programmatic Usage

```javascript
const MarkdownConverter = require('./src/converter');

const converter = new MarkdownConverter();

// Convert with default theme
const html = converter.convertFile('input.md', 'output.html');

// Convert with custom options
const styledHtml = converter.convertFile('input.md', 'output.html', {
    title: 'My Document',
    theme: 'dark'
});
```

## Supported Features

### Text Formatting
- **Headers** (H1-H6) with `#` syntax
- **Bold text** with `**text**`
- **Italic text** with `*text*`
- **Inline code** with `` `code` ``
- **Code blocks** with ``` fences
- **Links** with `[text](url)` syntax
- **Images** with `![alt](src)` syntax

### Structure
- **Lists** (ordered and unordered)
- **Blockquotes** with `>` prefix
- **Horizontal rules** with `---`
- **Paragraphs** with automatic wrapping

### Themes
- **default** - Clean GitHub-style appearance
- **dark** - Dark mode with syntax highlighting
- **minimal** - Simple serif typography
- **paper** - Academic paper styling

## Examples

### Input Markdown
```markdown
# My Project Documentation

## Introduction

This project is a **markdown converter** that supports:

- Multiple themes
- Code syntax highlighting
- Clean output

### Code Example

```javascript
function hello() {
    console.log("Hello, world!");
}
```

> This is a blockquote with some important information.

For more details, visit [our website](https://example.com).
```

### Output
The tool generates clean, responsive HTML with professional styling that works across all devices and browsers.

## Development

```bash
# Run tests
npm test

# Development mode
npm run dev
```
class HtmlTemplate {
    constructor(options = {}) {
        this.title = options.title || 'Converted Document';
        this.styles = options.styles || this.getDefaultStyles();
        this.meta = options.meta || {};
    }

    getDefaultStyles() {
        return `
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }

        h1, h2, h3, h4, h5, h6 {
            margin-top: 24px;
            margin-bottom: 16px;
            font-weight: 600;
            line-height: 1.25;
        }

        h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 10px; }
        h2 { font-size: 1.5em; }
        h3 { font-size: 1.25em; }

        p {
            margin-bottom: 16px;
        }

        code {
            background-color: #f6f8fa;
            border-radius: 3px;
            font-family: 'SFMono-Regular', Consolas, monospace;
            padding: 2px 4px;
        }

        pre {
            background-color: #f6f8fa;
            border-radius: 6px;
            padding: 16px;
            overflow: auto;
        }

        a {
            color: #0366d6;
            text-decoration: none;
        }

        a:hover {
            text-decoration: underline;
        }

        img {
            max-width: 100%;
            height: auto;
        }

        ul, ol {
            padding-left: 24px;
            margin-bottom: 16px;
        }

        li {
            margin-bottom: 4px;
        }
        `;
    }

    wrap(content, options = {}) {
        const title = options.title || this.title;
        const customStyles = options.styles || '';

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        ${this.styles}
        ${customStyles}
    </style>
</head>
<body>
    ${content}
</body>
</html>`;
    }
}

module.exports = HtmlTemplate;
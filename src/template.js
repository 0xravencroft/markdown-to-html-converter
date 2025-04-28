const themes = require('./themes');

class HtmlTemplate {
    constructor(options = {}) {
        this.title = options.title || 'Converted Document';
        this.theme = options.theme || 'default';
        this.styles = options.styles || this.getThemeStyles();
        this.meta = options.meta || {};
    }

    getThemeStyles() {
        return themes[this.theme] || themes.default;
    }

    getAvailableThemes() {
        return Object.keys(themes);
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
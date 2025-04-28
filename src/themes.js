const themes = {
    default: `
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #fff;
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

        code {
            background-color: #f6f8fa;
            border-radius: 3px;
            font-family: 'SFMono-Regular', Consolas, monospace;
            padding: 2px 4px;
        }

        a { color: #0366d6; text-decoration: none; }
        a:hover { text-decoration: underline; }
    `,

    dark: `
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #e1e4e8;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #0d1117;
        }

        h1, h2, h3, h4, h5, h6 {
            margin-top: 24px;
            margin-bottom: 16px;
            font-weight: 600;
            line-height: 1.25;
            color: #f0f6fc;
        }

        h1 { font-size: 2em; border-bottom: 1px solid #30363d; padding-bottom: 10px; }
        h2 { font-size: 1.5em; }
        h3 { font-size: 1.25em; }

        code {
            background-color: #161b22;
            border-radius: 3px;
            font-family: 'SFMono-Regular', Consolas, monospace;
            padding: 2px 4px;
            color: #e6edf3;
        }

        a { color: #58a6ff; text-decoration: none; }
        a:hover { text-decoration: underline; }

        img { opacity: 0.8; }
    `,

    minimal: `
        body {
            font-family: Georgia, serif;
            line-height: 1.8;
            color: #2c3e50;
            max-width: 700px;
            margin: 40px auto;
            padding: 20px;
            background: #fefefe;
        }

        h1, h2, h3, h4, h5, h6 {
            margin-top: 2em;
            margin-bottom: 0.5em;
            font-weight: normal;
            line-height: 1.2;
        }

        h1 { font-size: 2.2em; }
        h2 { font-size: 1.8em; }
        h3 { font-size: 1.4em; }

        code {
            background-color: #ecf0f1;
            border-radius: 2px;
            font-family: monospace;
            padding: 1px 3px;
            font-size: 0.9em;
        }

        a { color: #3498db; text-decoration: none; border-bottom: 1px dotted; }
        a:hover { border-bottom: 1px solid; }

        p { margin-bottom: 1.2em; }
    `,

    paper: `
        body {
            font-family: 'Times New Roman', serif;
            line-height: 1.7;
            color: #2c2c2c;
            max-width: 750px;
            margin: 0 auto;
            padding: 40px;
            background: #f9f9f9;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }

        h1, h2, h3, h4, h5, h6 {
            margin-top: 1.5em;
            margin-bottom: 0.8em;
            font-weight: bold;
            line-height: 1.3;
        }

        h1 { font-size: 2.5em; text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; }
        h2 { font-size: 1.8em; }
        h3 { font-size: 1.4em; }

        code {
            background-color: #eeeeee;
            border: 1px solid #ddd;
            border-radius: 2px;
            font-family: 'Courier New', monospace;
            padding: 2px 4px;
            font-size: 0.9em;
        }

        a { color: #8B4513; text-decoration: underline; }
        a:hover { color: #CD853F; }

        p { text-align: justify; margin-bottom: 1em; }
    `
};

module.exports = themes;
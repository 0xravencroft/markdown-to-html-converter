const fs = require('fs');
const path = require('path');
const HtmlTemplate = require('./template');

class MarkdownConverter {
    constructor() {
        this.rules = {
            // Headers
            h1: /^# (.+)$/gm,
            h2: /^## (.+)$/gm,
            h3: /^### (.+)$/gm,
            h4: /^#### (.+)$/gm,
            h5: /^##### (.+)$/gm,
            h6: /^###### (.+)$/gm,

            // Text formatting
            bold: /\*\*(.+?)\*\*/g,
            italic: /\*(.+?)\*/g,
            code: /`(.+?)`/g,

            // Links and images
            link: /\[(.+?)\]\((.+?)\)/g,
            image: /!\[(.+?)\]\((.+?)\)/g,

            // Lists
            ul: /^- (.+)$/gm,
            ol: /^\d+\. (.+)$/gm,

            // Line breaks
            linebreak: /\n\n/g,
            singlebreak: /\n/g
        };
    }

    convert(markdown) {
        let html = markdown;

        // Convert headers
        html = html.replace(this.rules.h6, '<h6>$1</h6>');
        html = html.replace(this.rules.h5, '<h5>$1</h5>');
        html = html.replace(this.rules.h4, '<h4>$1</h4>');
        html = html.replace(this.rules.h3, '<h3>$1</h3>');
        html = html.replace(this.rules.h2, '<h2>$1</h2>');
        html = html.replace(this.rules.h1, '<h1>$1</h1>');

        // Convert text formatting
        html = html.replace(this.rules.bold, '<strong>$1</strong>');
        html = html.replace(this.rules.italic, '<em>$1</em>');
        html = html.replace(this.rules.code, '<code>$1</code>');

        // Convert links and images
        html = html.replace(this.rules.image, '<img src="$2" alt="$1" />');
        html = html.replace(this.rules.link, '<a href="$2">$1</a>');

        // Convert line breaks
        html = html.replace(this.rules.linebreak, '</p><p>');
        html = html.replace(this.rules.singlebreak, '<br>');

        // Wrap in paragraphs
        html = '<p>' + html + '</p>';

        return html;
    }

    convertFile(inputPath, outputPath, options = {}) {
        try {
            const markdown = fs.readFileSync(inputPath, 'utf8');
            const content = this.convert(markdown);

            const template = new HtmlTemplate(options);
            const html = template.wrap(content, {
                title: options.title || path.basename(inputPath, '.md')
            });

            if (outputPath) {
                fs.writeFileSync(outputPath, html);
                return outputPath;
            }

            return html;
        } catch (error) {
            throw new Error(`Failed to convert file: ${error.message}`);
        }
    }
}

module.exports = MarkdownConverter;
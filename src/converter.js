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

        // Convert code blocks first (before inline code)
        html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
            const langClass = lang ? ` class="language-${lang}"` : '';
            return `<pre><code${langClass}>${this.escapeHtml(code.trim())}</code></pre>`;
        });

        // Convert headers
        html = html.replace(this.rules.h6, '<h6>$1</h6>');
        html = html.replace(this.rules.h5, '<h5>$1</h5>');
        html = html.replace(this.rules.h4, '<h4>$1</h4>');
        html = html.replace(this.rules.h3, '<h3>$1</h3>');
        html = html.replace(this.rules.h2, '<h2>$1</h2>');
        html = html.replace(this.rules.h1, '<h1>$1</h1>');

        // Convert links and images first (before text formatting)
        html = html.replace(this.rules.image, '<img src="$2" alt="$1" />');
        html = html.replace(this.rules.link, '<a href="$2">$1</a>');

        // Convert text formatting
        html = html.replace(this.rules.bold, '<strong>$1</strong>');
        html = html.replace(this.rules.italic, '<em>$1</em>');
        html = html.replace(this.rules.code, '<code>$1</code>');

        // Handle lists properly
        html = this.convertLists(html);

        // Convert blockquotes
        html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

        // Convert horizontal rules
        html = html.replace(/^---$/gm, '<hr>');

        // Convert paragraphs
        html = this.convertParagraphs(html);

        return html;
    }

    convertLists(html) {
        // Convert unordered lists
        html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/gs, (match) => {
            return `<ul>${match}</ul>`;
        });

        // Convert ordered lists
        html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/gs, (match) => {
            if (!match.includes('<ul>')) {
                return `<ol>${match}</ol>`;
            }
            return match;
        });

        return html;
    }

    convertParagraphs(html) {
        // Split by double newlines and wrap non-block elements in paragraphs
        const blocks = html.split(/\n\n+/);
        const processedBlocks = blocks.map(block => {
            block = block.trim();
            if (!block) return '';

            // Don't wrap block-level elements
            if (block.match(/^<(h[1-6]|ul|ol|pre|blockquote|hr)/)) {
                return block;
            }

            // Replace single newlines with line breaks within paragraphs
            block = block.replace(/\n/g, '<br>');
            return `<p>${block}</p>`;
        });

        return processedBlocks.filter(block => block).join('\n\n');
    }

    escapeHtml(text) {
        const escapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return text.replace(/[&<>"']/g, char => escapeMap[char]);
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
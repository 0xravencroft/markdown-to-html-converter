#!/usr/bin/env node

const { program } = require('commander');
const path = require('path');
const fs = require('fs');
const MarkdownConverter = require('../src/converter');

program
    .version('0.1.0')
    .description('Convert markdown files to HTML')
    .argument('<input>', 'Input markdown file')
    .option('-o, --output <file>', 'Output HTML file')
    .option('-t, --title <title>', 'HTML document title')
    .option('--theme <theme>', 'Theme: default, dark, minimal, paper')
    .option('--no-style', 'Disable default styling')
    .action((input, options) => {
        try {
            if (!fs.existsSync(input)) {
                console.error(`Error: Input file '${input}' not found`);
                process.exit(1);
            }

            const converter = new MarkdownConverter();
            const outputPath = options.output || input.replace(/\.md$/, '.html');

            const templateOptions = {
                title: options.title,
                theme: options.theme,
                styles: options.style ? undefined : ''
            };

            const result = converter.convertFile(input, outputPath, templateOptions);

            console.log(`✅ Successfully converted '${input}' to '${outputPath}'`);
        } catch (error) {
            console.error(`❌ Error: ${error.message}`);
            process.exit(1);
        }
    });

program.parse();
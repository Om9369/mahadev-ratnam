// scripts/convert_to_stitches.js
// Simple bulk conversion: remove Tailwind className attributes and add a basic Stitches wrapper.
const fs = require('fs');
const path = require('path');
const componentsDir = path.resolve(__dirname, '..', 'src', 'components');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  // Remove all className="..." attributes
  content = content.replace(/\sclassName=\"[^\"]*\"/g, '');
  // Ensure we import styled if not already
  if (!content.includes("@stitches/react")) {
    const importStmt = "import { styled } from '@stitches/react';\n";
    // Insert after the last import line
    content = content.replace(/(import[\s\S]+?;\n)/, `$1${importStmt}`);
  }
  // Wrap the top-level JSX in a styled div (basic placeholder)
  const wrapperName = 'Container';
  const wrapperDef = `const ${wrapperName} = styled('div', {});\n`;
  if (!content.includes(`const ${wrapperName} = styled`)) {
    content = content.replace(/(import[\s\S]+?;\n)/, `$1${wrapperDef}`);
  }
  // Find the return statement and wrap first JSX element
  content = content.replace(/return\s*\(\s*<([A-Za-z][^>]*>)/, `return (\n  <${wrapperName}>\n    <$1`);
  // Close wrapper before the final closing parenthesis
  content = content.replace(/\n\s*\)\s*;?\s*$/m, `\n  </${wrapperName}>\n);`);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Processed', filePath);
}

fs.readdirSync(componentsDir).forEach(file => {
  if (file.endsWith('.jsx') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.ts')) {
    processFile(path.join(componentsDir, file));
  }
});

console.log('Conversion complete.');

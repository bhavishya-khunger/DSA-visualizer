const fs = require('fs');
const dir = './src/components/visualizers';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx') && !f.includes('ArrayVisualizer') && !f.includes('BarChart') && !f.includes('StackVisualizer') && !f.includes('QueueVisualizer'));

files.forEach(f => {
  const p = dir + '/' + f;
  let content = fs.readFileSync(p, 'utf8');
  
  if (!content.includes('renderTopExtras?: ReactNode') && !content.includes('renderTopExtras?: React.ReactNode')) {
    if (!content.includes('ReactNode')) {
      content = 'import { ReactNode } from "react";\n' + content;
    }
    
    // Add to interface
    content = content.replace(/interface (\w+Props) \{([^}]*)\}/, (match, p1, p2) => {
      return `interface ${p1} {${p2}  renderTopExtras?: ReactNode;\n}`;
    });
    
    // Add to component signature
    content = content.replace(/export function (\w+)\(\{\s*state([^}]*)\}\s*:\s*\1Props\)\s*\{/, (match, p1, p2) => {
      return `export function ${p1}({ state${p2}, renderTopExtras }: ${p1}Props) {`;
    });
    
    fs.writeFileSync(p, content);
    console.log('Updated ' + f);
  }
});

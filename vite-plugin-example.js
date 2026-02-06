import { marked } from "marked";

export default function MdToHtml() {
    return {
        name: 'vite-plugin-example',
        
        transform(src, id) {
            if (id.endsWith('.md')) {
                const htmlContent = marked(src);
                return `export default ${JSON.stringify(htmlContent)}`;
            }
        }
    };
}
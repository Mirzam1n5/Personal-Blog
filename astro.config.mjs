import { defineConfig } from 'astro/config';
import { remarkAlert } from 'remark-github-blockquote-alert';
import rehypePrettyCode from 'rehype-pretty-code';
import { transformerCopyButton } from '@rehype-pretty/transformers';
import { visit } from 'unist-util-visit';

function rehypeWrapTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'table' && parent && index != null) {
        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: [node],
        };
      }
    });
  };
}

export default defineConfig({
  site: 'https://m1n5.xyz',
  markdown: {
    remarkPlugins: [remarkAlert],
    syntaxHighlight: false,
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: { light: 'github-light', dark: 'github-dark' },
          keepBackground: false,
          defaultColor: false,   
                              
          transformers: [
            transformerCopyButton({ visibility: 'hover', feedbackDuration: 2500 }),
          ],
        },
      ],
      rehypeWrapTables,
    ],
  },
});

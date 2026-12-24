const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

/**
 * The post layout already renders the page <h1>. When a post also uses Markdown `#`, move every
 * heading in it down one level, so sections and their subsections keep different levels.
 */
export default function singlePageHeading() {
  return (tree) => {
    const found = [];
    const visit = (node) => {
      if (node.type === 'element' && headings.includes(node.tagName)) found.push(node);
      node.children?.forEach(visit);
    };
    visit(tree);
    if (!found.some((node) => node.tagName === 'h1')) return;
    for (const node of found) {
      node.tagName = headings[Math.min(headings.indexOf(node.tagName) + 1, headings.length - 1)];
    }
  };
}

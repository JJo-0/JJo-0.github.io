/** The post layout already renders the page <h1>, so a Markdown `#` becomes a section heading. */
export default function singlePageHeading() {
  const visit = node => {
    if (node.type === 'element' && node.tagName === 'h1') node.tagName = 'h2';
    node.children?.forEach(visit);
  };
  return visit;
}

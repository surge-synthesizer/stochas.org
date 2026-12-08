// Wraps each H2 section of the FAQ page in <details>, so faq.md can stay a
// plain list of "## Question" headings followed by the answer.
const isH2 = (n) => n.type === "element" && n.tagName === "h2";

const text = (n) => (n.type === "text" ? n.value : (n.children ?? []).map(text).join(""));

export default function rehypeFaq() {
  return (tree, file) => {
    if (!/[\\/]faq\.md$/.test(file.path ?? "")) return;
    const out = [];
    let current = null;
    for (const node of tree.children) {
      if (isH2(node)) {
        current = {
          type: "element",
          tagName: "details",
          properties: { className: ["faq-item"] },
          children: [
            {
              type: "element",
              tagName: "summary",
              properties: {},
              children: [{ type: "text", value: text(node) }],
            },
          ],
        };
        out.push(current);
      } else if (current) {
        current.children.push(node);
      } else {
        out.push(node);
      }
    }
    tree.children = out;
  };
}

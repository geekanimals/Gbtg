import Style from './Style';

const css = `
.rich-text{display:grid;gap:18px;font-size:17px;line-height:1.7}
.rich-text h2,.rich-text h3{font-size:clamp(21px,2vw,26px);line-height:1.3;margin-top:14px}
.rich-text ul,.rich-text ol{display:grid;gap:10px;padding-left:24px}
.rich-text ul{list-style:disc}
.rich-text ol{list-style:decimal}
.rich-text li::marker{color:var(--green)}
.rich-text p,.rich-text li{overflow-wrap:anywhere}
`;

// Shows text blocks from the data files: { type: 'h' | 'p' | 'li' | 'ol', text | items }.
export default function RichText({ blocks, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className="rich-text">
      <Style id="rich-text" css={css} />
      {blocks.map((block, index) => {
        if (block.type === 'h') return <Heading key={index}>{block.text}</Heading>;
        if (block.type === 'p') return <p key={index}>{block.text}</p>;
        const List = block.type === 'ol' ? 'ol' : 'ul';
        return (
          <List key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

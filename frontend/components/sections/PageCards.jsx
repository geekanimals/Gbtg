import Card from '@/components/ui/Card';
import IconBadge from '@/components/ui/IconBadge';
import TextLink from '@/components/ui/TextLink';

// Grid of cards with an icon, a title, a line of text and (when there is a href) a link.
export default function PageCards({
  items,
  columns = 3,
  color = 'var(--green-strong)',
  background,
}) {
  return (
    <div className={`grid-${columns}`}>
      {items.map((item) => (
        <Card key={item.title} background={background}>
          <IconBadge name={item.icon} size={52} background={color} color="#fff" />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.href && (
            <div className="card__end">
              <TextLink href={item.href}>{item.linkLabel || 'Start here'}</TextLink>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}

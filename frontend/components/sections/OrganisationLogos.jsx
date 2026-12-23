import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';

const css = `
.organisation-logos{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,170px),1fr));gap:20px}
.organisation-logos a{display:block;padding:16px;border:1px solid var(--line);border-radius:16px;background:#fff;transition:border-color .18s}
.organisation-logos a:hover{border-color:var(--deep)}
@media(max-width:560px){.organisation-logos{gap:12px}}
`;

export default function OrganisationLogos({ organisations }) {
  return (
    <ul className="organisation-logos">
      <Style id="organisation-logos" css={css} />
      {organisations.map((organisation) => (
        <li key={organisation.slug}>
          <Link href={`/directory/${organisation.slug}`}>
            <Photo
              src={organisation.logo}
              alt={organisation.name}
              ratio="2/1"
              contain
              sizes="220px"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

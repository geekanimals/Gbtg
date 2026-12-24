'use client';

import Link from 'next/link';
import AppTitle from '@/components/layout/AppTitle';
import Loading from '@/components/ui/Loading';
import Panel from '@/components/ui/Panel';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { useApi } from '@/lib/useApi';
import { useAdmin } from './AdminFrame';

const css = `
.content-home{display:grid;gap:16px}
.content-home h2{font-size:18px;line-height:1.4;letter-spacing:0}
.content-home ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.content-home a{display:flex;align-items:center;gap:16px;height:100%;min-height:72px;padding:16px 20px;border:1px solid var(--line);border-radius:16px;background:#fff;font-weight:500;line-height:1.4}
.content-home a:hover{border-color:var(--green-strong)}
.content-home svg{flex:none;color:var(--green)}
`;

const icons = {
  'page-heads': 'image',
  'site-info': 'phone',
  'home-page': 'house',
  'about-page': 'heart',
  'gurugram-page': 'map',
  'involve-page': 'hand-heart',
  'neighbourhood-page': 'users',
  'members-page': 'user',
  'legal-page': 'shield-check',
  problems: 'flag',
  'partner-groups': 'handshake',
  media: 'camera',
  'city-os-page': 'gauge',
  articles: 'newspaper',
  newsletters: 'mail',
  events: 'calendar',
  stories: 'star',
  organisations: 'building-2',
  scams: 'lock',
  tasks: 'list-checks',
  guides: 'map',
  businesses: 'store',
  gurus: 'star',
  ledger: 'coins',
  missions: 'target',
  projects: 'store',
  council: 'network',
  meetings: 'users',
  reports: 'file-text',
};

export default function ContentHome() {
  const { base } = useAdmin();
  const { data, error, reload } = useApi('/admin/content');
  const sections = [...new Set(data?.resources.map((resource) => resource.section))];

  return (
    <>
      <Style id="content-home" css={css} />
      <AppTitle
        title="Content"
        text="Everything the website shows. A change is online as soon as you save it."
      />
      {!data && (
        <Panel>
          <Loading error={error} onRetry={reload} />
        </Panel>
      )}
      {data &&
        sections.map((section) => (
          <section key={section} className="content-home">
            <h2>{section}</h2>
            <ul>
              {data.resources
                .filter((resource) => resource.section === section)
                .map((resource) => (
                  <li key={resource.name}>
                    <Link href={`${base}/content/${resource.name}`}>
                      <Icon name={icons[resource.name]} />
                      {resource.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
    </>
  );
}

import Image from 'next/image';
import { notFound } from 'next/navigation';
import GroupFeed from '@/components/member/GroupFeed';
import Panel from '@/components/ui/Panel';
import Style from '@/components/ui/Style';
import TextLink from '@/components/ui/TextLink';
import TickList from '@/components/ui/TickList';
import { problems } from '@/data/problems';
import { getMembersPage, getProblems, getSettings } from '@/lib/content';

const css = `
.group-cover{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;min-height:260px;padding:clamp(20px,2.6vw,32px);border-radius:var(--radius);overflow:hidden;color:#fff;background:#0b2418}
.group-cover img{z-index:-2;object-fit:cover}
.group-cover::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(11,36,24,.15),rgba(11,36,24,.88))}
.group-cover h1{font-size:clamp(28px,2.8vw,38px)}
.group-page{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px;align-items:start}
@media(max-width:1180px){.group-page{grid-template-columns:minmax(0,1fr)}}
`;

const findProblem = async (params) => {
  const { slug } = await params;
  return (await getProblems()).find((problem) => problem.slug === slug);
};

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }) {
  const problem = await findProblem(params);
  return problem ? { title: problem.group } : {};
}

export default async function GroupPage({ params }) {
  const problem = await findProblem(params);
  if (!problem) notFound();
  const [{ groupRules }, settings] = await Promise.all([getMembersPage(), getSettings()]);

  return (
    <>
      <Style id="group-page" layer="page" css={css} />
      <div className="group-cover">
        <Image src={problem.sideImage} alt="" fill sizes="1100px" />
        <h1>{problem.group}</h1>
        <p>{problem.vision}</p>
      </div>
      <div className="group-page">
        <GroupFeed problem={{ id: problem.id, slug: problem.slug }} settings={settings} />
        <Panel title="Group rules">
          <TickList items={groupRules} color={problem.color} />
          <TextLink href={`/problems/${problem.slug}`}>About this problem</TextLink>
        </Panel>
      </div>
    </>
  );
}

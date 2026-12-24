import Link from 'next/link';
import RequestForm from '@/components/forms/RequestForm';
import AppTitle from '@/components/layout/AppTitle';
import Panel from '@/components/ui/Panel';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { getCityOsPage } from '@/lib/content';

export const metadata = { title: 'Stakeholder Gateway' };

const css = `
.gateway-role{display:block;height:100%;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}
.gateway-role:hover{border-color:var(--green-strong)}
.gateway-role div:last-child{display:grid;gap:4px;padding:22px}
.gateway-role p{color:var(--mute)}
`;

export default async function GatewayPage() {
  const { gatewayRoles, gatewaySteps } = await getCityOsPage();
  return (
    <>
      <Style id="gateway" layer="page" css={css} />
      <AppTitle title="Stakeholder Gateway" text="Choose who you are. We show you where you fit." />
      <ul className="grid-3">
        {gatewayRoles.map((role) => (
          <li key={role.title}>
            <Link className="gateway-role" href={role.href}>
              <Photo
                src={role.image}
                ratio="16/9"
                squareCorners
                sizes="(max-width: 760px) 100vw, 380px"
              />
              <div>
                <h3>{role.title}</h3>
                <p>{role.text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid-2">
        <Panel title="Tell us about you">
          <RequestForm
            type="gateway"
            subject="City OS: I want a seat"
            submitLabel="Continue"
            fields={[
              {
                name: 'name',
                label: 'Organisation or name',
                required: true,
                autoComplete: 'organization',
              },
              {
                name: 'email',
                label: 'Email',
                type: 'email',
                required: true,
                autoComplete: 'email',
              },
              {
                name: 'role',
                label: 'I am a',
                type: 'select',
                required: true,
                options: gatewayRoles.map((role) => role.title),
              },
              {
                name: 'gives',
                label: 'What can you give?',
                required: true,
                placeholder: 'Time, skills, space, money, data',
              },
              { name: 'asks', label: 'What do you need?', placeholder: 'One clear ask' },
            ]}
          />
        </Panel>
        <Panel title="What happens next">
          <TickList items={gatewaySteps} />
        </Panel>
      </div>
    </>
  );
}

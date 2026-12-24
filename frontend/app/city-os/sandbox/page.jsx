import AppTitle from '@/components/layout/AppTitle';
import RequestForm from '@/components/forms/RequestForm';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Steps from '@/components/ui/Steps';
import { problemById } from '@/data/problems';
import { getCityOsPage } from '@/lib/content';

export const metadata = { title: 'Innovation Sandbox' };

export default async function SandboxPage() {
  const { challenges, pilotSteps } = await getCityOsPage();
  return (
    <>
      <AppTitle
        title="Innovation Sandbox"
        text="Test a solution on a real street before the city spends big."
      />
      <Panel title="From idea to pilot">
        <Steps items={pilotSteps} />
      </Panel>
      <div className="grid-2">
        <Panel title="Challenges we want to open first">
          <RowList
            rows={challenges.map((challenge) => ({
              icon: problemById[challenge.problem].icon,
              color: problemById[challenge.problem].color,
              title: challenge.title,
              text: challenge.text,
            }))}
          />
          <p className="muted">No pilot is running yet.</p>
        </Panel>
        <Panel title="Submit a solution">
          <RequestForm
            type="sandbox"
            subject="Innovation Sandbox: my solution"
            submitLabel="Submit"
            fields={[
              {
                name: 'name',
                label: 'Team or company',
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
                name: 'challenge',
                label: 'Challenge',
                type: 'select',
                required: true,
                options: [...challenges.map((challenge) => challenge.title), 'Something else'],
              },
              {
                name: 'solution',
                label: 'What does it do, and where has it worked?',
                type: 'textarea',
                required: true,
              },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}

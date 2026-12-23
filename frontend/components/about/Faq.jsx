import Icon from '@/components/ui/Icon';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';

const css = `
.faq{display:grid;grid-template-columns:minmax(0,380px) minmax(0,1fr);gap:24px clamp(32px,6vw,80px)}
.faq details{border-bottom:1px solid #cfdad3}
.faq summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;font-size:clamp(17px,1.5vw,20px);font-weight:500;cursor:pointer;list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq summary svg{flex:none;color:var(--green);transition:transform .18s}
.faq details[open] summary svg{transform:rotate(180deg)}
.faq details p{padding-bottom:22px;color:var(--mute)}
@media(max-width:860px){.faq{grid-template-columns:minmax(0,1fr)}}
`;

const questions = [
  {
    question: 'Who can join?',
    answer:
      'Anyone who lives, works or studies in Gurugram: a resident, an RWA, a school, a company or an NGO.',
  },
  {
    question: 'Do I need experience?',
    answer: 'No. Choose a problem that bothers you and we will show you a first step nearby.',
  },
  {
    question: 'How do companies take part?',
    answer:
      'Through CSR support, staff time or expertise on one local project. The partner page for corporates explains what you give, what you get and the five steps.',
  },
  {
    question: 'Can my school start a chapter?',
    answer:
      'Yes. Youth Action Clubs are run by students and guided by a teacher. Write to us with your school’s name and we will plan the first meeting.',
  },
  {
    question: 'I lost money to an online scam. What now?',
    answer:
      'Call 1930 at once, or report at cybercrime.gov.in. The faster you report, the better the chance of stopping the transfer.',
  },
];

export default function Faq() {
  return (
    <Section background="var(--soft)" id="questions">
      <Style id="faq" css={css} />
      <div className="faq">
        <h2>Questions people ask</h2>
        <div>
          {questions.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>
                {item.question}
                <Icon name="chevron-down" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

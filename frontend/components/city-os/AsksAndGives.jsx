import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { getCityOsPage } from '@/lib/content';

const css = `
.asks-gives{width:100%;border-collapse:collapse;text-align:left}
.asks-gives th{font-weight:500}
.asks-gives thead th{padding:0 16px 12px 0;font-size:14px;color:var(--mute)}
.asks-gives tbody :is(th,td){padding:15px 16px 15px 0;border-top:1px solid var(--line);font-size:15px;vertical-align:top}
.asks-gives tbody th span{display:flex;align-items:center;gap:12px}
.asks-gives svg{flex:none;color:var(--green)}
@media(max-width:640px){
.asks-gives thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.asks-gives :is(tbody,tr,th,td){display:block}
.asks-gives tbody tr{padding:14px 0;border-top:1px solid var(--line)}
.asks-gives tbody :is(th,td){padding:3px 0;border:0}
.asks-gives td::before{content:attr(data-label) ": ";font-weight:500;color:var(--mute)}
}
`;

// members: who really sits at the table, [{ name, gives, asks }]. Without them it shows what
// each kind of group usually brings.
export default async function AsksAndGives({ members = [] }) {
  const seats =
    members.length > 0
      ? members.map((member) => ({ ...member, icon: 'user' }))
      : (await getCityOsPage()).seats;
  return (
    <>
      <Style id="asks-gives" css={css} />
      <table className="asks-gives">
        <thead>
          <tr>
            <th scope="col">Group</th>
            <th scope="col">Can give</th>
            <th scope="col">Asks for</th>
          </tr>
        </thead>
        <tbody>
          {seats.map((seat) => (
            <tr key={seat.name}>
              <th scope="row">
                <span>
                  <Icon name={seat.icon} size={20} />
                  {seat.name}
                </span>
              </th>
              <td data-label="Can give">{seat.gives || '–'}</td>
              <td data-label="Asks for">{seat.asks || '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

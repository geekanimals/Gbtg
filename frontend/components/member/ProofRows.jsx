import RowList from '@/components/ui/RowList';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { toDate } from '@/lib/format';

const labels = {
  pending: ['Being checked', 'var(--united)'],
  approved: ['Approved', 'var(--green-strong)'],
  returned: ['Sent back', 'var(--red)'],
};

// The member's own proofs with what the team decided.
export default function ProofRows({ proofs }) {
  return (
    <RowList
      rows={proofs.map((proof) => {
        const [label, color] = labels[proof.status];
        return {
          key: proof.id,
          icon: 'camera',
          color: problemById[proof.problem]?.color,
          title: proof.taskTitle,
          text: [
            `${proof.place}, ${toDate(proof.doneOn)}`,
            proof.status === 'approved' && `${proof.points} points`,
            proof.reason && `Reason: ${proof.reason}`,
          ]
            .filter(Boolean)
            .join('. '),
          href: proof.status === 'returned' ? `/tasks/${proof.taskSlug}` : undefined,
          end: <Tag color={color}>{label}</Tag>,
        };
      })}
    />
  );
}

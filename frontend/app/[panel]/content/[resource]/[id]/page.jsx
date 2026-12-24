import ContentEditor from '@/components/admin/ContentEditor';

export const metadata = { title: 'GBTG admin' };

export default async function AdminContentEditorPage({ params }) {
  const { resource, id } = await params;
  return <ContentEditor key={`${resource}/${id}`} name={resource} id={id} />;
}

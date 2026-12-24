// What members can write for the website. The names match IDEA_KINDS in the backend.
export const ideaKinds = [
  {
    value: 'campaign',
    label: 'Campaign',
    plural: 'Campaigns',
    icon: 'megaphone',
    note: 'Something to start together near you',
  },
  {
    value: 'solution',
    label: 'Solution',
    plural: 'Solutions',
    icon: 'lightbulb',
    note: 'A fix for one of the ten problems',
  },
  {
    value: 'blog',
    label: 'Blog',
    plural: 'Blogs',
    icon: 'newspaper',
    note: 'Your story, published in City News',
  },
];
export const ideaKind = (value) => ideaKinds.find((kind) => kind.value === value);

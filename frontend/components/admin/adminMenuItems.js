// The menu of the admin panel. Addresses are inside the panel (see ADMIN_PATH in .env.local).
// adminOnly: hidden from editors, because these pages hold people's contact details.
// count: the number from /admin/overview shown beside the entry.
export const adminMenu = [
  {
    title: 'Work',
    items: [
      { label: 'Overview', icon: 'layout-dashboard', href: '' },
      {
        label: 'Requests',
        icon: 'mail',
        href: '/requests',
        count: 'newRequests',
        adminOnly: true,
      },
      { label: 'Task checks', icon: 'circle-check', href: '/task-checks', count: 'proofsWaiting' },
      { label: 'Group posts', icon: 'message-circle', href: '/posts', count: 'postsWaiting' },
      { label: 'Ideas', icon: 'lightbulb', href: '/ideas', count: 'ideasWaiting' },
    ],
  },
  {
    title: 'Website',
    items: [
      { label: 'Content', icon: 'file-text', href: '/content' },
      { label: 'Event seats', icon: 'calendar', href: '/events', adminOnly: true },
    ],
  },
  {
    title: 'People',
    items: [
      {
        label: 'Members',
        icon: 'users',
        href: '/members',
        count: 'organisationsWaiting',
        adminOnly: true,
      },
      { label: 'Newsletter', icon: 'newspaper', href: '/newsletter', adminOnly: true },
    ],
  },
  {
    title: 'Panel',
    items: [
      { label: 'Settings', icon: 'settings', href: '/settings', adminOnly: true },
      { label: 'History', icon: 'clock', href: '/history', adminOnly: true },
    ],
  },
];

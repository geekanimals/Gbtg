import { events } from '@/data/events';

export const hasEnded = (event) => new Date(event.endsAt).getTime() < Date.now();
export const upcomingEvents = () => events.filter((event) => !hasEnded(event));
export const pastEvents = () => events.filter(hasEnded);

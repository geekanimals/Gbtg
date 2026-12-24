export const hasEnded = (event) => new Date(event.endsAt).getTime() < Date.now();

export const site = {
  name: 'The Huqooq Project',
  shortName: 'Huqooq',
  description:
    "What's yours shouldn't need begging for. The Huqooq Project helps people claim what they're owed. An initiative of the General Shah Nawaz Memorial Foundation.",
  email: 'hello@huqooq.in',
  github: 'https://github.com/dufferzafar/huqooq',
  gsmf: {
    name: 'General Shah Nawaz Memorial Foundation',
    url: 'https://gsmf.in',
    // Shown in the footer once filled in.
    regNo: '',
  },
};

export const joinMailto = (() => {
  const subject = 'Joining Huqooq';
  const body = ['Name:', 'What I do:', 'Why Huqooq, in a line:', ''].join('\n\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

export const site = {
  name: 'The Huqooq Project',
  shortName: 'Huqooq',
  description:
    'The Huqooq Project helps people claim their rights. An initiative of the General Shah Nawaz Memorial Foundation.',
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
  const body = ['Name:', 'What I do:', 'How I would like to contribute:', ''].join('\n\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

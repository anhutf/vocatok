export const site = {
  brandName: 'VocaTok',
  productName: 'VocaTok - Learn English',
  tagline: 'Learn vocabulary the TikTok way',
  supportEmail: 'anhutf@gmail.com',
  socialLinks: [
    {
      key: 'x',
      label: 'Twitter / X',
      href: '#',
    },
    {
      key: 'youtube',
      label: 'YouTube',
      href: '#',
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      href: 'https://www.tiktok.com/@voca_tok',
    },
  ],
  downloadLinks: {
    appStore: 'https://apps.apple.com/app/id6763500888',
    googlePlay: '#',
  },
  desktopNavItems: [
    { key: 'app', label: 'App', type: 'home-section', sectionId: 'screens' },
    {
      key: 'features',
      label: 'Features',
      type: 'home-section',
      sectionId: 'features',
    },
    {
      key: 'pricing',
      label: 'Subscription',
      type: 'home-section',
      sectionId: 'pricing',
    },
    {
      key: 'reviews',
      label: 'Reviews',
      type: 'home-section',
      sectionId: 'testimonials',
    },
    { key: 'about', label: 'About', type: 'page', route: 'about' },
  ],
  mobileNavItems: [
    { key: 'app', label: 'App', type: 'home-section', sectionId: 'screens' },
    {
      key: 'features',
      label: 'Features',
      type: 'home-section',
      sectionId: 'features',
    },
    {
      key: 'pricing',
      label: 'Subscription',
      type: 'home-section',
      sectionId: 'pricing',
    },
    {
      key: 'reviews',
      label: 'Reviews',
      type: 'home-section',
      sectionId: 'testimonials',
    },
    { key: 'about', label: 'About', type: 'page', route: 'about' },
    {
      key: 'privacy',
      label: 'Privacy Policy',
      type: 'page',
      route: 'privacy-policy',
    },
    {
      key: 'terms',
      label: 'Terms of Use',
      type: 'page',
      route: 'terms-of-use',
    },
  ],
  footerGroups: [
    {
      label: 'Product',
      items: [
        { label: 'App', type: 'home-section', sectionId: 'screens' },
        { label: 'Features', type: 'home-section', sectionId: 'features' },
        { label: 'Subscription', type: 'home-section', sectionId: 'pricing' },
        { label: 'Reviews', type: 'home-section', sectionId: 'testimonials' },
      ],
    },
    {
      label: 'Support',
      items: [
        { label: 'About', type: 'page', route: 'about' },
        {
          label: 'Privacy Policy',
          type: 'page',
          route: 'privacy-policy',
        },
        { label: 'Terms of Use', type: 'page', route: 'terms-of-use' },
      ],
    },
  ],
};

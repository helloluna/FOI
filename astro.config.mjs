import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://unseenbeings.org',
  integrations: [
    starlight({
      title: 'WA Animal Welfare Transparency',
      sidebar: [
        {
          label: 'Overview',
          items: [
            { label: 'Home', link: '/' },
            { label: 'About', link: '/about' },
          ],
        },
        {
          label: 'Actions & Records',
          items: [
            { label: 'Action Log', link: '/action-log' },
            { label: 'Downloads & Resources', link: '/resources' },
          ],
        },
        {
          label: 'Context & History',
          items: [
            { label: 'Official Claims vs. Reality', link: '/contradictions' },
            { label: 'Legislative Timeline (2001–2026)', link: '/legislative-timeline' },
          ],
        },
        {
          label: 'Analyses & Evidence',
          items: [
            { label: 'Oversight Matrix', link: '/oversight-matrix' },
            { label: 'The Illusion of Democratic Oversight', link: '/democratic-illusion' },
            { label: 'WA OIC: Review Capacity & Resourcing', link: '/oic-starvation' },
          ],
        },
      ],
      customCss: ['./src/styles/starlight.css'],
    }),
    sitemap({ filter: (page) => new URL(page).pathname.replace(/\/$/, '') !== '/about-september-2025' }),
  ],
});

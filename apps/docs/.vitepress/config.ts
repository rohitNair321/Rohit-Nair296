import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Mimas UI',
  description: 'Build interfaces in orbit. Lightweight, zero-override cross-framework UI components for Angular, React, Vue & HTML.',
  base: process.env.DOCS_BASE || '/',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/mimas-mark.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
      },
    ],
  ],
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('mi-'),
      },
    },
  },
  themeConfig: {
    logo: '/mimas-mark.svg',
    siteTitle: 'Mimas UI',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Theming', link: '/guide/theming' },
      { text: 'Components', link: '/components/button' },
      { text: 'Charts & Grid', link: '/components/charts' },
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Theming & Zero-Override CSS', link: '/guide/theming' },
        ],
      },
      {
        text: 'Core Primitives',
        items: [
          { text: 'Button', link: '/components/button' },
        ],
      },
      {
        text: 'Form Controls',
        items: [
          { text: 'Input', link: '/components/input' },
          { text: 'Textarea', link: '/components/textarea' },
          { text: 'Checkbox', link: '/components/checkbox' },
          { text: 'Switch', link: '/components/switch' },
          { text: 'Radio Group', link: '/components/radio-group' },
          { text: 'Select', link: '/components/select' },
          { text: 'OTP & Password Security', link: '/components/auth-inputs' },
          { text: 'Slider & File Upload', link: '/components/slider-upload' },
          { text: 'Tag Input & Button Group', link: '/components/tags-button-group' },
        ],
      },
      {
        text: 'Layout & Navigation',
        items: [
          { text: 'Session, Timer & App Shell (M7)', link: '/components/session-app-shell' },
          { text: 'Nav, Command & Progress (M2)', link: '/components/navigation-command' },
          { text: 'Card', link: '/components/card' },
          { text: 'Badge', link: '/components/badge' },
          { text: 'Accordion', link: '/components/accordion' },
          { text: 'Tabs', link: '/components/tabs' },
          { text: 'Tooltip', link: '/components/tooltip' },
          { text: 'Spinner & Skeleton', link: '/components/loading' },
        ],
      },
      {
        text: 'Overlays & Feedback',
        items: [
          { text: 'Popover & Menus (M1)', link: '/components/menus-popover' },
          { text: 'Dialog / Corner Modals', link: '/components/dialog' },
          { text: 'Drawer (4-Side Sheet)', link: '/components/drawer' },
          { text: 'Hover Card', link: '/components/hover-card' },
          { text: 'Inline Banner Alert', link: '/components/banner-alert' },
          { text: 'Sound SweetAlert', link: '/components/alert' },
          { text: 'Sound Toast', link: '/components/toast' },
        ],
      },
      {
        text: 'Data, Pagination & Identity',
        items: [
          { text: 'SaaS & AI Blocks (M6)', link: '/components/saas-ai-blocks' },
          { text: 'Interactive Specialists (M5)', link: '/components/specialists' },
          { text: 'AI-Native Suite (M4)', link: '/components/ai-studio' },
          { text: 'Calendar, DatePicker & CRM Table (M3)', link: '/components/calendar-crm-table' },
          { text: 'Signature Charts (ECharts)', link: '/components/charts' },
          { text: 'Data Table / Grid', link: '/components/table' },
          { text: 'Pagination', link: '/components/pagination' },
          { text: 'Icons & Profile Avatar', link: '/components/icon-avatar' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/rohitNair321/Rohit-Nair296' },
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Mimas UI — Build interfaces in orbit.',
    },
  },
});

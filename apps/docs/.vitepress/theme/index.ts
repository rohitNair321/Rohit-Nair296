import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import '@mimas-ui/tokens/default.css';
import './custom.css';
import MiDemoCard from './components/MiDemoCard.vue';
import MiButtonPlayground from './components/MiButtonPlayground.vue';
import MiCodeShowcase from './components/MiCodeShowcase.vue';
import MiLandingHome from './components/MiLandingHome.vue';

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('MiDemoCard', MiDemoCard);
    app.component('MiButtonPlayground', MiButtonPlayground);
    app.component('MiCodeShowcase', MiCodeShowcase);
    app.component('MiLandingHome', MiLandingHome);
    if (typeof window !== 'undefined') {
      void import('@mimas-ui/elements').then((m) => m.registerMimasElements());
      void import('@mimas-ui/charts').then((m) => m.registerMimasCharts());
    }
  },
};

export default theme;

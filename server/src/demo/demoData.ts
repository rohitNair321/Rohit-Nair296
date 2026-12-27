export interface DemoComponentRow {
  id: string;
  name: string;
  tag: string;
  category: 'Core' | 'Form' | 'Navigation' | 'Feedback' | 'Data' | 'AI';
  tier: 'Free' | 'Pro';
  sprint: string;
  status: 'shipped' | 'in-progress' | 'planned';
  bundleKb: number;
}

export const DEMO_COMPONENTS: DemoComponentRow[] = [
  { id: 'cmp-01', name: 'Button', tag: '<mi-button>', category: 'Core', tier: 'Free', sprint: 'Phase 0', status: 'shipped', bundleKb: 3.1 },
  { id: 'cmp-02', name: 'Input', tag: '<mi-input>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'in-progress', bundleKb: 3.6 },
  { id: 'cmp-03', name: 'Textarea', tag: '<mi-textarea>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'planned', bundleKb: 2.8 },
  { id: 'cmp-04', name: 'Checkbox', tag: '<mi-checkbox>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'planned', bundleKb: 2.2 },
  { id: 'cmp-05', name: 'Radio Group', tag: '<mi-radio-group>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'planned', bundleKb: 2.9 },
  { id: 'cmp-06', name: 'Switch', tag: '<mi-switch>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'planned', bundleKb: 2.1 },
  { id: 'cmp-07', name: 'Select', tag: '<mi-select>', category: 'Form', tier: 'Free', sprint: 'Sprint 1B', status: 'planned', bundleKb: 5.4 },
  { id: 'cmp-08', name: 'Card', tag: '<mi-card>', category: 'Core', tier: 'Free', sprint: 'Sprint 1C', status: 'planned', bundleKb: 1.8 },
  { id: 'cmp-09', name: 'Badge', tag: '<mi-badge>', category: 'Core', tier: 'Free', sprint: 'Sprint 1C', status: 'planned', bundleKb: 1.4 },
  { id: 'cmp-10', name: 'Accordion', tag: '<mi-accordion>', category: 'Navigation', tier: 'Free', sprint: 'Sprint 1C', status: 'planned', bundleKb: 3.0 },
  { id: 'cmp-11', name: 'Tabs', tag: '<mi-tabs>', category: 'Navigation', tier: 'Free', sprint: 'Sprint 1C', status: 'planned', bundleKb: 3.5 },
  { id: 'cmp-12', name: 'Tooltip', tag: '<mi-tooltip>', category: 'Feedback', tier: 'Free', sprint: 'Sprint 1C', status: 'planned', bundleKb: 2.7 },
  { id: 'cmp-13', name: 'Dialog', tag: '<mi-dialog>', category: 'Feedback', tier: 'Free', sprint: 'Sprint 1D', status: 'planned', bundleKb: 4.1 },
  { id: 'cmp-14', name: 'Sound SweetAlert', tag: '<mi-alert>', category: 'Feedback', tier: 'Free', sprint: 'Sprint 1D', status: 'planned', bundleKb: 4.4 },
  { id: 'cmp-15', name: 'Sound Toast', tag: '<mi-toast>', category: 'Feedback', tier: 'Free', sprint: 'Sprint 1D', status: 'planned', bundleKb: 3.3 },
  { id: 'cmp-16', name: 'Bar Blocks Chart', tag: '<mi-bar-chart>', category: 'Data', tier: 'Pro', sprint: 'Sprint 2', status: 'planned', bundleKb: 7.2 },
  { id: 'cmp-17', name: 'Data Table', tag: '<mi-table>', category: 'Data', tier: 'Free', sprint: 'Sprint 2', status: 'planned', bundleKb: 8.5 },
  { id: 'cmp-18', name: 'AI Stream', tag: '<mi-ai-stream>', category: 'AI', tier: 'Pro', sprint: 'Sprint 3', status: 'planned', bundleKb: 5.9 },
];

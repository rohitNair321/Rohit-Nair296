import { useState } from 'react';
import {
  MiAccordion,
  MiActivityRingsChart,
  MiAiComposer,
  MiAiEditor,
  MiAvatar,
  MiBadge,
  MiBannerAlert,
  MiBarBlocksChart,
  MiBarChart,
  MiBreadcrumb,
  MiButton,
  MiButtonGroup,
  MiCalendar,
  MiCandlestickChart,
  MiCard,
  MiCheckbox,
  MiCommandPalette,
  MiContextMenu,
  MiConversation,
  MiCopyButton,
  MiDatePicker,
  MiDialog,
  MiDiffViewer,
  MiDrawer,
  MiDropdownMenu,
  MiEmptyState,
  MiFileUpload,
  MiGlowAreaChart,
  MiHoverCard,
  MiIcon,
  MiIndicator,
  MiInput,
  MiKanban,
  MiKbd,
  MiLineChart,
  MiNavMenu,
  MiOtpInput,
  MiPagination,
  MiPasswordInput,
  MiPieChart,
  MiPopover,
  MiProgress,
  MiQrCode,
  MiQuestionCard,
  MiRadarChart,
  MiRadialScoreChart,
  MiRadioGroup,
  MiSelect,
  MiSidebar,
  MiSignaturePad,
  MiSkeleton,
  MiSlider,
  MiSparklineChart,
  MiSpinner,
  MiSplitPane,
  MiStatCard,
  MiStepper,
  MiSwitch,
  MiTable,
  MiTabs,
  MiTagInput,
  MiTaskList,
  MiTextarea,
  MiTimeline,
  MiTimer,
  MiTooltip,
  getMimasTheme,
  miAlert,
  miToast,
  type MiAccordionItem,
  type MiBarBlockDatum,
  type MiGlowAreaSeries,
  type MiRadarIndicator,
  type MiRadarSeries,
  type MiRadioOption,
  type MiSelectOption,
  type MiTabItem,
  type MiTableColumn,
} from '@mimas-ui/react';

const SECTION_TABS: MiTabItem[] = [
  { id: 'data-charts', label: 'Charts & Data Table (Sprint 2)', badge: 'New' },
  { id: 'overlays', label: 'Overlays & Loading (1C/1D)', badge: '10' },
  { id: 'forms', label: 'Form Controls (1B)', badge: '6' },
];

const BAR_DATA: MiBarBlockDatum[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
];

const AREA_LABELS = ['S0', 'S1A', 'S1B', 'S1C', 'S1D', 'S2'];
const AREA_SERIES: MiGlowAreaSeries[] = [
  { name: 'Components', data: [1, 1, 7, 14, 17, 22] },
  { name: 'Frameworks', data: [2, 2, 2, 2, 2, 4] },
];

const RADAR_INDICATORS: MiRadarIndicator[] = [
  { name: 'TypeScript', max: 100 },
  { name: 'Angular', max: 100 },
  { name: 'React/Vue', max: 100 },
  { name: 'Charts', max: 100 },
  { name: 'A11y', max: 100 },
];

const RADAR_SERIES: MiRadarSeries[] = [
  { name: 'Candidate', values: [95, 94, 90, 92, 91] },
  { name: 'Benchmark', values: [85, 85, 80, 82, 85] },
];

const TABLE_COLUMNS: MiTableColumn[] = [
  { key: 'name', label: 'Component', pin: 'left', sortable: true },
  { key: 'tag', label: 'Selector', type: 'code' },
  { key: 'trend', label: '7d Trend', type: 'sparkline', sparklineAutoColor: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'bundleKb', label: 'Size', type: 'number', suffix: ' KB', align: 'right', sortable: true },
];

const TABLE_ROWS: Record<string, unknown>[] = [
  { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', trend: [18, 24, 30, 38, 45], category: 'Charts', status: 'stable', bundleKb: 4.8 },
  { id: '2', name: 'Glow Area Chart', tag: '<mi-glow-area-chart>', trend: [14, 19, 22, 29, 34], category: 'Charts', status: 'stable', bundleKb: 4.1 },
  { id: '3', name: 'Radial Score Ring', tag: '<mi-radial-score-chart>', trend: [20, 26, 25, 31, 39], category: 'Charts', status: 'stable', bundleKb: 3.6 },
  { id: '4', name: 'Skill Radar Chart', tag: '<mi-radar-chart>', trend: [12, 16, 21, 27, 33], category: 'Charts', status: 'stable', bundleKb: 4.2 },
  { id: '5', name: 'Enterprise Data Table', tag: '<mi-table>', trend: [24, 34, 48, 62, 84], category: 'Data', status: 'stable', bundleKb: 8.2 },
  { id: '6', name: 'Sound SweetAlert', tag: '<mi-alert>', trend: [28, 30, 29, 35, 41], category: 'Feedback', status: 'stable', bundleKb: 3.9 },
];

const ROLE_OPTIONS: MiSelectOption[] = [
  { value: 'fe', label: 'Senior Frontend Engineer', description: 'Angular · Lit · React', badge: 'Hot' },
  { value: 'fs', label: 'Full-Stack Architect', description: 'TypeScript · .NET · Node', badge: 'Top' },
  { value: 'ai', label: 'AI Product Engineer', description: 'LLMs · MCP · Streaming UI', badge: 'New' },
];

const TIER_OPTIONS: MiRadioOption[] = [
  { value: 'free', label: 'Core Free (MIT)', description: 'All A-to-Z UI primitives' },
  { value: 'pro', label: 'Mimas Pro', description: 'Bar Blocks Charts + Data Grid + AI Pack' },
];

const FAQ_ITEMS: MiAccordionItem[] = [
  { id: 'a1', title: 'Identical behavior across React 19 & Angular 19', badge: 'Verified', content: 'All 17 Mimas UI components share one Lit core.' },
  { id: 'a2', title: 'Configurable z-index tokens (--mi-z-*)', content: 'Dropdowns, dialogs, alerts, and toasts respect your host stacking tokens.' },
];

export function App() {
  const [activeTab, setActiveTab] = useState('data-charts');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [pagerPage, setPagerPage] = useState(1);
  const [mode, setMode] = useState<'light' | 'dark'>(getMimasTheme().getState().resolvedMode);

  const [email, setEmail] = useState('rohit@mimasui.dev');
  const [role, setRole] = useState('fs');
  const [tier, setTier] = useState('pro');
  const [bio, setBio] = useState('Building cross-framework UI components in orbit.');
  const [password, setPassword] = useState('Mimas#2026');
  const [otp, setOtp] = useState('482910');
  const [scoreGoal, setScoreGoal] = useState(85);
  const [skills, setSkills] = useState(['TypeScript', 'React 19']);
  const [launchDate, setLaunchDate] = useState('2026-12-23');
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [accepted, setAccepted] = useState(true);

  const toggleTheme = () => setMode(getMimasTheme().toggleMode());

  const fireSuccessAlert = async () => {
    await miAlert({
      variant: 'success',
      title: 'Saved to Orbit',
      message: 'Zero-asset Web Audio chime synthesized in <2KB.',
      sound: true,
    });
  };

  const fireDeleteAlert = async () => {
    const ok = await miAlert({
      variant: 'warning',
      title: 'Delete Resume?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
      showCancel: true,
      sound: true,
    });
    if (ok) {
      miToast.success('Deleted', 'Resume removed cleanly.', { sound: true });
    }
  };

  const fireToast = () => {
    miToast.success('Mimas UI v0.1.0', 'Hover toast to pause auto-dismiss.', { sound: true });
  };

  return (
    <main className="sandbox-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: '0 0 6px' }}>Mimas UI — React 19 Sandbox (v0.2.0)</h1>
          <MiBadge variant="success" pulse>68 Components · Phase M7 Session &amp; App Shell</MiBadge>
        </div>
        <MiTooltip content="Switch Glacial Light / Abyssal Dark" placement="left">
          <MiButton variant="secondary" sound onClick={toggleTheme}>
            Theme: {mode}
          </MiButton>
        </MiTooltip>
      </div>

      <div style={{ marginTop: 24 }}>
        <MiTabs variant="pill" tabs={SECTION_TABS} value={activeTab} onChange={(v) => setActiveTab(v)}>
          <div slot="panel-data-charts" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
              <MiCard variant="glass">
                <MiBarBlocksChart
                  chartTitle="Bar Blocks (ECharts)"
                  subtitle="Evil Charts-style segmented columns"
                  data={BAR_DATA}
                  unit="k"
                />
              </MiCard>
              <MiCard variant="glass">
                <MiRadialScoreChart chartTitle="ATS Match Score" subtitle="Orbital progress ring" value={88} label="Match Fit" />
              </MiCard>
              <MiCard variant="glass">
                <MiGlowAreaChart chartTitle="Glow Area Velocity" labels={AREA_LABELS} series={AREA_SERIES} />
              </MiCard>
              <MiCard variant="glass">
                <MiRadarChart chartTitle="Skill Gap Radar" indicators={RADAR_INDICATORS} series={RADAR_SERIES} />
              </MiCard>
              <MiCard variant="glass">
                <MiPieChart chartTitle="Framework Split" variant="donut" centerLabel="Share" unit="%" data={[{ name: 'Angular', value: 40 }, { name: 'React', value: 35 }, { name: 'Vue 3', value: 25 }]} />
              </MiCard>
              <MiCard variant="glass">
                <MiActivityRingsChart chartTitle="Activity Rings" rings={[{ label: 'Core', value: 94 }, { label: 'Charts', value: 100 }, { label: 'A11y', value: 98 }]} />
              </MiCard>
              <MiCard variant="glass">
                <MiCandlestickChart chartTitle="MIMAS / USD" showMa data={[{ date: 'Mon', open: 142, close: 151, low: 139, high: 154 }, { date: 'Tue', open: 151, close: 148, low: 145, high: 156 }, { date: 'Wed', open: 148, close: 162, low: 147, high: 165 }]} />
              </MiCard>
              <MiCard variant="glass">
                <MiLineChart chartTitle="Latency" labels={['W1', 'W2', 'W3']} series={[{ name: 'P95', data: [120, 94, 72] }]} benchmark={90} unit="ms" />
              </MiCard>
              <MiCard variant="glass">
                <MiBarChart chartTitle="Growth" labels={['Q1', 'Q2', 'Q3']} series={[{ name: 'Web', data: [42, 68, 92] }]} stacked unit="k" />
              </MiCard>
              <MiCard variant="glass">
                <MiSparklineChart data={[12, 19, 16, 26, 32, 41]} autoTrendColor />
              </MiCard>
            </div>
            <MiTable columns={TABLE_COLUMNS} rows={TABLE_ROWS} selectable striped stickyHeader maxHeight="300px" columnToggle exportable pageSize={5} />
          </div>

          <div slot="panel-overlays" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <MiCard variant="glass">
              <div slot="header">Sprint 1D — Dialog, Sound SweetAlert & Sound Toast</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <MiButton variant="primary" onClick={() => setDialogOpen(true)}>Open Modal Dialog</MiButton>
                <MiButton variant="secondary" onClick={() => setDrawerOpen(true)}>Open Right Drawer</MiButton>
                <MiButton variant="soft" onClick={fireSuccessAlert}>Success SweetAlert</MiButton>
                <MiButton variant="danger" onClick={fireDeleteAlert}>Delete Confirm</MiButton>
                <MiButton variant="outline" onClick={fireToast}>Show Sound Toast</MiButton>
              </div>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <MiBannerAlert variant="info" appearance="accent" title="Phase 2B Live" message="Drawer, Hover Card, Banner Alert, Pagination, Icons & Avatars active in React 19." dismissible />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <MiHoverCard placement="top">
                    <MiAvatar name="Rohit Nair" size="sm" status="online" />
                    <div slot="content"><strong>Rohit Nair</strong> · Mimas UI React 19</div>
                  </MiHoverCard>
                  <MiIcon name="settings" size={18} />
                  <MiPagination page={pagerPage} total={60} pageSize={10} onPageChange={(d) => setPagerPage(d.page)} />
                  <MiPopover title="Quick Filter" width="260px" closable>
                    <MiButton slot="trigger" size="sm" variant="secondary">Popover</MiButton>
                    <MiSelect label="Roles" multiple selectAll options={ROLE_OPTIONS} values={['fe', 'fs']} />
                  </MiPopover>
                  <MiDropdownMenu items={[{ id: 'a', label: 'Duplicate', shortcut: '⌘D' }, { id: 'b', type: 'checkbox', label: 'Auto-sync', checked: true }]}>
                    <MiButton slot="trigger" size="sm" variant="outline">Menu ▾</MiButton>
                  </MiDropdownMenu>
                  <MiContextMenu items={[{ id: 'inspect', label: 'Inspect Element' }]}>
                    <MiBadge variant="info">Right-click me</MiBadge>
                  </MiContextMenu>
                </div>
                <MiNavMenu
                  sections={[
                    { id: 'dev', label: 'Developers', featured: [{ id: 'docs', label: 'Docs', description: 'Mimas API guides' }], gridTitle: 'Guides', gridItems: [{ id: 'fn', label: 'Functions' }, { id: 'db', label: 'Databases' }] },
                    { id: 'pricing', label: 'Pricing' },
                  ]}
                >
                  <span slot="brand" style={{ fontWeight: 700 }}>Mimas</span>
                  <MiButton slot="actions" size="sm" variant="secondary" onClick={() => setPaletteOpen(true)}>⌘K</MiButton>
                </MiNavMenu>
                <MiBreadcrumb items={[{ label: 'Mimas' }, { label: 'React' }, { label: 'Phase M2' }]} separator="chevron" />
                <MiStepper steps={[{ id: '1', label: 'Install' }, { id: '2', label: 'Compose' }, { id: '3', label: 'Ship' }]} active={1} clickable />
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <MiProgress style={{ flex: 1, minWidth: 180 }} label="Build progress" value={72} showValue />
                  <MiProgress variant="ring" value={72} showValue />
                </div>
                <MiCommandPalette
                  open={paletteOpen}
                  shortcut="none"
                  items={[{ id: 'new', label: 'New Workspace', group: 'Actions', shortcut: ['⌘', 'N'] }]}
                  onOpenChange={setPaletteOpen}
                />
              </div>
            </MiCard>

            <MiCard variant="default">
              <div slot="header">Spinner Variants & Responsive Table Skeleton</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 22, marginBottom: 16 }}>
                <MiSpinner type="ring" size="md" />
                <MiSpinner type="orbit" size="md" label="Orbit" />
                <MiSpinner type="dots" size="md" />
                <MiSpinner type="bars" size="md" />
                <MiSpinner type="pulse" size="md" />
              </div>
              <MiSkeleton preset="table" rows={3} />
            </MiCard>

            <MiAccordion variant="separated" items={FAQ_ITEMS} value={['a1']} />
            <MiTaskList heading="Agent Tasks" tasks={[{ id: '1', label: 'Parse tokens', status: 'completed' }, { id: '2', label: 'Build wrappers', status: 'active', progress: 75 }]} />
            <MiQuestionCard stepLabel="Step 1" question="Pick framework" options={[{ id: 'rx', label: 'React 19' }, { id: 'ng', label: 'Angular 19' }]} />
            <MiConversation messages={[{ id: '1', role: 'assistant', content: 'Phase M4 **AI Studio** ready in React 19.' }]} maxHeight="200px" />
            <MiAiComposer models={[{ id: 'gemini', label: 'Gemini 3.5' }]} slashCommands={[{ id: 'review', label: 'review', description: 'Run audit' }]} />
            <MiAiEditor label="AI Draft" value="<p>Select text to launch Ask AI.</p>" />
            <MiQrCode value="https://mimasui.dev/react" variant="rounded" size={160} downloadable />
            <MiSignaturePad label="React Signature" height={140} />
            <MiKanban columns={[{ id: 'todo', title: 'To Do' }, { id: 'done', title: 'Done' }]} cards={[{ id: 'r1', columnId: 'todo', title: 'Ship Phase M6' }]} />
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <MiCopyButton value="npm i @mimas-ui/react" label="Copy CLI" />
              <MiKbd keys={['⌘', 'K']} />
            </div>
            <MiStatCard label="ATS Readiness" value="92%" delta="+14%" trend="up" comparison="vs baseline" />
            <MiSplitPane height="260px">
              <div slot="start" style={{ padding: 12 }}>
                <MiTimeline items={[{ id: '1', title: 'Week 1', status: 'completed' }, { id: '2', title: 'Week 2', status: 'active' }]} compact />
              </div>
              <div slot="end" style={{ padding: 12 }}>
                <MiDiffViewer filename="resume.md" original="Old bullet" modified="Quantified bullet" maxHeight="180px" />
              </div>
            </MiSplitPane>
            <MiEmptyState icon="sparkles" size="sm" title="No saved plans" description="Create your first plan." />
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <MiTimer variant="pill" tone="success" duration={3589} showReset />
              <MiIndicator count={4} variant="danger" pulse>
                <MiButton variant="ghost" size="sm" iconOnly pill aria-label="Notifications">
                  <MiIcon name="bell" size={18} />
                </MiButton>
              </MiIndicator>
            </div>
            <MiSidebar
              brandName="PrepAI"
              height="220px"
              sections={[{ title: 'Nav', items: [{ id: 'home', label: 'Analysis', icon: 'home' }, { id: 'mock', label: 'Mock', icon: 'flame', badge: 'Live', badgeVariant: 'success' }] }]}
              activeId="mock"
            />
            <MiPagination shape="circle" scrollable showArrows={false} showEdges={false} infoFormat="page" infoPosition="end" siblings={7} page={pagerPage} total={14} pageSize={1} onPageChange={(d) => setPagerPage(d.page)} />
            <MiProgress value={60} tone="success" size="xs" flush />
          </div>

          <div slot="panel-forms">
            <MiCard variant="glass">
              <div slot="header">Controlled React 19 Form Controls</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <MiInput type="email" label="Email address" value={email} clearable required onChange={setEmail} />
                <MiSelect label="Primary Role" options={ROLE_OPTIONS} value={role} searchable clearable onChange={setRole} />
                <MiRadioGroup label="License Tier" variant="card" orientation="horizontal" options={TIER_OPTIONS} value={tier} onChange={setTier} />
                <MiTextarea label="Bio" value={bio} maxLength={160} autoResize onChange={setBio} />
                <MiPasswordInput label="Account Password" value={password} generatable onChange={(v) => setPassword(v)} />
                <MiOtpInput label="Verification OTP" length={6} value={otp} onChange={setOtp} />
                <MiSlider label="Target ATS Score" min={40} max={100} unit="%" value={scoreGoal} onChange={setScoreGoal} />
                <MiTagInput label="Skills" value={skills} suggestions={['Angular', 'Vue 3', 'ECharts']} onChange={setSkills} />
                <MiDatePicker label="Target Launch Date" value={launchDate} showPresets clearable onChange={(d) => setLaunchDate(d.value)} />
                <MiCalendar value={launchDate} onChange={setLaunchDate} />
                <MiFileUpload label="Resume Upload" accept=".pdf,.docx" maxSizeMb={5} />
                <MiButtonGroup attached>
                  <MiButton variant="secondary" size="sm">Day</MiButton>
                  <MiButton variant="primary" size="sm">Week</MiButton>
                  <MiButton variant="secondary" size="sm">Month</MiButton>
                </MiButtonGroup>
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  <MiSwitch label="Sound alerts" checked={soundAlerts} sound onChange={setSoundAlerts} />
                  <MiCheckbox label="Accept terms" checked={accepted} onChange={setAccepted} />
                </div>
                <pre style={{ margin: 0, fontSize: 12, opacity: 0.85 }}>
                  {JSON.stringify({ email, role, tier, bio, soundAlerts, accepted }, null, 2)}
                </pre>
              </div>
            </MiCard>
          </div>
        </MiTabs>
      </div>

      <MiDrawer open={drawerOpen} side="right" title="React 19 Drawer" onClose={() => setDrawerOpen(false)}>
        <p style={{ margin: 0 }}>Slide-over panel working identically in React 19, Angular 19, and Vue 3.</p>
        <div slot="footer">
          <MiButton variant="cancel" size="sm" onClick={() => setDrawerOpen(false)}>Close</MiButton>
        </div>
      </MiDrawer>

      <MiDialog
        open={dialogOpen}
        title="Mimas UI v0.1.0 Ready"
        description="Accessible modal with automatic focus trap and Escape close."
        onClose={() => setDialogOpen(false)}
      >
        <p style={{ margin: 0 }}>All 17 components share one Lit core across React 19 and Angular 19.</p>
        <div slot="footer">
          <MiButton variant="secondary" size="sm" onClick={() => setDialogOpen(false)}>Close</MiButton>
          <MiButton variant="primary" size="sm" sound onClick={() => { setDialogOpen(false); fireToast(); }}>Done</MiButton>
        </div>
      </MiDialog>
    </main>
  );
}

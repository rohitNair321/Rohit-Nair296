import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/bar-blocks/mi-bar-blocks-chart.ts',
    'src/glow-area/mi-glow-area-chart.ts',
    'src/radial-score/mi-radial-score-chart.ts',
    'src/radar/mi-radar-chart.ts',
    'src/pie/mi-pie-chart.ts',
    'src/candlestick/mi-candlestick-chart.ts',
    'src/line/mi-line-chart.ts',
    'src/bar/mi-bar-chart.ts',
    'src/activity-rings/mi-activity-rings-chart.ts',
    'src/sparkline/mi-sparkline-chart.ts',
  ],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ['lit', '@mimas-ui/core', 'echarts'],
});

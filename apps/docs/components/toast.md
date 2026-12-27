<script setup lang="ts">
import { miToast } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const code = SNIPPETS.toast;

function fireToast(variant: 'success' | 'error' | 'warning' | 'info' | 'neutral'): void {
  const copy = {
    success: ['Profile Updated', 'All theme tokens synced cleanly.'],
    error: ['Network Error', 'Unable to reach API server. Please retry.'],
    warning: ['Quota Almost Full', '1 free resume analysis remaining today.'],
    info: ['Mimas UI v0.2.0', 'Hover any toast to pause its countdown bar!'],
    neutral: ['Draft Saved', 'Saved locally to browser storage.'],
  } as const;

  const [title, description] = copy[variant];
  miToast[variant](title, description, { sound: variant !== 'neutral', duration: 4000 });
}

function fireActionToast(): void {
  miToast.show({
    variant: 'neutral',
    title: 'Archived 3 components',
    description: 'Moved to workspace archive.',
    duration: 5500,
    action: {
      label: 'Undo',
      onClick: () => miToast.success('Restored', 'All 3 components restored cleanly.', { sound: true }),
    },
  });
}

function firePromiseToast(shouldFail = false): void {
  const task = new Promise<{ routes: number }>((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error('Edge cache timeout'));
      else resolve({ routes: 24 });
    }, 1300);
  });

  void miToast
    .promise(
      task,
      {
        loading: { title: 'Deploying to production...', description: 'Building 24 routes and warming the cache.' },
        success: (res) => ({
          title: 'Deployment Live!',
          description: `Built ${res.routes} routes across global edge.`,
        }),
        error: (err) => ({
          title: 'Deployment Failed',
          description: err instanceof Error ? err.message : 'Unexpected build error',
        }),
      },
      { sound: true }
    )
    .catch(() => {
      // Handled visually by toast error state
    });
}
</script>

# Sound & Promise Toast (`miToast`)

Stacked corner notifications with **`miToast.promise()`** live spinner-to-status morphing, **inline Action buttons** (`Undo`, `Retry`), **Description** support, pause-on-hover countdown bar, optional Web Audio chimes (muted automatically on `loading` and `neutral`), and configurable `--mi-z-toast`.

## Live Playground

<MiDemoCard title="Promise Toast, Action Toast & Semantic Variants" show-controls show-sound>
<div style="display: flex; flex-wrap: wrap; gap: 10px;">
  <mi-button variant="primary" @mi-click="firePromiseToast(false)">Promise (Success)</mi-button>
  <mi-button variant="danger" @mi-click="firePromiseToast(true)">Promise (Error)</mi-button>
  <mi-button variant="secondary" @mi-click="fireActionToast">Action Toast (Undo)</mi-button>
  <mi-button variant="outline" @mi-click="fireToast('neutral')">Neutral</mi-button>
  <mi-button variant="soft" @mi-click="fireToast('success')">Success</mi-button>
  <mi-button variant="outline" @mi-click="fireToast('warning')">Warning</mi-button>
  <mi-button variant="ghost" @mi-click="fireToast('info')">Info</mi-button>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase :snippets="code" />

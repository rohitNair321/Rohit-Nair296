export type MimasColorMode = 'light' | 'dark' | 'system';
export type MimasResolvedMode = 'light' | 'dark';
export type MimasPresetId = 'mimas' | 'modern-blue' | 'warm-earth' | 'orbital-cyan' | 'plum-mint' | (string & {});

export interface MimasThemeState {
  preset: MimasPresetId;
  mode: MimasColorMode;
  resolvedMode: MimasResolvedMode;
}

export interface MimasThemeControllerOptions {
  storagePrefix?: string;
  defaultPreset?: MimasPresetId;
  defaultMode?: MimasColorMode;
  target?: HTMLElement;
}

type Listener = (state: MimasThemeState) => void;

const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

/**
 * Framework-agnostic ThemeController graduated from Rohit-Nair296's ThemeService.
 * Controls `data-mi-preset`, `data-mi-mode`, and runtime CSS custom properties
 * cleanly across Angular, React, Vue, and vanilla HTML.
 */
export class MimasThemeController {
  private readonly presetKey: string;
  private readonly modeKey: string;
  private readonly target: HTMLElement | null;
  private readonly listeners = new Set<Listener>();
  private state: MimasThemeState;

  constructor(options: MimasThemeControllerOptions = {}) {
    const prefix = options.storagePrefix ?? 'mimas-ui';
    this.presetKey = `${prefix}-preset`;
    this.modeKey = `${prefix}-mode`;
    this.target = options.target ?? (isBrowser() ? document.documentElement : null);

    const savedPreset = this.readStorage(this.presetKey) ?? options.defaultPreset ?? 'mimas';
    const savedMode = (this.readStorage(this.modeKey) as MimasColorMode | null) ?? options.defaultMode ?? 'light';

    this.state = {
      preset: savedPreset,
      mode: savedMode,
      resolvedMode: this.resolveMode(savedMode),
    };

    this.applyToDom();
  }

  getState(): MimasThemeState {
    return { ...this.state };
  }

  setPreset(preset: MimasPresetId): void {
    this.state = { ...this.state, preset };
    this.writeStorage(this.presetKey, preset);
    this.applyToDom();
    this.emit();
  }

  setMode(mode: MimasColorMode): void {
    this.state = {
      ...this.state,
      mode,
      resolvedMode: this.resolveMode(mode),
    };
    this.writeStorage(this.modeKey, mode);
    this.applyToDom();
    this.emit();
  }

  toggleMode(): MimasResolvedMode {
    const next: MimasResolvedMode = this.state.resolvedMode === 'dark' ? 'light' : 'dark';
    this.setMode(next);
    return next;
  }

  /**
   * Apply custom CSS tokens dynamically without replacing the preset.
   * Accepts either `primary` or `--mi-primary` keys.
   */
  applyTokens(tokens: Record<string, string>): void {
    if (!this.target) return;
    for (const [key, value] of Object.entries(tokens)) {
      const normalized = key.startsWith('--') ? key : `--mi-${key.replace(/_/g, '-')}`;
      this.target.style.setProperty(normalized, value);
    }
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private resolveMode(mode: MimasColorMode): MimasResolvedMode {
    if (mode !== 'system') return mode;
    if (!isBrowser() || typeof window.matchMedia !== 'function') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private applyToDom(): void {
    if (!this.target) return;
    this.target.setAttribute('data-mi-mode', this.state.resolvedMode);
    if (this.state.preset === 'mimas') {
      this.target.removeAttribute('data-mi-preset');
    } else {
      this.target.setAttribute('data-mi-preset', this.state.preset);
    }
  }

  private emit(): void {
    const snapshot = this.getState();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  private readStorage(key: string): string | null {
    if (!isBrowser()) return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeStorage(key: string, value: string): void {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }
}

let sharedThemeController: MimasThemeController | null = null;

export function getMimasTheme(): MimasThemeController {
  if (!sharedThemeController) {
    sharedThemeController = new MimasThemeController();
  }
  return sharedThemeController;
}

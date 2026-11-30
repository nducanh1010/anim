export type WindowId =
  | "works"
  | "about"
  | "journal"
  | "terminal"
  | "mail"
  | "miniapp-gds"
  | "nfm-telecom"
  | "bi-dashboard"
  | "ai-camera-web"
  | "graveyard"
  | (string & {});

export interface WindowConfig {
  id: WindowId;
  title: string;
  iconName: string;
  label: string;
  defaultPosition: { x: number; y: number };
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  initiallyOpen?: boolean;
}

export interface WindowState extends WindowConfig {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface WindowContextValue {
  windows: Record<WindowId, WindowState>;
  activeWindowId: WindowId | null;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  toggleWindow: (id: WindowId) => void;
  updateWindowPosition: (
    id: WindowId,
    position: { x: number; y: number },
  ) => void;
  updateWindowSize: (
    id: WindowId,
    size: { width: number; height: number },
  ) => void;
  isRainWallpaper: boolean;
  toggleRainWallpaper: () => void;
}

export const INITIAL_WINDOWS: Record<WindowId, WindowConfig> = {
  works: {
    id: "works",
    title: "Works — Selected Projects",
    label: "Works",
    iconName: "folder",
    defaultPosition: { x: 480, y: 46 },
    defaultSize: { width: 780, height: 530 },
    minSize: { width: 480, height: 380 },
    initiallyOpen: false,
  },
  about: {
    id: "about",
    title: "Information about: Nguyễn Đức Anh, ngn.ducanhwork@gmail.com",
    label: "About me",
    iconName: "file-text",
    defaultPosition: { x: 120, y: 70 },
    defaultSize: { width: 720, height: 530 },
    minSize: { width: 480, height: 380 },
    initiallyOpen: false,
  },
  journal: {
    id: "journal",
    title: "Journal — Notes & Writing",
    label: "Journal",
    iconName: "book-open",
    defaultPosition: { x: 220, y: 90 },
    defaultSize: { width: 720, height: 500 },
    minSize: { width: 440, height: 360 },
    initiallyOpen: false,
  },
  terminal: {
    id: "terminal",
    title: "Terminal — anhnd assistant",
    label: "Terminal.app",
    iconName: "terminal",
    defaultPosition: { x: 200, y: 60 },
    defaultSize: { width: 1080, height: 720 },
    minSize: { width: 560, height: 440 },
    initiallyOpen: true,
  },
  mail: {
    id: "mail",
    title: "Mail — Compose Message",
    label: "Mail",
    iconName: "mail",
    defaultPosition: { x: 300, y: 70 },
    defaultSize: { width: 620, height: 570 },
    minSize: { width: 460, height: 440 },
    initiallyOpen: false,
  },
  "miniapp-gds": {
    id: "miniapp-gds",
    title: "MyTV_MiniApp.tsx — Preview",
    label: "MyTV MiniApp",
    iconName: "image",
    defaultPosition: { x: 380, y: 70 },
    defaultSize: { width: 560, height: 520 },
    minSize: { width: 380, height: 340 },
    initiallyOpen: false,
  },
  "nfm-telecom": {
    id: "nfm-telecom",
    title: "nFM_Core.ts — Telecom Alarm Spec",
    label: "nFM Core",
    iconName: "file-text",
    defaultPosition: { x: 440, y: 95 },
    defaultSize: { width: 560, height: 520 },
    minSize: { width: 380, height: 340 },
    initiallyOpen: false,
  },
  "bi-dashboard": {
    id: "bi-dashboard",
    title: "Omni_BI.vue — Preview",
    label: "Omni BI",
    iconName: "image",
    defaultPosition: { x: 320, y: 120 },
    defaultSize: { width: 560, height: 520 },
    minSize: { width: 380, height: 340 },
    initiallyOpen: false,
  },
  "ai-camera-web": {
    id: "ai-camera-web",
    title: "AICamera_Portal.vue — Edge Camera Portal",
    label: "AI Camera Portal",
    iconName: "file-text",
    defaultPosition: { x: 280, y: 100 },
    defaultSize: { width: 560, height: 520 },
    minSize: { width: 380, height: 340 },
    initiallyOpen: false,
  },
  graveyard: {
    id: "graveyard",
    title: "Bin of ideas — The Graveyard",
    label: "Bin of ideas",
    iconName: "trash",
    defaultPosition: { x: 220, y: 60 },
    defaultSize: { width: 800, height: 560 },
    minSize: { width: 440, height: 380 },
    initiallyOpen: false,
  },
};

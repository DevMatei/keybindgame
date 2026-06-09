import shortcutsData from './shortcuts.json';

export interface Shortcut {
    id: string;
    action: string;
    keys: {
        windows: string;
        mac: string;
        linux: string;
    };
    category: string;
    testable: boolean;
}

export const SHORTCUTS = shortcutsData as Shortcut[];
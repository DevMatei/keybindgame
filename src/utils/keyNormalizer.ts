const MODIFIRES = ['ctrl', 'alt', 'shift', 'cmd'];

export function canoicalizeKeyCombo(combo: string): string {
    const parts = combo
        .toLowerCase()
        .replace('option', 'alt')
        .replace('opt', 'alt')
        .split('+')
        .map(p => p.trim());
    const modifiers = parts.filter(p => MODIFIRES.includes(p));
    const mainKey = parts.filter(p => !MODIFIRES.includes(p));
    
    modifiers.sort();

    if (mainKey.length > 0) {
        return [...modifiers, mainKey[0]].join('+');
    }
    return modifiers.join('+');
}

export function getPressedKeyCombo(event: KeyboardEvent): string | null {
    const modifiersKeys = ['Control', 'Shift', 'Alt', 'Meta'];
    if (modifiersKeys.includes(event.key)) {
        return null;
    }

    const modifiers: string[] = [];
    if (event.ctrlKey) modifiers.push('ctrl');
    if (event.altKey) modifiers.push('alt');
    if (event.shiftKey) modifiers.push('shift');
    if (event.metaKey) modifiers.push("cmd");

    let key = event.key;

    if (event.code.startsWith('Digit')) {
        key = event.code.replace('Digit', '');
    } else if (event.code.startsWith('Key')) {
        key = event.code.replace('Key', '').toLowerCase();
    } else if (key === ' ') {
        key = 'space';
    } else if (key === 'ArrowUp') {
        key = "up";
    } else if (key === 'ArrowDown') {
        key = "down";
    } else if (key === 'ArrowLeft') {
        key = 'left';
    } else if (key === 'ArrowRight') {
        key = 'right';
    } else if (key === 'Escape') {
        key = 'esc';
    } else if (key === 'Enter') {
        key = 'enter';
    } else if (key === 'Tab') {
        key = 'tab';
    } else if  (key === 'Backspace') {
        key = 'backspace';
    } else if (key === 'Delete') {
        key = 'delete';
    } else {
        key = key.toLowerCase();
    }

    modifiers.sort();

    return [...modifiers, key].join('+');

}

export function formatReadableCombo(combo: string, os: 'macOS' | 'Windows' | 'Linux'): string {
    const parts = combo.split('+');
    return parts.map(part => {
        if (part === 'cmd') {
            return os === 'macOS' ? '⌘' : 'Win';
        }
        if (part === 'ctrl') {
            return 'Ctrl';
        }
        if (part === 'shift') {
            return 'Shift';
        }
        if (part === 'alt') {
            return os === 'macOS' ? '⌥' : 'Alt';
        }
        if (part === 'space') {
            return 'Space';
        }
        if (part === 'up') return '↑';
        if (part === 'down') return '↓';
        if (part === 'left') return '←';
        if (part === 'right') return '→';
            return part.toUpperCase();
    }).join(' + ');
}
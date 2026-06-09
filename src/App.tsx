import {SHORTCUTS} from './data/shortcuts.ts';

export default function App() {
    return (
        <div className='app-container'>
            <h1>Shortcut Trainer</h1>
            <div style={{marginTop:'20px'}}>
                <h2>Loaded Shortcuts:</h2>
                <ul>
                    {SHORTCUTS.map(s => (
                        <li key={s.id}>
                            <strong>{s.action}</strong> - {s.keys.windows} / {s.keys.mac} / {s.keys.linux}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
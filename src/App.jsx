import React from 'react';
import { AppShell, LayoutCinema, LayoutFlowFirst, LayoutAgentFlow, LayoutOperator, LayoutConsole } from './liveview';

const ACCENTS = {
  indigo: { accent: '#5b5bf7', accentSoft: '#ecedff', accentInk: '#4141e0' },
  green:  { accent: '#16a34a', accentSoft: '#e7f6ec', accentInk: '#0f7a37' },
  amber:  { accent: '#d97706', accentSoft: '#fef3c7', accentInk: '#9a5a05' },
  rose:   { accent: '#e11d48', accentSoft: '#ffe4e9', accentInk: '#a8153a' },
  slate:  { accent: '#334155', accentSoft: '#e2e8f0', accentInk: '#1e293b' },
};

function applyAccent(name) {
  const a = ACCENTS[name] || ACCENTS.indigo;
  document.documentElement.style.setProperty('--accent', a.accent);
  document.documentElement.style.setProperty('--accent-soft', a.accentSoft);
  document.documentElement.style.setProperty('--accent-ink', a.accentInk);
}

const DEFAULTS = {
  accent: 'indigo',
  lidar: false,
  agentStyle: 'chat',
  layout: 'cinema',
  armPos: 'sidebar',
};

export default function App() {
  const [lidar, setLidar] = React.useState(DEFAULTS.lidar);
  const [accent, setAccent] = React.useState(DEFAULTS.accent);
  const [agentStyle, setAgentStyle] = React.useState(DEFAULTS.agentStyle);
  const [layout, setLayout] = React.useState(DEFAULTS.layout);
  const [armPos, setArmPos] = React.useState(DEFAULTS.armPos);
  const [tweaksOn, setTweaksOn] = React.useState(false);

  const LAYOUTS = {
    cinema:    { label: 'Cinema',     cmp: LayoutCinema },
    flowfirst: { label: 'Flow-first', cmp: LayoutFlowFirst },
    agentflow: { label: 'Agent+Flow', cmp: LayoutAgentFlow },
    operator:  { label: 'Operator',   cmp: LayoutOperator },
    console:   { label: 'Console',    cmp: LayoutConsole },
  };
  const LayoutCmp = (LAYOUTS[layout] || LAYOUTS.cinema).cmp;

  React.useEffect(() => { applyAccent(accent); }, [accent]);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === '?' && (e.metaKey || e.ctrlKey)) setTweaksOn((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <div style={{ width: '100vw', height: '100vh' }}>
        <AppShell>
          <LayoutCmp lidar={lidar} setLidar={setLidar} agentStyle={agentStyle} armPos={armPos} />
        </AppShell>
      </div>

      {/* Tweaks panel — toggle with Ctrl+? */}
      <div className={'tweak-panel' + (tweaksOn ? ' on' : '')}>
        <h4>Tweaks</h4>

        <div className="tweak-row">
          <label>Layout</label>
          <div className="segs" style={{ flexWrap: 'wrap', gap: 2 }}>
            {Object.entries(LAYOUTS).map(([k, v]) => (
              <button key={k} className={layout === k ? 'on' : ''}
                onClick={() => setLayout(k)}
                style={{ flex: '1 1 30%', fontSize: 10.5 }}>{v.label}</button>
            ))}
          </div>
        </div>

        <div className="tweak-row">
          <label>Accent color</label>
          <div className="swatches">
            {Object.entries(ACCENTS).map(([k, v]) => (
              <div key={k}
                className={'swatch' + (accent === k ? ' on' : '')}
                style={{ background: v.accent }}
                onClick={() => setAccent(k)}
                title={k} />
            ))}
          </div>
        </div>

        <div className="tweak-row">
          <label>Agent panel style (Operator layout)</label>
          <div className="segs">
            <button className={agentStyle === 'chat' ? 'on' : ''}
              onClick={() => setAgentStyle('chat')}>Chat bubbles</button>
            <button className={agentStyle === 'terminal' ? 'on' : ''}
              onClick={() => setAgentStyle('terminal')}>Terminal</button>
          </div>
        </div>

        <div className="tweak-row">
          <label>Arm controller placement</label>
          <div className="segs">
            <button className={armPos === 'stacked' ? 'on' : ''} onClick={() => setArmPos('stacked')}>Stacked</button>
            <button className={armPos === 'tabs' ? 'on' : ''} onClick={() => setArmPos('tabs')}>Tabs</button>
            <button className={armPos === 'sidebar' ? 'on' : ''} onClick={() => setArmPos('sidebar')}>Sidebar</button>
          </div>
        </div>

        <div className="tweak-row toggle">
          <label>LIDAR overlay</label>
          <div className={'sw' + (lidar ? ' on' : '')} onClick={() => setLidar((v) => !v)} />
        </div>

        <div style={{ marginTop: 4, fontSize: 10, color: 'var(--ink-4)', textAlign: 'center' }}>
          Press Ctrl+? to close
        </div>
      </div>

      {/* Tweaks toggle button */}
      <button
        onClick={() => setTweaksOn((v) => !v)}
        title="Tweaks (Ctrl+?)"
        style={{
          position: 'fixed', bottom: 16, right: tweaksOn ? 272 : 16, zIndex: 201,
          width: 32, height: 32, border: '1px solid var(--border)',
          background: tweaksOn ? 'var(--accent)' : 'var(--surface)',
          color: tweaksOn ? '#fff' : 'var(--ink-3)',
          borderRadius: 8, cursor: 'pointer', fontSize: 14,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,.1)', transition: 'right .15s, background .15s',
        }}>
        ⚙
      </button>
    </>
  );
}

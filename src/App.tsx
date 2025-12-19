import GraphCanvas from './components/GraphCanvas';

export default function App() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <header
        style={{
          height: 48,
          borderBottom: '1px solid #ddd',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 16,
          fontWeight: 600,
        }}
      >
        App Graph Builder
      </header>

      <GraphCanvas />
    </div>
  );
}
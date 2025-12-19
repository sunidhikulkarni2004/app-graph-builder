import { useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
} from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  {
    id: '1',
    position: { x: 100, y: 100 },
    data: { label: 'Service A' },
  },
  {
    id: '2',
    position: { x: 300, y: 250 },
    data: { label: 'Service B' },
  },
  {
    id: '3',
    position: { x: 550, y: 100 },
    data: { label: 'Database' },
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
];

export default function GraphCanvas() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  return (
    <ReactFlowProvider>
      <div style={{ display: 'flex', height: 'calc(100vh - 48px)' }}>
        
        {/* Canvas */}
        <div style={{ flex: 1 }}>
          <ReactFlow
            nodes={initialNodes}
            edges={initialEdges}
            fitView
            onNodeClick={(_, node) => setSelectedNode(node)}
          >
            <Background />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>

        {/* Inspector Panel */}
        <div
          style={{
            width: 260,
            borderLeft: '1px solid #ddd',
            padding: 16,
            background: '#fafafa',
          }}
        >
                            {selectedNode ? (
            <>
              <h3>Service Inspector</h3>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <button>Config</button>
                <button>Metadata</button>
                <button>Logs</button>
              </div>

              {/* Content */}
              <div>
                <p><b>ID:</b> {selectedNode.id}</p>
                <p>
                  <b>Name:</b>{' '}
                  {(selectedNode.data as { label: string }).label}
                </p>
                <p>Status: Active</p>
              </div>
            </>
          ) : (
            <p>Click a node to inspect it</p>
          )}


        </div>

      </div>
    </ReactFlowProvider>
  );
}

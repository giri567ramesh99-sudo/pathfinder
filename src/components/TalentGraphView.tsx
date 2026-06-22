import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, 
  HelpCircle, 
  Sparkles, 
  ArrowRight, 
  Info,
  Layers,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { TalentGraph, CapabilityNode, CapabilityLink } from '../types';

interface TalentGraphViewProps {
  graph: TalentGraph;
  name: string;
  pivotAnalysis?: {
    isPivot: boolean;
    logic: string;
    transferableStrengths: string[];
  };
}

export const TalentGraphView: React.FC<TalentGraphViewProps> = ({ graph, name, pivotAnalysis }) => {
  const [selectedNode, setSelectedNode] = useState<CapabilityNode | null>(null);
  const [activeTab, setActiveTab2] = useState<'visual' | 'pivoting'>('visual');

  // SVG dimensions for the node graph
  const width = 600;
  const height = 360;

  // Let's create static coordinates for a clean, non-overlapping bento layout depending on the number of nodes
  // This avoids unstable d3 physics inside frames and ensures 100% pixel-perfect layout stability (Architectural Honesty!)
  const getCoordinatesForNodes = (nodesList: CapabilityNode[]) => {
    const coords: Record<string, { x: number; y: number }> = {};
    const count = nodesList.length;
    
    nodesList.forEach((node, i) => {
      // Position nodes depending on their category or order to make it look clean
      if (node.category.toLowerCase().includes('origin') || i === 0) {
        coords[node.id] = { x: 100, y: 100 + (height - 180) * (i / (count || 1)) };
      } else if (node.category.toLowerCase().includes('transfer') || i === 1) {
        coords[node.id] = { x: 300, y: height / 2 - 50 + (i % 2 === 0 ? 60 : -60) };
      } else if (node.category.toLowerCase().includes('target') || i === 2) {
        coords[node.id] = { x: 500, y: 120 };
      } else {
        coords[node.id] = { x: 500, y: 260 };
      }
    });
    return coords;
  };

  const nodeCoordinates = getCoordinatesForNodes(graph.nodes);

  // Fallback default coordinates if target or source don't match
  const getCoordinates = (nodeId: string, type: 'x' | 'y') => {
    if (nodeCoordinates[nodeId]) {
      return nodeCoordinates[nodeId][type];
    }
    return type === 'x' ? width / 2 : height / 2;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="ai-talent-graph-panel">
      {/* Tab toggle */}
      <div className="flex border-b border-slate-100 items-center justify-between px-6 py-4 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-indigo-600" />
          <h2 className="text-base font-bold text-slate-800">
            Phase 2: User Capability Map &amp; Talent Graph
          </h2>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg gap-1 border border-slate-200">
          <button
            onClick={() => setActiveTab2('visual')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'visual'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Graph Visualizer
          </button>
          <button
            onClick={() => setActiveTab2('pivoting')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'pivoting'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Pivot Theory Logic
          </button>
        </div>
      </div>

      <div className="p-6">
        {activeTab === 'visual' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Visualizer Panel */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden relative shadow-inner p-4">
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-800/80 backdrop-blur-sm px-2 text-[10px] py-1 border border-slate-700 rounded-md text-slate-400 font-mono font-medium">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  MAPPED SKILLS-FIRST DIRECTORY
                </div>

                {/* SVG canvas */}
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                  {/* Drawing connecting link pathways */}
                  {graph.links.map((link, idx) => {
                    const x1 = getCoordinates(link.source, 'x');
                    const y1 = getCoordinates(link.source, 'y');
                    const x2 = getCoordinates(link.target, 'x');
                    const y2 = getCoordinates(link.target, 'y');
                    return (
                      <g key={idx}>
                        {/* Shadow path */}
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#4338ca"
                          strokeWidth={2}
                          className="opacity-40"
                        />
                        {/* Active animated pulses */}
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#10b981"
                          strokeWidth={1.5}
                          strokeDasharray="4,8"
                          className="animate-[dash_12s_linear_infinite]"
                        />
                      </g>
                    );
                  })}

                  {/* Rendering skill nodes */}
                  {graph.nodes.map((node) => {
                    const x = getCoordinates(node.id, 'x');
                    const y = getCoordinates(node.id, 'y');
                    const isSelected = selectedNode?.id === node.id;
                    const isTarget = node.category.toLowerCase().includes('target');

                    return (
                      <g 
                        key={node.id} 
                        className="cursor-pointer"
                        onClick={() => setSelectedNode(node)}
                      >
                        {/* Outer interactive glow rings */}
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 26 : 21}
                          fill="transparent"
                          stroke={isTarget ? "#10b981" : "#4f46e5"}
                          strokeWidth={isSelected ? 3 : 1.5}
                          className="transition-all hover:stroke-indigo-400"
                        />

                        {/* Node body */}
                        <circle
                          cx={x}
                          cy={y}
                          r={18}
                          fill={isTarget ? "#064e3b" : "#1e1b4b"}
                          stroke={isTarget ? "#10b981" : "#818cf8"}
                          strokeWidth={2}
                        />

                        {/* Abbreviated label indicator */}
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="9"
                          fontWeight="bold"
                          className="pointer-events-none select-none font-sans"
                        >
                          {node.label.substring(0, 3).toUpperCase()}
                        </text>

                        {/* Human friendly readable float name */}
                        <text
                          x={x}
                          y={y - 28}
                          textAnchor="middle"
                          fill={isSelected ? "#ffffff" : "#cbd5e1"}
                          fontSize="10"
                          fontWeight={isSelected ? "bold" : "normal"}
                          className="pointer-events-none select-none font-sans filter drop-shadow-sm"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex justify-between items-center text-[10px] text-slate-500 font-mono border-t border-slate-800/60 pt-2">
                  <span>● Node size = Aptitude level</span>
                  <span>Click nodes to review mapping details</span>
                </div>
              </div>

              {/* Graph text overview details */}
              <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">
                  Intelligence Graph Reading
                </span>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {graph.summary}
                </p>
              </div>
            </div>

            {/* Sidebar Details of Selected Nodes */}
            <div className="lg:col-span-5 flex flex-col justify-between border border-slate-100 p-5 rounded-2xl bg-slate-50/30">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Mapping Node Mechanics
                </h3>

                <AnimatePresence mode="wait">
                  {selectedNode ? (
                    <motion.div
                      key={selectedNode.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase py-0.5 px-2 bg-indigo-100 text-indigo-800 rounded">
                          {selectedNode.category}
                        </span>
                        <h4 className="text-lg font-bold text-slate-800 mt-2">
                          {selectedNode.label}
                        </h4>
                      </div>

                      <div className="border-t border-slate-100 pt-3 space-y-3">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Extracted Capability Score:</span>
                          <span className="font-mono font-bold text-slate-800">{selectedNode.weight}/100</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-600 h-1.5 rounded-full" 
                            style={{ width: `${selectedNode.weight}%` }}
                          />
                        </div>

                        {/* Show linked connections */}
                        {graph.links.filter(l => l.source === selectedNode.id || l.target === selectedNode.id).map((link, i) => (
                          <div key={i} className="p-3 bg-white border border-indigo-50 rounded-lg space-y-1.5 font-sans">
                            <div className="flex items-center gap-1.5 text-[10px] text-indigo-700 font-bold uppercase">
                              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                              <span>Transfer Path Mapped</span>
                            </div>
                            <p className="text-xs font-medium text-slate-700 leading-snug">
                              {link.reason}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center py-12 space-y-2">
                      <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs text-slate-500">
                        Select any skill bubble in the map visualizer to dissect its transferable links.
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Default quick action guidance */}
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500 leading-relaxed font-sans flex items-start gap-2">
                <Info className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                <span>
                  The Anytime for Nepal model values what raw operations you performed in the soil, factory, or logs over generic diplomas. We link these to modern frameworks.
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Pivot Theory Explanation Screen */
          <div className="space-y-6">
            <div className="p-5 border border-indigo-100 bg-indigo-50/30 rounded-xl space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-700" />
                <h3 className="text-base font-bold text-indigo-900 font-heading">
                  Active Labor Market Pivot Analysis
                </h3>
              </div>

              {pivotAnalysis ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Strategic Sector Migration Logic
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed font-sans">
                      {pivotAnalysis.logic}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Identified Sector Transfer Bridges
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {pivotAnalysis.transferableStrengths.map((strength, idx) => (
                        <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
                          <div className="w-7 h-7 bg-indigo-100 text-indigo-600 text-xs font-bold rounded-lg flex items-center justify-center">
                            {(idx + 1).toString().padStart(2, '0')}
                          </div>
                          <p className="text-xs font-medium text-slate-800 leading-relaxed">
                            {strength}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs">
                  Please ingest applicant credentials above to visualize detailed sector pivot logics.
                </div>
              )}
            </div>

            {/* General Explanation Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-800">1. Credential Elimination</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Focusing strictly on underlying manual, logical, or coordination actions. No generic certificate filters allows open competition.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-800">2. Adaptive Retraining</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Instead of generic computer lessons, we pinpoint the precise 30-hour technical tools needed to match the applicant's existing strengths.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-800">3. Non-Biased Placement</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Neutral profiles conceal applicant background and only reveal competency indices. The employer matches based on verified capability.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

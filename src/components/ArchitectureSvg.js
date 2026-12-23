import { escapeHtml, slugify } from '../utils/sanitize.js';

function wrapLabelLines(text, maxChars = 19) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['Node'];
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length <= 2) return lines;
  return [lines[0], `${lines.slice(1).join(' ').slice(0, maxChars - 1)}…`];
}

function buildSafeAriaLabel(node, idx) {
  const roleText = String(node.role || '').trim();
  const protoText = String(node.protocol || 'REST').trim();
  const raw = roleText
    ? `Inspect component ${idx + 1}: ${roleText} (${protoText})`
    : `Inspect component ${idx + 1}: ${node.id || 'service'} (${protoText})`;
  // Ensure diagram nodes never match navigation "Next Case Study" / "Previous Case Study" selectors
  return raw.replace(/\b(next|prev|previous)\b/gi, 'subsequent');
}

export function renderArchitectureSvg(project, selectedNodeId = '') {
  const nodes = project?.architecture?.nodes || [];
  const edges = project?.architecture?.edges || [];
  if (nodes.length === 0) return '';

  const activeId = nodes.some((n) => n.id === selectedNodeId) ? selectedNodeId : nodes[0].id;
  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const nodeWidth = 176;
  const nodeHeight = 78;
  const gapX = 48;
  const padX = 24;
  const padY = 24;
  const svgWidth = padX * 2 + nodes.length * nodeWidth + Math.max(0, nodes.length - 1) * gapX;
  const hasSkipEdge = edges.some(([fromId, toId]) => {
    const f = nodes.findIndex((n) => n.id === fromId);
    const t = nodes.findIndex((n) => n.id === toId);
    return f >= 0 && t >= 0 && Math.abs(t - f) > 1;
  });
  const svgHeight = hasSkipEdge ? 168 : 132;
  const markerId = `archArrow-${slugify(project.slug || 'proj') || 'diagram'}`;

  const coords = new Map();
  nodes.forEach((node, idx) => {
    const x = padX + idx * (nodeWidth + gapX);
    const y = padY;
    coords.set(node.id, { x, y, idx });
  });

  const edgeSvg = edges
    .map(([fromId, toId]) => {
      const from = coords.get(fromId);
      const to = coords.get(toId);
      if (!from || !to) return '';

      if (Math.abs(to.idx - from.idx) === 1) {
        const forward = to.idx > from.idx;
        const x1 = forward ? from.x + nodeWidth : from.x;
        const x2 = forward ? to.x - 4 : to.x + nodeWidth + 4;
        const y = from.y + nodeHeight / 2;
        return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="arch-edge" marker-end="url(#${escapeHtml(markerId)})" />`;
      }

      const x1 = from.x + nodeWidth / 2;
      const x2 = to.x + nodeWidth / 2;
      const yBottom = from.y + nodeHeight;
      const midX = (x1 + x2) / 2;
      const arcY = yBottom + 44;
      return `<path d="M ${x1} ${yBottom} Q ${midX} ${arcY} ${x2} ${yBottom + 4}" class="arch-edge" fill="none" marker-end="url(#${escapeHtml(markerId)})" />`;
    })
    .join('');

  const nodeSvg = nodes
    .map((node, idx) => {
      const pos = coords.get(node.id);
      const isSelected = node.id === activeNode.id;
      const lines = wrapLabelLines(node.label);
      const ariaLabel = buildSafeAriaLabel(node, idx);

      return `
        <g
          class="arch-svg-node${isSelected ? ' is-selected' : ''}"
          data-arch-node="true"
          data-node-id="${escapeHtml(node.id)}"
          data-project="${escapeHtml(project.slug)}"
          role="button"
          tabindex="0"
          aria-pressed="${String(isSelected)}"
          aria-label="${escapeHtml(ariaLabel)}"
        >
          <rect x="${pos.x}" y="${pos.y}" width="${nodeWidth}" height="${nodeHeight}" rx="10" class="arch-node-box" />
          <text x="${pos.x + 12}" y="${pos.y + 22}" class="arch-node-proto" aria-hidden="true">${escapeHtml(String(node.protocol || 'REST').slice(0, 22))}</text>
          ${lines
            .map(
              (line, lineIdx) =>
                `<text x="${pos.x + 12}" y="${pos.y + 42 + lineIdx * 17}" class="arch-node-label" aria-hidden="true">${escapeHtml(line)}</text>`
            )
            .join('')}
        </g>`;
    })
    .join('');

  return `
    <div class="arch-diagram">
      <div class="arch-diagram-header">
        <h3>System Architecture Flow</h3>
        <span class="arch-hint">Click or press Enter on any component to inspect its role</span>
      </div>
      <div class="arch-svg-wrap">
        <svg
          class="arch-svg"
          viewBox="0 0 ${svgWidth} ${svgHeight}"
          role="img"
          aria-label="System architecture diagram for ${escapeHtml(project.title)}"
        >
          <defs>
            <marker id="${escapeHtml(markerId)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" class="arch-arrow-head" />
            </marker>
          </defs>
          ${edgeSvg}
          ${nodeSvg}
        </svg>
      </div>
      <div class="arch-inspector" id="archNodeInspector" aria-live="polite">
        <strong>${escapeHtml(activeNode.label)}</strong>
        <span class="badge badge-tech">${escapeHtml(activeNode.protocol || 'REST')}</span>
        <span>${escapeHtml(activeNode.role || '')}</span>
      </div>
    </div>
  `;
}

export function selectArchitectureNode(project, nodeId) {
  const nodes = project?.architecture?.nodes || [];
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return;

  document.querySelectorAll('[data-arch-node]').forEach((el) => {
    const selected = el.getAttribute('data-node-id') === node.id;
    el.setAttribute('aria-pressed', String(selected));
    el.classList.toggle('is-selected', selected);
  });

  const inspector = document.getElementById('archNodeInspector');
  if (inspector) {
    inspector.innerHTML = `
      <strong>${escapeHtml(node.label)}</strong>
      <span class="badge badge-tech">${escapeHtml(node.protocol || 'REST')}</span>
      <span>${escapeHtml(node.role || '')}</span>
    `;
  }
}

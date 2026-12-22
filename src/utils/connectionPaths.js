// Narrow layouts share a vertical track between the two columns of buttons.
function compactPath(a, b, center) {
  const edge = node => node.offsetLeft < center ? node.offsetLeft + node.offsetWidth : node.offsetLeft;
  const x = edge(a);
  const endX = edge(b);
  const y = a.offsetTop + a.offsetHeight / 2;
  const endY = b.offsetTop + b.offsetHeight / 2;
  const bend = Math.sign(endY - y) * 10;
  return `M${x},${y} Q${center},${y} ${center},${y + bend}
    V${endY - bend} Q${center},${endY} ${endX},${endY}`;
}

function desktopPath(a, b) {
  if (a.offsetLeft > b.offsetLeft) return desktopPath(b, a);
  const x = a.offsetLeft + a.offsetWidth;
  const y = a.offsetTop + a.offsetHeight / 2;
  const end = b.offsetTop + b.offsetHeight / 2;
  const gap = b.offsetLeft - x;
  if (gap < 0) {
    return `M${x},${y} C${x + 30},${y} ${x + 30},${end} ${x},${end}`;
  }
  if (gap < a.offsetWidth) {
    const mid = x + gap / 2;
    return `M${x},${y} C${mid},${y} ${mid},${end} ${b.offsetLeft},${end}`;
  }
  // Route longer links through the space between the headings and nodes.
  return `M${x},${y} C${x + 36},${y} ${x + 12},42 ${x + 48},42
    H${b.offsetLeft - 48} C${b.offsetLeft - 12},42 ${b.offsetLeft - 36},${end} ${b.offsetLeft},${end}`;
}

export function connectionPaths(links, nodes, compact, width) {
  return links.map(([from, to]) => {
    const a = nodes.get(from);
    const b = nodes.get(to);
    const gap = Math.abs(a.offsetLeft - b.offsetLeft);
    const d = compact ? compactPath(a, b, width / 2) : desktopPath(a, b);
    return { from, to, d, adjacent: !compact && gap > 0 && gap < a.offsetWidth * 2 };
  });
}

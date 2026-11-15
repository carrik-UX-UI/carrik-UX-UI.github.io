import { useEffect } from "react";

const nodes = ["node-group-scan", "node-group-ocr", "node-group-script", "node-group-upload", "node-group-logging"];

export function ProcessFlow() {
  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const highlight = (id: string) => {
      nodes.forEach((node) => document.getElementById(node)?.classList.remove("active"));
      document.getElementById(id)?.classList.add("active");
    };

    const center = (id: string) => {
      const group = document.getElementById(id);
      const rect = group?.querySelector(".node-rect");
      const svg = document.querySelector("#automation-demo-container svg");
      const container = document.getElementById("automation-demo-container");
      if (!rect || !(rect instanceof SVGGraphicsElement) || !(svg instanceof SVGSVGElement) || !container) {
        return { x: 0, y: 0 };
      }
      const bbox = rect.getBBox();
      const svgRect = svg.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const scaleX = svgRect.width / svg.viewBox.baseVal.width;
      const scaleY = svgRect.height / svg.viewBox.baseVal.height;
      return {
        x: (bbox.x + bbox.width / 2) * scaleX + (svgRect.left - containerRect.left),
        y: (bbox.y + bbox.height / 2) * scaleY + (svgRect.top - containerRect.top),
      };
    };

    const place = (id: string, nodeId: string, show: boolean, side: "above" | "right" = "above") => {
      const icon = document.getElementById(id);
      if (!icon) return;
      const pos = center(nodeId);
      const rect = document.getElementById(nodeId)?.querySelector(".node-rect");
      const svg = document.querySelector("#automation-demo-container svg");
      let left = pos.x;
      let top = pos.y;
      let transform = "translate(-50%, -100%)";
      if (rect instanceof SVGGraphicsElement && svg instanceof SVGSVGElement) {
        const svgRect = svg.getBoundingClientRect();
        const scaleX = svgRect.width / svg.viewBox.baseVal.width;
        const scaleY = svgRect.height / svg.viewBox.baseVal.height;
        const box = rect.getBBox();
        if (side === "right") {
          left = pos.x + (box.width / 2) * scaleX + 8;
          top = pos.y;
          transform = "translate(0, -50%)";
        } else {
          top = pos.y - (box.height / 2) * scaleY - 8;
        }
      }
      icon.style.transition = "left 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55), top 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55), opacity 0.3s ease";
      icon.style.left = `${left}px`;
      icon.style.top = `${top}px`;
      icon.style.transform = transform;
      icon.style.opacity = show ? "1" : "0";
    };

    const cycle = () => {
      const doc = document.getElementById("documentIcon");
      const excel = document.getElementById("excelIcon");
      if (doc) {
        doc.style.transition = "none";
        doc.style.opacity = "0";
      }
      if (excel) {
        excel.style.transition = "none";
        excel.style.opacity = "0";
      }
      nodes.forEach((node) => document.getElementById(node)?.classList.remove("active"));

      let delay = 100;
      later(() => {
        place("documentIcon", nodes[0], true);
        highlight(nodes[0]);
      }, delay);
      delay += 1000;
      later(() => {
        place("documentIcon", nodes[1], true);
        highlight(nodes[1]);
      }, delay);
      delay += 1000;
      later(() => {
        place("documentIcon", nodes[2], true);
        highlight(nodes[2]);
      }, delay);
      delay += 1000;
      later(() => {
        place("excelIcon", nodes[4], true, "right");
        highlight(nodes[4]);
      }, delay);
      delay += 1000;
      later(() => {
        if (excel) excel.style.opacity = "0";
        document.getElementById(nodes[4])?.classList.remove("active");
      }, delay);
      delay += 500;
      later(() => {
        place("documentIcon", nodes[3], true);
        highlight(nodes[3]);
      }, delay);
      delay += 1000;
      later(() => {
        if (doc) doc.style.opacity = "0";
        nodes.forEach((node) => document.getElementById(node)?.classList.remove("active"));
        later(cycle, 3000);
      }, delay);
    };

    later(cycle, 400);
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className="svg-container" id="automation-demo-container">
      <svg width="650" height="250" viewBox="0 0 650 250" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#607d8b" />
          </marker>
        </defs>
        <g id="node-group-scan" className="svg-node-group">
          <rect x="20" y="70" width="120" height="60" rx="8" ry="8" className="node-rect" />
          <text x="80" y="100" className="node-text">Scan</text>
        </g>
        <g id="node-group-ocr" className="svg-node-group">
          <rect x="180" y="70" width="120" height="60" rx="8" ry="8" className="node-rect" />
          <text x="240" y="100" className="node-text">OCR &amp; Rename</text>
        </g>
        <g id="node-group-script" className="svg-node-group">
          <rect x="340" y="70" width="120" height="60" rx="8" ry="8" className="node-rect" />
          <text x="400" y="100" className="node-text">Python Script</text>
        </g>
        <g id="node-group-upload" className="svg-node-group">
          <rect x="500" y="70" width="120" height="60" rx="8" ry="8" className="node-rect" />
          <text x="560" y="100" className="node-text">Web Upload</text>
        </g>
        <g id="node-group-logging" className="svg-node-group">
          <rect x="340" y="160" width="120" height="60" rx="8" ry="8" className="node-rect" />
          <text x="400" y="190" className="node-text">Logging (Excel)</text>
        </g>
        <line x1="145" y1="100" x2="172" y2="100" className="arrow-line-svg" markerEnd="url(#arrowhead)" />
        <line x1="305" y1="100" x2="332" y2="100" className="arrow-line-svg" markerEnd="url(#arrowhead)" />
        <line x1="465" y1="100" x2="492" y2="100" className="arrow-line-svg" markerEnd="url(#arrowhead)" />
        <line x1="400" y1="130" x2="400" y2="152" className="arrow-line-svg" markerEnd="url(#arrowhead)" />
      </svg>
      <i id="documentIcon" className="fas fa-file-alt svg-icon" style={{ opacity: 0 }} />
      <i id="excelIcon" className="fas fa-file-excel svg-icon excel" style={{ opacity: 0 }} />
    </div>
  );
}

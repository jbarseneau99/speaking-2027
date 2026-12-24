import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { OppEdge, OppEdgeType, OppNode, OppNodeKind } from "../graph";

const NODE_COLOR: Record<OppNodeKind, number> = {
  person: 0xc6a36a,
  org: 0xd4785a,
  event: 0x7dba8a,
  place: 0x8aa0b8,
  opportunity: 0x8eb4e0,
};

const EDGE_COLOR: Record<OppEdgeType, number> = {
  relationship: 0xc6a36a,
  communication: 0x7eb6d9,
  interest: 0xd4b06a,
  investment: 0xe08a62,
  event: 0x8fbf9a,
};

interface Graph3DProps {
  nodes: OppNode[];
  edges: OppEdge[];
  selectedId: string | null;
  highlightIds: Set<string>;
  onSelect: (id: string) => void;
  resetToken: number;
}

interface SimNode {
  id: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function seedPosition(index: number, total: number): { x: number; y: number; z: number } {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / Math.max(total, 1));
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  const radius = 18 + (index % 5);
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.sin(phi) * Math.sin(theta),
    z: radius * Math.cos(phi),
  };
}

export function Graph3D({ nodes, edges, selectedId, highlightIds, onSelect, resetToken }: Graph3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);
  selectedRef.current = selectedId;
  onSelectRef.current = onSelect;
  const apiRef = useRef<{
    reset: () => void;
    focus: (id: string) => void;
  } | null>(null);
  const [failed, setFailed] = useState(() => !webglAvailable());

  useEffect(() => {
    if (failed) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1410);
    scene.fog = new THREE.Fog(0x1a1410, 48, 110);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 240);
    camera.position.set(0, 10, 52);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth || 640, host.clientHeight || 480);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 12;
    controls.maxDistance = 120;

    scene.add(new THREE.AmbientLight(0xf6f1e7, 0.72));
    const key = new THREE.DirectionalLight(0xffe6bf, 1.05);
    key.position.set(18, 24, 16);
    scene.add(key);
    const fill = new THREE.PointLight(0xc6a36a, 0.55, 120);
    fill.position.set(-20, -8, 18);
    scene.add(fill);

    const sim: SimNode[] = nodes.map((node, index) => {
      const point = seedPosition(index, nodes.length);
      return { id: node.id, ...point, vx: 0, vy: 0, vz: 0 };
    });
    const simById = new Map(sim.map((item) => [item.id, item]));

    const nodeMeshes = new Map<string, THREE.Mesh>();
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    for (const node of nodes) {
      const geometry =
        node.kind === "person"
          ? new THREE.SphereGeometry(1.15, 20, 16)
          : node.kind === "org"
            ? new THREE.BoxGeometry(1.7, 1.7, 1.7)
            : node.kind === "opportunity"
              ? new THREE.TetrahedronGeometry(1.45)
              : node.kind === "place"
                ? new THREE.CylinderGeometry(1.05, 1.05, 1.7, 18)
                : new THREE.OctahedronGeometry(1.35);
      const material = new THREE.MeshStandardMaterial({
        color: NODE_COLOR[node.kind],
        emissive: highlightIds.has(node.id) ? 0x5a3d16 : 0x000000,
        emissiveIntensity: highlightIds.has(node.id) ? 0.55 : 0,
        metalness: 0.18,
        roughness: 0.38,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.id = node.id;
      nodeMeshes.set(node.id, mesh);
      nodeGroup.add(mesh);
    }

    const edgeGroup = new THREE.Group();
    scene.add(edgeGroup);
    const edgeLines: { edge: OppEdge; line: THREE.Line; arrow: THREE.Mesh }[] = [];

    for (const edge of edges) {
      const color = EDGE_COLOR[edge.type];
      const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: highlightIds.has(edge.id) ? 0.95 : 0.55,
      });
      const line = new THREE.Line(geometry, material);
      const arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.48, 1.35, 10),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.18 }),
      );
      edgeGroup.add(line);
      edgeGroup.add(arrow);
      edgeLines.push({ edge, line, arrow });
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoverId: string | null = null;
    let frame = 0;
    let running = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const width = host.clientWidth || 640;
      const height = host.clientHeight || 480;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const applyLayout = () => {
      for (const item of sim) {
        const mesh = nodeMeshes.get(item.id);
        if (!mesh) continue;
        mesh.position.set(item.x, item.y, item.z);
        const selected = item.id === selectedRef.current;
        mesh.scale.setScalar(selected ? 1.35 : 1);
      }
      for (const item of edgeLines) {
        const from = simById.get(item.edge.from);
        const to = simById.get(item.edge.to);
        if (!from || !to) continue;
        const start = new THREE.Vector3(from.x, from.y, from.z);
        const end = new THREE.Vector3(to.x, to.y, to.z);
        const dir = end.clone().sub(start);
        const length = dir.length() || 1;
        dir.multiplyScalar(1 / length);
        const tip = end.clone().sub(dir.clone().multiplyScalar(1.7));
        const positions = item.line.geometry.getAttribute("position") as THREE.BufferAttribute;
        positions.setXYZ(0, start.x, start.y, start.z);
        positions.setXYZ(1, tip.x, tip.y, tip.z);
        positions.needsUpdate = true;
        item.line.geometry.computeBoundingSphere();
        item.arrow.position.copy(end.clone().sub(dir.clone().multiplyScalar(1.15)));
        item.arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      }
    };

    const tick = () => {
      const n = sim.length;
      for (let i = 0; i < n; i += 1) {
        for (let j = i + 1; j < n; j += 1) {
          const a = sim[i];
          const b = sim[j];
          let dx = a.x - b.x;
          let dy = a.y - b.y;
          let dz = a.z - b.z;
          const distSq = dx * dx + dy * dy + dz * dz || 0.01;
          const force = 28 / distSq;
          const dist = Math.sqrt(distSq);
          dx /= dist;
          dy /= dist;
          dz /= dist;
          a.vx += dx * force;
          a.vy += dy * force;
          a.vz += dz * force;
          b.vx -= dx * force;
          b.vy -= dy * force;
          b.vz -= dz * force;
        }
      }
      for (const edge of edges) {
        const a = simById.get(edge.from);
        const b = simById.get(edge.to);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        const pull = (dist - 11) * 0.012;
        a.vx += (dx / dist) * pull;
        a.vy += (dy / dist) * pull;
        a.vz += (dz / dist) * pull;
        b.vx -= (dx / dist) * pull;
        b.vy -= (dy / dist) * pull;
        b.vz -= (dz / dist) * pull;
      }
      for (const item of sim) {
        item.vx += -item.x * 0.004;
        item.vy += -item.y * 0.004;
        item.vz += -item.z * 0.004;
        item.vx *= 0.82;
        item.vy *= 0.82;
        item.vz *= 0.82;
        item.x += item.vx;
        item.y += item.vy;
        item.z += item.vz;
      }
    };

    for (let i = 0; i < (reduce ? 50 : 120); i += 1) tick();
    applyLayout();

    const reset = () => {
      camera.position.set(0, 10, 52);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    const focus = (id: string) => {
      const item = simById.get(id);
      if (!item) return;
      controls.target.set(item.x, item.y, item.z);
      camera.position.set(item.x + 8, item.y + 6, item.z + 16);
      controls.update();
    };

    apiRef.current = { reset, focus };
    reset();

    const setPointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pick = () => {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...nodeMeshes.values()], false);
      return hits[0]?.object.userData.id as string | undefined;
    };

    const onMove = (event: PointerEvent) => {
      setPointer(event);
      const id = pick() ?? null;
      hoverId = id;
      renderer.domElement.style.cursor = id ? "pointer" : "grab";
      const tooltip = tooltipRef.current;
      if (!tooltip) return;
      if (!id) {
        tooltip.hidden = true;
        return;
      }
      const node = nodes.find((item) => item.id === id);
      tooltip.hidden = false;
      tooltip.textContent = node ? `${node.label} · ${node.role}` : id;
      tooltip.style.left = `${event.offsetX + 14}px`;
      tooltip.style.top = `${event.offsetY + 14}px`;
    };

    const onClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      const id = pick();
      if (id) {
        onSelectRef.current(id);
        focus(id);
      }
    };

    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("click", onClick);

    const animate = () => {
      if (!running) return;
      frame = window.requestAnimationFrame(animate);
      applyLayout();
      if (hoverId) {
        const mesh = nodeMeshes.get(hoverId);
        if (mesh) mesh.scale.setScalar(1.2);
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      apiRef.current = null;
    };
  }, [nodes, edges, highlightIds, failed]);

  useEffect(() => {
    apiRef.current?.reset();
  }, [resetToken]);

  const primedFocus = useRef(false);
  useEffect(() => {
    if (!primedFocus.current) {
      primedFocus.current = true;
      return;
    }
    if (selectedId) apiRef.current?.focus(selectedId);
  }, [selectedId]);

  if (failed) {
    return (
      <div className="graph3d-fallback">
        <p>WebGL is unavailable in this browser. Use the List view to inspect the directed graph.</p>
      </div>
    );
  }

  return (
    <div className="graph3d-canvas" ref={hostRef}>
      <div className="graph3d-tooltip" ref={tooltipRef} hidden />
    </div>
  );
}

import { init, importNavMesh, NavMeshQuery, NavMesh } from 'recast-navigation';
export class Nav { m!: NavMesh; q!: NavMeshQuery; private he = { x: 2, y: 2.2, z: 2 };
  async load(b: Uint8Array) { await init(); this.m = importNavMesh(b).navMesh; this.q = new NavMeshQuery(this.m, { maxNodes: 4096 }); }
  near(x: number, y: number, z: number, ex = 2, ey = 2.2) { const h = this.he; h.x = h.z = ex; h.y = ey; const r = this.q.findClosestPoint({ x, y, z }, { halfExtents: h }); return r.success && r.polyRef ? r : null; }
  path(a: number[], b: number[], max = 256): number[][] | null { const r = this.q.computePath({ x: a[0], y: a[1], z: a[2] }, { x: b[0], y: b[1], z: b[2] }, { halfExtents: { x: 2.2, y: 2.4, z: 2.2 }, maxPathPolys: max, maxStraightPathPoints: 64 }); if (!r.success || !r.path || r.path.length < 2) return null; return r.path.map(p => [p.x, p.y, p.z]); }
  slide(ref: number, p: number[], t: number[]) { const r = (this.q as any).moveAlongSurface(ref, { x: p[0], y: p[1], z: p[2] }, { x: t[0], y: t[1], z: t[2] }); if (!r.success) return null; const o = r.resultPosition, v = r.visited, rf = v && v.length ? v[v.length - 1] : ref; const h = (this.q as any).getPolyHeight(rf, o); return { ref: rf, x: o.x, y: h.success ? h.height : o.y, z: o.z }; }
  rand(x: number, y: number, z: number, r: number) { const s = this.near(x, y, z, 6, 5); if (!s) return null; const q = this.q.findRandomPointAroundCircle(s.point, r, { startRef: s.polyRef }); return q.success ? { ref: q.randomPolyRef, p: q.randomPoint } : null; }
}

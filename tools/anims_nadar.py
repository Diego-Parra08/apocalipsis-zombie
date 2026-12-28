# Añade a public/c/anims.bin las animaciones de nadar de la Universal Animation Library (Quaternius, CC0). Usa las funciones de anims.py sin pasar por Blender
import re, sys, json, struct, numpy as np
src = open('tools/anims.py').read(); src = src[:src.index("skip={'A_TPose'")]; src = re.sub(r"if len\(sys\.argv\).*\n", "", src); exec(src)
for g in gs:
    for a in g.j['animations']:
        if a['name'] not in ('Swim_Fwd_Loop', 'Swim_Idle_Loop'): continue
        d = dur(g, a); n = max(1, int(round(d * FPS))) + 1; W = g.world(a, np.linspace(0, d, n)); D = np.stack([W[MAP[j]][0] @ T0[MAP[j]][0][0].T for j in J], 1); hip = W['pelvis'][1] - S['Pelvis']; finish(a['name'], D, hip, S['Pelvis'][1], None, (n - 1) / d, True)
F = 'public/c/anims.bin'; b = open(F, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); buf = bytearray(b[4 + n:]); assert h['joints'] == list(J) and h['parents'] == list(P)
for c in clips:
    if any(q['name'] == c['name'] for q in h['clips']): continue
    h['clips'].append(dict(name=c['name'], n=c['n'], fps=round(c['fps'], 3), loop=True, speed=0, off=len(buf))); buf += c['hip'].astype('<f4').tobytes(); buf += np.round(c['Q'] * 32767).astype('<i2').tobytes()
t = json.dumps(h, separators=(',', ':')).encode(); t += b' ' * ((4 - len(t) % 4) % 4); open(F, 'wb').write(struct.pack('<I', len(t)) + t + bytes(buf)); print(len(h['clips']), 'clips', len(buf))

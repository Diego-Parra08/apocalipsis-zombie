# Revisa las voces: un reconocedor de voz (Whisper) escucha cada clip y, los que no se entienden bien, se vuelven a grabar varias veces y se queda la mejor toma
# Uso: python3 tools/voces_revisa.py <carpeta con los modelos> [minimo de parecido, 0 a 1]
import sys, os, re, subprocess, difflib, unicodedata, sherpa_onnx, soundfile as sf, numpy as np
D = sys.argv[1]; MIN = float(sys.argv[2]) if len(sys.argv) > 2 else .93; src = open('tools/voces.py').read(); src = src[:src.index('tot = 0; TX = {}')].replace("M = {'d': carga('davefx'), 's': carga('sharvard')}", ''); exec(src)
import json
def modelo(n, ns, nw):
    d = f'{D}/vits-piper-es_ES-{n}-medium'; return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f'{d}/es_ES-{n}-medium.onnx', tokens=f'{d}/tokens.txt', data_dir=f'{d}/espeak-ng-data', noise_scale=ns, noise_scale_w=nw), num_threads=2)))
w = f'{D}/sherpa-onnx-whisper-base'; R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{w}/base-encoder.int8.onnx', decoder=f'{w}/base-decoder.int8.onnx', tokens=f'{w}/base-tokens.txt', language='es', task='transcribe', num_threads=2)
def pasa(f): return subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
def oye(f): s = R.create_stream(); a = np.frombuffer(pasa(f), dtype=np.float32); s.accept_waveform(16000, np.concatenate([np.zeros(4800, np.float32), a, np.zeros(8000, np.float32)])); R.decode_stream(s); return s.result.text
def limpia(t): t = unicodedata.normalize('NFD', t.lower()); return re.sub(r'[^a-z0-9 ]', '', ''.join(c for c in t if unicodedata.category(c) != 'Mn')).split()
def nota(t, o): a, b = ''.join(limpia(t)), ''.join(limpia(o)); return difflib.SequenceMatcher(None, a, b).ratio()
T = [(ch, k, t) for ch in V for k, t in [*zip(K, F[ch]), *[(f'p{i}', q) for i, q in enumerate(PING)]]]; antes = {}; malos = []
for ch, k, t in T:
    o = oye(f'{OUT}/{ch}/{k}.mp3'); n = nota(t, o); antes[ch, k] = n
    if n < MIN: malos.append((n, ch, k, t, o))
print(f'{len(T)} clips, parecido medio {100 * sum(antes.values()) / len(T):.1f} %, por debajo de {MIN}: {len(malos)}'); G = {}
for ns, nw in [(.55, .6), (.4, .4)]:
    for q, n in [('d', 'davefx'), ('s', 'sharvard')]: G[q, ns] = modelo(n, ns, nw)
ahora = dict(antes)
for n0, ch, k, t, o0 in sorted(malos):
    m, sp, tono, vel = V[ch]; me, mf = n0, None
    for i in range(10):
        a = G[m, .55 if i % 2 else .4].generate(t, sid=sp, speed=vel * [1, .95, .9, .86, .93][i % 5]); x, f = f'/tmp/vr_{i}.wav', f'/tmp/vr_{i}.mp3'; sf.write(x, a.samples, a.sample_rate)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', x, '-af', f'asetrate={int(a.sample_rate * tono)},aresample=24000,atempo={1 / tono:.4f},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=95,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '40k', f], check=True); q = nota(t, oye(f))
        if q > me + .01: me, mf = q, open(f, 'rb').read()
        if me > .985: break
    if mf: open(f'{OUT}/{ch}/{k}.mp3', 'wb').write(mf)
    ahora[ch, k] = me; print(f'{ch}/{k}: {n0:.2f} -> {me:.2f}  {t}' + ('' if me >= MIN else f'   (se oye: {o0})'))
print(f'parecido medio {100 * sum(ahora.values()) / len(T):.1f} %, por debajo de {MIN}: {sum(v < MIN for v in ahora.values())}')

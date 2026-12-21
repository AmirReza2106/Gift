"""Generate small self-synthesized ambient placeholder tracks (royalty-free,
created procedurally — not copyrighted material). User replaces them later
by editing TRACKS in app.js and dropping real files into birthday-site/public/audio/.
"""
from pathlib import Path
import math, struct, wave

SR = 22050
PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUT = PROJECT_ROOT / 'birthday-site' / 'public' / 'audio'

def pad(name, freqs, seconds):
    n = int(SR * seconds)
    frames = bytearray()
    for i in range(n):
        t = i / SR
        # slow amplitude breathing per partial
        v = 0.0
        for k, f in enumerate(freqs):
            vib = 1.0 + 0.0025 * math.sin(2 * math.pi * (0.07 + 0.03 * k) * t)
            env = 0.5 + 0.5 * math.sin(2 * math.pi * (0.05 + 0.02 * k) * t + k)
            v += math.sin(2 * math.pi * f * vib * t) * env / len(freqs)
        # gentle global fade in/out
        fade = min(1.0, t / 3.0, (seconds - t) / 3.0)
        # soft saturation to avoid harsh peaks
        v = math.tanh(v * 1.4) * 0.55 * fade
        frames += struct.pack('<h', int(v * 32767))
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / name), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(bytes(frames))
    print(name, seconds, 's')

pad('track-01.wav', [110.0, 164.81, 220.0, 329.63], 40)   # warm Am-ish pad
pad('track-02.wav', [ 87.31, 130.81, 174.61, 261.63], 34)  # soft F-ish pad
pad('track-03.wav', [ 98.0, 146.83, 196.0, 293.66], 28)    # calm G-ish pad

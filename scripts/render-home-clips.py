#!/usr/bin/env python3
"""Renders the homepage's app clips (Dec 2026). Same method as driveschoolpro.com's render-home-clips.py: each step opens
on the whole phone screen, then moves in on the part that matters. The words for each step are HTML on the page
(src/components/home/PhoneClip.astro), not burned in.

Usage: render-home-clips.py <site checkout> [clip name ...]     needs ffmpeg, numpy, Pillow. One process per clip.
Footage: reference/beltmanager/demo-video-2026-12-us/footage (US cut, fictional school). Coordinates are in a
780-wide phone screen. The grey dot in three of the recordings is the tap marker already in the footage.
"""
import os, subprocess, sys
from multiprocessing import Process
import numpy as np
from PIL import Image, ImageDraw

APP = os.path.expanduser('~/Projects-code/reference/beltmanager/demo-video-2026-12-us/footage/')
SW, SH = 780, 1688
OW, OH = 864, 1080                 # clip, 4:5
FPS, FADE, MOVE = 30, 0.2, 0.6
MX, MY = 137, 38                    # space around the phone in the wide shot
BG, BEZEL, DOT = (230, 232, 239), (20, 22, 31), (240, 83, 14)
WIDE = (-MX, -MY, SW + 2 * MX)      # camera: left, top, width. Height is always width * 5/4.

# scene: src, from, to, hold (s, first frame), cams [(time in scene, camera)], taps [(time in scene, x, y)]
CLIPS = {
    'take-attendance': [
        dict(src='register', a=0.2, b=1.05, hold=1.7, cams=[(0, WIDE), (0.9, (0, 240, 780))]),
        dict(src='register', a=2.1, b=4.7, hold=0.7, cams=[(0, WIDE), (0.7, (0, 330, 780))]),
        dict(src='register', a=5.8, b=8.5, hold=0, cams=[(0, WIDE), (0.5, (0, 700, 780))]),
    ],
    'add-to-a-group': [
        dict(src='groups', a=0.2, b=1.4, hold=1.4, cams=[(0, WIDE), (0.9, (0, 230, 780))]),
        dict(src='groups', a=2.3, b=4.9, hold=0.2, cams=[(0, WIDE), (0.7, (20, 40, 740))]),
        dict(src='groups', a=6.7, b=10.4, hold=0, cams=[(0, WIDE), (0.6, (0, 130, 780))]),
    ],
    'parent-app': [
        dict(src='app', a=13.7, b=14.8, hold=1.9, cams=[(0, WIDE), (0.9, (0, 110, 780))]),
        dict(src='app', a=23.7, b=26.4, hold=0.4, cams=[(0, WIDE), (0.6, (0, 110, 780))], taps=[(1.42, 624, 608)]),
        dict(src='app', a=29.5, b=32.2, hold=0, cams=[(0, (0, 110, 780))], taps=[(0.43, 624, 557)]),
    ],
    'belt-test': [
        dict(src='grading', a=1.8, b=2.95, hold=1.3, cams=[(0, WIDE), (0.8, (0, 440, 780))]),
        dict(src='grading', a=3.3, b=4.5, hold=0.9, cams=[(0, (0, 440, 780))]),
        dict(src='grading', a=9.0, b=11.1, hold=0.8, cams=[(0, WIDE), (0.7, (0, 713, 780))]),
    ],
}

def frames(src, a, b):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(a), '-i', f'{APP}{src}.mp4', '-t', str(b - a),
           '-vf', f'fps={FPS},scale={SW}:-2:flags=lanczos,crop={SW}:{SH}:0:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    while len(buf := p.stdout.read(SW * SH * 3)) == SW * SH * 3:
        yield Image.frombuffer('RGB', (SW, SH), buf)
    p.wait()

def ease(x):
    x = min(max(x, 0), 1)
    return x * x * (3 - 2 * x)

def camera(cams, t):
    cur = cams[0][1]
    for at, to in cams[1:]:
        k = ease((t - at) / MOVE)
        cur = tuple(c + (n - c) * k for c, n in zip(cur, to))
    return cur

WW, WH = SW + 2 * MX, SH + 2 * MY      # taller than the wide shot, so a close-up can reach the foot of the screen
base = Image.new('RGB', (WW, WH), BG)
ImageDraw.Draw(base).rounded_rectangle([MX - 13, MY - 13, MX + SW + 13, WH + 200], 65, fill=BEZEL)
mask = Image.new('L', (SW, SH), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, SW, SH + 200], 52, fill=255)

def scene(s):
    first, body = None, list(frames(s['src'], s['a'], s['b']))
    seq = [body[0]] * round(s['hold'] * FPS) + body
    for i, screen in enumerate(seq):
        t = i / FPS
        world = base.copy()
        world.paste(screen, (MX, MY), mask)
        for at, x, y in s.get('taps', []):
            k = (t - at) / 0.55
            if 0 <= k <= 1:
                r = 27 + 20 * k
                dot = Image.new('L', (200, 200), 0)
                ImageDraw.Draw(dot).ellipse([100 - r, 100 - r, 100 + r, 100 + r], fill=int(170 * (1 - k ** 3)))
                world.paste(DOT, (MX + x - 100, MY + y - 100), dot)
        l, top, w = camera(s['cams'], t)
        l, top = l + MX, top + MY
        l = min(max(l, 0), WW - w); top = min(max(top, 0), WH - w * 1.25)
        yield world.resize((OW, OH), Image.LANCZOS, box=(l, top, l + w, top + w * 1.25), reducing_gap=None)

def render(name, repo):
    out = f'{repo}/public/videos/home/{name}.mp4'
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-',
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryslow', '-threads', '3', '-crf', '30',
        '-profile:v', 'high', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    n, starts, tail, nf, poster = 0, [], [], round(FADE * FPS), None
    for s in CLIPS[name]:
        fr = [np.asarray(f) for f in scene(s)]
        starts.append(round(n / FPS, 2))
        for j, old in enumerate(tail):                       # cross-fade the end of the last scene into this one
            k = (j + 1) / (nf + 1)
            fr[j] = (old * (1 - k) + fr[j] * k).astype(np.uint8)
        if poster is None: poster = fr[0]
        tail = fr[-nf:] if s is not CLIPS[name][-1] else []
        for f in (fr[:-nf] if tail else fr):
            enc.stdin.write(f.tobytes()); n += 1
    enc.stdin.close(); enc.wait()
    Image.fromarray(poster).save(f'{repo}/public/videos/home/{name}-poster.webp', quality=78, method=6)
    # "scenes start at" are the `at` values the page's steps need (src/components/home/content.ts).
    print(f'{name}: scenes start at {starts}, {n / FPS:.1f} s, {os.path.getsize(out) // 1024} KB', flush=True)

if __name__ == '__main__':
    repo, names = sys.argv[1], sys.argv[2:] or list(CLIPS)
    jobs = [Process(target=render, args=(n, repo)) for n in names]
    [j.start() for j in jobs]; [j.join() for j in jobs]
    sys.exit(any(j.exitcode for j in jobs))

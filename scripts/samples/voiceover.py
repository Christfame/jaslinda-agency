import sys, json, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin"); voice = sys.argv[1]
LINES = [
 (0.7,  "Welcome to Jaslinda Agency, where we meet all your needs."),
 (6.2,  "From website design, to everything your business runs on."),
 (9.8,  "Websites that turn visitors into customers."),
 (13.2, "AI automation that handles the busywork."),
 (16.6, "Video that people actually watch."),
 (20.0, "Branding and design that stands out."),
 (23.4, "Marketing that gets noticed."),
 (26.8, "Online stores people love to buy from."),
 (30.2, "Book publishing for authors."),
 (33.6, "Travel and O.T.A. platforms."),
 (37.0, "Virtual assistance, handled."),
 (40.4, "And S.E.O. that gets you found."),
 (44.0, "Jaslinda Agency. Let's build what's next."),
]
out = []
for i, (t, txt) in enumerate(LINES):
    a, sr = k.create(txt, voice=voice, speed=1.0, lang="en-us")
    sf.write(f"v_{i}.wav", a, sr); d = len(a)/sr
    out.append([t, f"v_{i}.wav", d]); print(i, t, round(d, 2), "ends", round(t+d, 2), txt)
json.dump(out, open("lines.json", "w"))

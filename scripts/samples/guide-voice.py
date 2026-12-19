import json, soundfile as sf, subprocess, os
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
L = {
 "hello": "Hello, and welcome to Jaslinda Agency! I'm Jas, your A.I. guide. What would you like us to help you with today? Are you looking for a new website, a video, marketing, or something else? Just pick an option, or tell me.",
 "web": "Great choice. Our web design and technology team builds websites, landing pages and web apps. Let me take you there.",
 "store": "Lovely. Our e-commerce team builds and grows online stores, on Shopify, WooCommerce and more. Taking you there now.",
 "video": "Brilliant. Our video team edits promos, ads, reels and YouTube content. Let me show you.",
 "ai": "Nice. Our A.I. and automation team builds chat assistants, workflows and A.I. content. Here you go.",
 "brand": "Wonderful. Our design and branding team creates logos, brand identities and visuals. Taking you there.",
 "marketing": "Great. Our marketing team handles social media, ads and email campaigns. Let me take you there.",
 "seo": "Good thinking. Our S.E.O. team helps people find you on search. Here it is.",
 "book": "How exciting! Our publishing team helps with writing, editing, formatting and book covers. Let me show you.",
 "travel": "Perfect. Our travel and hospitality team works on listings, O.T.A. channels and guest messaging. Taking you there.",
 "va": "Sure. Our virtual assistants help with inbox, admin, scheduling and customer support. Here you go.",
 "work": "Here's our work. Real client websites are marked as client projects, and our samples are clearly labelled.",
 "contact": "Let's get started! I'll open the project form, so you can tell us what you need.",
 "services": "Here are all ten departments and every service we offer.",
 "unknown": "Sorry, I didn't quite catch that. Try one of the options, or say something like: I need a website.",
}
os.makedirs("guide", exist_ok=True); dur = {}
for key, txt in L.items():
    a, sr = k.create(txt, voice="af_heart", speed=1.0, lang="en-us"); sf.write(f"guide/{key}.wav", a, sr)
    out = f"../../public/media/guide/{key}.mp3"; os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.check_call(["ffmpeg","-v","error","-y","-i",f"guide/{key}.wav","-af","loudnorm=I=-16:TP=-1.5","-ac","1","-ar","24000","-b:a","48k",out])
    dur[key] = round(len(a)/sr, 2); print(key, dur[key])
json.dump(L, open("guide/lines.json","w"), indent=1)

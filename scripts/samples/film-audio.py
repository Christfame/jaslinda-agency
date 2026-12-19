import json, subprocess
ugc=json.load(open('tts/ugc.json')); ugc['lumen-drop-ugc'][4][0]=14.8
films={'mare-glow-serum-ad':('m440',20),'casa-lumen-travel-promo':('m440',40),'harbor-estates-property-film':('m440',70),
 'ember-oak-promo':('m33',30),'fieldnote-coffee-reel':('m33',5),'tidewater-ugc-ad':('m33',55),'lumen-drop-ugc':('m33',80)}
for fid,(m,off) in films.items():
    src=f'gen/tmp/ffout/{fid}.mp4'
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    ins=['-i',src,'-ss',str(off),'-i',f'mk/{m}.mp3']
    music=f"[1:a]atrim=0:{d},asetpts=N/SR/TB,afade=t=in:d=0.6,afade=t=out:st={d-1.5}:d=1.5"
    if fid in ugc:
        lines=ugc[fid]; fc=[]
        for k,(t,w,_) in enumerate(lines):
            ins+=['-i',f'tts/{w}']; ms=int(t*1000); fc.append(f"[{k+2}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{k}]")
        fc.append(''.join(f'[v{k}]' for k in range(len(lines)))+f"amix=inputs={len(lines)}:normalize=0,volume=1.6,apad,atrim=0:{d},asplit[vo][sc]")
        fc.append(music+",volume=0.30[mu]"); fc.append("[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md]")
        fc.append("[md][vo]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false[a]")
    else:
        fc=[music+",volume=0.6,alimiter=limit=0.89:level=false[a]"]
    out=f'../../public/samples/films/{fid}.mp4'
    subprocess.check_call(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',out])
    subprocess.check_call(['cp',f'gen/tmp/ffout/{fid}.jpg',out[:-4]+'.jpg'])
    r=subprocess.run(['ffmpeg','-i',out,'-af','loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr
    print(fid, [l for l in r.splitlines() if 'Input Integrated' in l or 'Input True Peak' in l])

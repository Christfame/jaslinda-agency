import sys, cv2, numpy as np, subprocess
clip, shot, out, ss, dur = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
crop = sys.argv[6] if len(sys.argv)>6 else None  # w:h:x:y for final crop
cap = cv2.VideoCapture(clip); fps = cap.get(cv2.CAP_PROP_FPS) or 25
W=int(cap.get(3)); H=int(cap.get(4))
cap.set(cv2.CAP_PROP_POS_MSEC, ss*1000)
img = cv2.imread(shot); ih, iw = img.shape[:2]
src = np.float32([[0,0],[iw,0],[iw,ih],[0,ih]])
def order(p):
    p=p.reshape(-1,2).astype(np.float32); s=p.sum(1); d=p[:,0]-p[:,1]
    return np.float32([p[s.argmin()],p[d.argmax()],p[s.argmax()],p[d.argmin()]])
vf = f"crop={crop}," if crop else ""
cw,ch = (int(crop.split(':')[0]),int(crop.split(':')[1])) if crop else (W,H)
still = out.endswith('.jpg')
if still: n_override=1
ff = None if still else subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-',
  '-vf',vf+"fps=25,format=yuv420p",'-c:v','libx264','-crf','24','-preset','slow','-an','-movflags','+faststart',out],stdin=subprocess.PIPE)
prev=None; n=1 if still else int(dur*fps)
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31))
for i in range(n):
    ok, f = cap.read()
    if not ok: break
    b,g,r = [f[:,:,c].astype(int) for c in range(3)]
    m = ((g>r+50)&(g>b+50)).astype(np.uint8)*255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k)
    cs,_ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    c = max(cs, key=cv2.contourArea); hull=cv2.convexHull(c)
    q = order(hull)
    q = q if prev is None else prev*0.6+q*0.4
    prev=q
    M = cv2.getPerspectiveTransform(src, q)
    warp = cv2.warpPerspective(img, M, (W,H), flags=cv2.INTER_AREA)
    # fill mask: closed green, plus inner region erosion handles markers; soften edge
    full = np.zeros_like(m); cv2.fillPoly(full,[hull.reshape(-1,2)],255)
    mm = cv2.bitwise_and(full, cv2.dilate(m,np.ones((5,5),np.uint8)))
    a = cv2.GaussianBlur(mm,(5,5),0).astype(np.float32)[...,None]/255
    # despill green on remaining pixels
    f2=f.astype(np.float32); gg=np.minimum(f2[:,:,1], np.maximum(f2[:,:,0],f2[:,:,2])+10); f2[:,:,1]=gg
    o = (warp*a + f2*(1-a)).astype(np.uint8)
    if still:
        oo=o if not crop else o[int(crop.split(':')[3]):int(crop.split(':')[3])+ch, int(crop.split(':')[2]):int(crop.split(':')[2])+cw]
        cv2.imwrite(out, oo, [cv2.IMWRITE_JPEG_QUALITY, 88]); break
    ff.stdin.write(o.tobytes())

if ff: ff.stdin.close(); ff.wait()
print(out, i+1)

cd /root/v
r(){ for i in 1 2 3; do python3 src/render.py $1 video $2 $3 $4 2>/dev/null | grep ok && break; done; }
(r longo out/l1.mp4 0 2400; r longo out/l2.mp4 2400 4900) & 
(r s1 out/s1v.mp4 0 9999; r s2 out/s2v.mp4 0 9999; r longo out/l3.mp4 4900 9999) &
wait; echo FIM

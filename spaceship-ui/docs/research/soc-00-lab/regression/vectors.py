from collections import deque
from random import Random
rng = Random(42)
q = deque()
vectors = [(0,1,0,0,1,0)] + [(0,0,0,1,0,i) for i in range(16)]
vectors += [(8,0,1,1,0,16), (16,1,0,1,3,17)]
for _ in range(4096):
    addr = rng.choice([0,4,8,8,8,12,16])
    wr = int(addr in (12,16) and rng.randrange(2))
    vectors.append((addr,wr,1-wr,rng.randrange(2),rng.randrange(4),rng.randrange(65536)))

enable = mask = flags = 0
with open("vectors.txt","w") as f:
    for addr,wr,rd,valid,data,sample in vectors:
        status = (len(q)<<8) + 2*(len(q)==16) + (not q)
        value = {0:enable,4:status,8:q[0] if q else 0,12:mask,16:flags}[addr]
        if rd and addr == 8 and q:
            q.popleft()
        if wr and addr == 16:
            flags &= ~data
        if enable and valid:
            if len(q)<16:
                q.append(sample)
                flags |= 1
            else:
                flags |= 2
        if wr and addr == 0:
            enable = data & 1
        if wr and addr == 12:
            mask = data & 3
        print(addr,wr,rd,valid,data,sample,value,int(bool(mask & flags)),file=f)
print(len(vectors))

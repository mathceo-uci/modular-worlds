isprime=lambda n: n>1 and all(n%p for p in range(2,int(n**0.5)+1))
N=20000
W=[n for n in range(9,N) if n%4==1]; A=[n for n in range(13,N) if n%6==1]
Ws,As=set(W),set(A)
# 1 five-sum
import itertools,random
assert all(sum(random.choice(W[:200]) for _ in range(5)) in Ws for _ in range(20000)); print("1 five-sum T (sampled + proof)")
# 2 Mojul
assert all((a*b)%4==1 and a*b>=9 for a in W[:300] for b in W[:300]); print("2 Mojul T")
# 3 two ways
facts={}
for i,a in enumerate(W):
    if a*a>N: break
    for b in W[i:]:
        if a*b>=N: break
        facts.setdefault(a*b,[]).append((a,b))
two=[(n,f) for n,f in sorted(facts.items()) if len(f)>1]; print("3 first two-way:",two[:4])
# 4 multiple of 5
print("4 water mult of 5:",[n for n in W if n%5==0][:5])
# 5 Toro
print("5 first non-prime ammonia not ending in 5:",[n for n in A if n%10!=5 and not isprime(n)][:4])
# 6 square both
assert all((a*a)%12==1 and a*a>=13 for a in A[:2000]); print("6 square both T; first squares",[a*a for a in A[:3]])
# 7 both books prime or square
B=[n for n in W if n in As]
import math
print("7 both books:",B[:8],"first bad:",[n for n in B if not isprime(n) and math.isqrt(n)**2!=n][:3])
# 8 mixed
print("8 bad water*amm:",[(w,a,w*a) for w in W[:3] for a in A[:3] if w*a not in Ws][:3])
# 13 (Dec 12) multiple of 35 in both Books
m35=[n for n in B if n%35==0]; print("13 both-books multiples of 35:",m35[:3]); assert m35[0]==385==35*11==4*96+1==6*64+1
# 14 (Dec 12) Toro v2: every ammonia number is prime or a square
bad=[n for n in A if not isprime(n) and math.isqrt(n)**2!=n]; print("14 Toro v2 first breaks:",bad[:4]); assert bad[0]==55

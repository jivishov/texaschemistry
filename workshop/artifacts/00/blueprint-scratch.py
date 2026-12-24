import re,sys
s=open('unit8/blueprint.html').read()
i=s.index('id="l81"'); j=s.index('id="l82"'); sec=s[i:j]
sec=sec.replace('<th style="width:12%">Reading</th></tr>','<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>',1)
S={'8.1.1':'6, 7','8.1.2':'8 to 10','8.1.3':'11, 12, 15','8.1.4':'16 to 18'}
for k,v in S.items():
    sec,n=re.subn(r'(<td>§%s</td>)</tr>'%re.escape(k),r'\1<td>%s</td></tr>'%v,sec,count=1); assert n==1,k
sec=sec.replace('<li>Item bank: 20 items (12 reading, 8 slides)</li>','<li>Item bank: 20 items (12 reading, 8 slides)</li><li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>',1)
s=s[:i]+sec+s[j:]
m=s.index('id="matrix"'); e=s.index('</section>',m); mx=s[m:e]
print(mx[:900],file=sys.stderr)
mx=mx.replace('<th>Case file</th>','<th>Case file</th><th>Slides</th>',1)
rows={'parts of a solution':'Deck 8.1, slides 6, 7',"water's polarity and hydrogen bonds":'Deck 8.1, slides 8 to 10','water around ions and molecules; like dissolves like':'Deck 8.1, slides 11, 12, 15 to 18'}
for k,v in rows.items():
    mx,n=re.subn(r'(<tr><td>[^\n]*?%s[^\n]*?)</tr>'%re.escape(k),lambda q:q.group(1)+'<td>'+v+'</td></tr>',mx,count=1); print(k,n,file=sys.stderr)
s=s[:m]+mx+s[e:]
open(sys.argv[1],'w').write(s)

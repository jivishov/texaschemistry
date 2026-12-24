# The last step's blueprint additions for 11.1 (numbers only), applied to a scratch copy for the xcheck dry run (plan section 9).
# python3 workshop/artifacts/00/blueprint-additions.py <out.html>
import re,sys
bp=open('unit11/blueprint.html',encoding='utf-8').read()
sl={'11.1.1':'6 to 8','11.1.2':'9 to 11','11.1.3':'14 to 16','11.1.4':'17, 18'}
a=bp.index('<section id="l111">');b=bp.index('<section id="l112">');sec=bp[a:b]
sec=sec.replace('<th style="width:12%">Reading</th></tr>','<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>',1)
for o,v in sl.items():
    sec=re.sub(r'(<tr><td>'+re.escape(o)+r'</td>.*?<td>§'+re.escape(o)+r'</td>)(</tr>)',lambda m:m.group(1)+'<td>'+v+'</td>'+m.group(2),sec,count=1)
sec=sec.replace('<li>Item bank: 12 items','<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li><li>Item bank: 12 items',1)
bp2=bp[:a]+sec+bp[b:]
i=bp2.index('<section id="matrix">');j=bp2.index('</section>',i);mx=bp2[i:j]
mx=mx.replace('<th>Case file</th></tr>','<th>Case file</th><th>Slides</th></tr>',1)
rows={'§11.1.1':'Deck 11.1, slides 6 to 8','§11.1.2':'Deck 11.1, slides 9 to 11','§11.1.3':'Deck 11.1, slides 14 to 16','§11.1.4':'Deck 11.1, slides 17, 18'}
def fix(m):
    r=m.group(0)
    for k,v in rows.items():
        if '<td>'+k+'</td>' in r: return r.replace('</tr>','<td>'+v+'</td></tr>')
    return r.replace('</tr>','<td>No deck yet</td></tr>') if '<td>' in r else r
mx=re.sub(r'<tr>.*?</tr>',fix,mx)
open(sys.argv[1],'w',encoding='utf-8').write(bp2[:i]+mx+bp2[j:])

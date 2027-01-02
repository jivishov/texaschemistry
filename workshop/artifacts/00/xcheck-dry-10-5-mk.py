import re,sys
src=open('/home/user/texaschemistry/unit10/blueprint.html',encoding='utf-8').read()
a=src.index('<section id="l105">');b=src.index('<section id="case">')
sec=src[a:b]
sec=sec.replace('<th style="width:12%">Reading</th></tr></thead>','<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr></thead>',1)
cells={'10.5.1':'6 to 8','10.5.2':'9, 10','10.5.3':'14, 15','10.5.4':'17, 18'}
for k,v in cells.items():
    sec,n=re.subn(r'(<tr><td>'+re.escape(k)+r'</td>.*?<td>§'+re.escape(k)+r'</td>)(</tr>)',r'\1<td>'+v+r'</td>\2',sec,count=1);assert n==1,k
sec=sec.replace('the lesson page holds no slide items)</li></ul>','the lesson page holds no slide items)</li><li>Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.</li></ul>',1)
src=src[:a]+sec+src[b:]
rows={'reading a thermochemical equation':'Deck 10.5, slides 6 to 8','scaling and reversing':'Deck 10.5, slides 9, 10','heat from a mass':'Deck 10.5, slides 14, 15','fuels per mole and per gram':'Deck 10.5, slides 17, 18'}
for k,v in rows.items():
    src,n=re.subn(r'(<tr><td>[^\n]*?'+re.escape(k)+r'</td>[^\n]*?<td>Not named</td><td>)No deck yet(</td></tr>)',r'\g<1>'+v+r'\2',src,count=1);assert n==1,k
open(sys.argv[1],'w',encoding='utf-8').write(src)

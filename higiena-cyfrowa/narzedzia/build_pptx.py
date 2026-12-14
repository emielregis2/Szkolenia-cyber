import json, sys, glob, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sa import fix
OLDINTRO = 'na swoim stanowisku pracy: jak chronić'
NEWINTRO = 'na swoim stanowisku pracy m.in.: jak chronić'
OLD8080 = 'Nie klikam i przekazuję SMS na numer 8080, a link zgłaszam także do zespołu bezpieczeństwa'
NEW8080 = 'Nie klikam i zgłaszam SMS na wlamy@action.pl (zrzut ekranu z numerem nadawcy)'
from pptx import Presentation
from pptx.util import Inches, Emu
from PIL import Image
old_path, content_js, shots, out = sys.argv[1:5]
C = json.loads(open(content_js, encoding='utf-8').read()[len('const Content = '):].rstrip().rstrip(';'))
old = Presentation(old_path)
old_notes = [s.notes_slide.notes_text_frame.text if s.has_notes_slide else '' for s in old.slides]

def gen_notes(s):
    L = [s.get('title', ''), '']
    if s.get('lead'): L.append(s['lead'])
    for b in s.get('blocks', []):
        t = b['t']
        if t == 'cards':
            L += [f"- {it['h']}: {it['t']}" for it in b['items']]
        elif t == 'stats':
            L += [f"- {it['big']} {it['h']}. {it['t']}" for it in b['items']]
        elif t == 'callout':
            L.append(f"{b['label']}: {b['text']}")
        elif t == 'list':
            L += b['items']
        elif t == 'contact':
            L.append(f"{b['label']}: {b['addr']}. {b.get('text','')}")
        elif t == 'contacts':
            L += [f"- {it['label']}: {it['addr']} ({it['text']})" for it in b['items']]
        elif t == 'table':
            L += [f"- {r[0]}: {r[1]}" for r in b['rows']]
    if s['kind'] == 'summary':
        L += s['items']
    return '\n'.join(L)

scr = C['screens']
ids = [x.get('id') for x in scr]
# mapa: nowy indeks slajdu -> notatki
notes = []
for s in scr:
    sid = s.get('id')
    if s['kind'] in ('test', 'result'): break
    if sid in ('s01b', 's04', 's05', 's07', 's10', 's16b', 's17b', 's18'):
        notes.append(gen_notes(s))
    else:
        # pozycja w starej prezentacji: ekrany przed testem bez nowych
        old_ids = [i for i in ids if i not in ('s01b', 's16b', 's17b')]
        notes.append(old_notes[old_ids.index(sid)])
NQ = len(C['test']['questions']); MN = C['test']['minCorrect']
for qi, q in enumerate(C['test']['questions']):
    L = [f"Test, pytanie {qi+1} z {NQ}", "", q['q']]
    for oi, o in enumerate(q['options']):
        L.append(f"{'ABCDE'[oi]}) {o}" + (" [poprawna]" if oi == q['correct'] else ""))
    notes.append('\n'.join(L))
notes.append(old_notes[-1].replace('10 z 12', f'{MN} z {NQ}'))  # wynik

files = sorted(glob.glob(shots + '/*.png'))
assert len(files) == len(notes), (len(files), len(notes))
prs = Presentation()
prs.slide_width, prs.slide_height = Inches(10), Inches(9.3)
blank = prs.slide_layouts[6]
W, H = prs.slide_width, prs.slide_height
for f, n in zip(files, notes):
    sl = prs.slides.add_slide(blank)
    w, h = Image.open(f).size
    sc = min(W / w, H / h)
    pw, ph = int(w * sc), int(h * sc)
    sl.shapes.add_picture(f, (W - pw) // 2, (H - ph) // 2, pw, ph)
    sl.notes_slide.notes_text_frame.text = fix(n.replace(OLD8080, NEW8080).replace(OLDINTRO, NEWINTRO).replace('**',''))  # strip_bold
prs.save(out)
print(len(prs.slides))

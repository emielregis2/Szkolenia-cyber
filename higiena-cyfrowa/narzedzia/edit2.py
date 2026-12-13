import json, sys
p = sys.argv[1]; pre = 'const Content = '
C = json.loads(open(p, encoding='utf-8').read()[len(pre):].rstrip().rstrip(';'))
s = next(x for x in C['screens'] if x.get('id') == 's05')
s['title'] = 'Poczta i dokumenty: wewnątrz i na zewnątrz'
s['lead'] = 'Korespondencja wewnątrz Action jest chroniona automatycznie. Informacje, które wysyłasz poza Action, musisz zaszyfrować sam, a hasło przekazać innym kanałem niż e-mail.'
s['blocks'] = [
 {"t": "cards", "cols": 2, "items": [
  {"h": "Etykieta Internal", "t": "Poczta wewnątrz Action. System szyfruje ją automatycznie, nic nie musisz robić."},
  {"h": "Etykieta Public", "t": "Poczta wysyłana poza Action, bez szyfrowania. Bez dodatkowej ochrony wysyłasz tak tylko informacje publiczne."}
 ]},
 {"t": "steps", "items": [
  {"h": "Zaszyfruj plik", "t": "Narzędziem zatwierdzonym przez IT, z szyfrowaniem AES-256. Samo spakowanie pliku nie wystarczy"},
  {"h": "Ustaw długie hasło", "t": "Co najmniej 16 znaków, inne dla każdej przesyłki"},
  {"h": "Wyślij zaszyfrowany plik mailem", "t": "Do właściwego adresata, po sprawdzeniu adresu"},
  {"h": "Hasło podaj innym kanałem niż e-mail", "t": "Telefonem, SMS-em lub komunikatorem, nigdy mailem"}
 ]},
 {"t": "callout", "kind": "warn", "label": "Nie",
  "text": "Dokumentów Poufnych i Ściśle poufnych nie wysyłasz poza Action bez szyfrowania. Nie wpisujesz hasła w mailu i nie wysyłasz plików firmy przez prywatną pocztę ani prywatne chmury."}
]
sm = next(x for x in C['screens'] if x.get('id') == 's18')
sm['items'] = [('Poczta w Action jest chroniona automatycznie, a to, co wysyłam na zewnątrz, szyfruję i podaję hasło innym kanałem niż e-mail'
                if it.startswith('Poufne dokumenty wysyłam') else it) for it in sm['items']]
open(p, 'w', encoding='utf-8').write(pre + json.dumps(C, ensure_ascii=False, indent=1) + ';\n')
print([it[:40] for it in sm['items']])

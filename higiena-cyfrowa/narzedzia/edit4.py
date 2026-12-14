import json, sys
p = sys.argv[1]; pre = 'const Content = '
C = json.loads(open(p, encoding='utf-8').read()[len(pre):].rstrip().rstrip(';'))
scr = C['screens']; ids = [x.get('id') for x in scr]

W = 'wlamy@action.pl'
new = {
 "kind": "content", "group": "2", "id": "s16b",
 "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
 "title": "Handlowcy, zakupy i finanse: trzy zasady",
 "icon": "verify",
 "lead": "Atakujący podszywają się pod dostawcę i podmieniają numer rachunku. Jeśli rozmawiasz z kontrahentami albo zlecasz płatności, trzymaj się trzech zasad.",
 "blocks": [
  {"t": "steps", "items": [
   {"h": "Nie używaj komunikatorów do dokumentów i płatności",
    "t": "WeChat, WhatsApp, Telegram i podobne łatwo przejąć, a spółka nie ma w nich logów ani kontroli. Pierwszy kontakt jest możliwy, ale dokumenty, faktury i dane do płatności wymieniasz tylko kanałem firmowym"},
   {"h": "Nie działaj pod presją czasu",
    "t": "Termin płatności, podwyżka ceny od następnego miesiąca, „okno produkcyjne”: pośpiech to klasyczny sygnał oszustwa. Termin handlowy nie skraca weryfikacji, a nacisk jest powodem, by sprawdzić dokładniej"},
   {"h": "Każdą zmianę potwierdź innym kanałem",
    "t": "Nowy lub zmieniony numer rachunku, dane firmy czy adres e-mail potwierdzasz kanałem innym niż ten, którym przyszła wiadomość, np. telefonem na numer ze strony firmy lub z dawnej umowy. Nigdy na numer z samej wiadomości, bo skrzynka kontrahenta mogła zostać przejęta"}
  ]},
  {"t": "callout", "kind": "warn", "label": "Sygnały ostrzegawcze",
   "text": "Zmiana rachunku po nieudanej płatności. Rachunek w innym kraju niż siedziba kontrahenta. Nowy „pośrednik” albo „lokalny agent”. Brak numeru VAT lub e-maila w dokumentach firmy. Faktura, potwierdzenie i dane banku z tego samego kanału: ich zgodność nie dowodzi, że są prawdziwe."},
  {"t": "callout", "kind": "take", "label": "Płatność wróciła albo bank ją zablokował?",
   "text": "Nie ponawiaj jej z innego banku. Wstrzymaj kolejne płatności i zgłoś sprawę na " + W + "."}
 ],
 "notes": ""
}
scr.insert(ids.index('s16') + 1, new)

q = {
 "q": "Dostawca z zagranicy pisze na komunikatorze, że od jutra zmienia numer rachunku, bo inaczej cena wzrośnie. Co robisz?",
 "options": [
  "Zmieniam rachunek w systemie, żeby nie stracić dobrej ceny",
  "Proszę o fakturę z nowym rachunkiem w tym samym czacie",
  "Nie zmieniam rachunku. Potwierdzam zmianę telefonem na numer ze strony firmy lub z umowy i zgłaszam próbę na " + W,
  "Odpisuję w tym samym czacie z prośbą o potwierdzenie zmiany"
 ],
 "correct": 2, "basis": ""
}
qs = C['test']['questions']
qs.insert(len(qs), q)  # na koniec, żeby nie zmieniać kolejności istniejących
n = len(qs); mn = -(-n * 8 // 10)  # sufit z 80%
C['test']['minCorrect'] = mn
C['test']['intro'] = f"{n} pytań jednokrotnego wyboru. Próg zaliczenia: 80% (co najmniej {mn} z {n} poprawnych odpowiedzi)."
C['result']['failText'] = f"Próg zaliczenia to 80% ({mn} z {n} pytań). Przejrzyj odpowiedzi i podejdź do testu jeszcze raz."
st = next(x for x in scr if x.get('id') == 'start')
for m in st['meta']:
    if m[1] == 'pytań testu': m[0] = str(n)
    if m[1].startswith('próg zaliczenia'): m[1] = f'próg zaliczenia ({mn}/{n})'
    if m[1] == 'tematów': m[0] = str(int(m[0]) + 1)
sm = next(x for x in scr if x.get('id') == 's18')
sm['items'] = [(f"Przejdź do testu (próg zaliczenia: 80%, czyli {mn} z {n} pytań)" if t.startswith('Przejdź do testu') else t) for t in sm['items']]
i = next(k for k, t in enumerate(sm['items']) if t.startswith('Przy wątpliwości'))
sm['items'].insert(i, 'Nie używam komunikatorów do dokumentów i płatności, nie działam pod presją czasu, a każdą zmianę rachunku potwierdzam innym kanałem')
open(p, 'w', encoding='utf-8').write(pre + json.dumps(C, ensure_ascii=False, indent=1) + ';\n')
print(len(scr), 'screens', n, 'q', mn)

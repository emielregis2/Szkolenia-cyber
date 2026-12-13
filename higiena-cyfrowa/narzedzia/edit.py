import json, sys, re
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
pre = 'const Content = '
assert s.startswith(pre)
body = s[len(pre):].rstrip().rstrip(';')
C = json.loads(body)
scr = C['screens']
ids = [x.get('id') for x in scr]

# 1. O szkoleniu: liczba tematów
start = scr[ids.index('start')]
for m in start['meta']:
    if m[1] == 'tematów': m[0] = '18'

# 2. Nowy ekran KSC i RODO po "O szkoleniu"
ksc = {
 "kind": "content", "group": "0", "id": "s01b",
 "eyebrow": "Wprowadzenie",
 "title": "Dlaczego to ważne: KSC i RODO",
 "icon": "penalty",
 "lead": "Action podlega ustawie o krajowym systemie cyberbezpieczeństwa (KSC), która wdraża unijną dyrektywę NIS2, oraz RODO. Obie przewidują wysokie kary, a ich przyczyną bywa jeden błąd pracownika albo incydent zgłoszony za późno.",
 "blocks": [
  {"t": "stats", "items": [
   {"big": "20 mln €", "h": "lub 4% światowego obrotu: kara z RODO",
    "t": "Maksymalna kara Prezesa UODO za naruszenie ochrony danych osobowych (art. 83 RODO). Stosuje się wyższą z tych kwot."},
   {"big": "10 mln €", "h": "lub 2% przychodów: kara z KSC",
    "t": "Maksymalna kara dla podmiotu kluczowego. Dla podmiotu ważnego to 7 mln € lub 1,4% przychodów, a za najpoważniejsze naruszenia nawet 100 mln zł."},
   {"big": "300%", "h": "wynagrodzenia: kara dla kierownika",
    "t": "KSC pozwala ukarać osobiście kierownika podmiotu, czyli członków zarządu, za niewykonanie obowiązków z zakresu cyberbezpieczeństwa."}
  ]},
  {"t": "callout", "kind": "warn", "label": "Odpowiedzialność osobista",
   "text": "Kto przetwarza dane osobowe bez uprawnienia, popełnia przestępstwo. Grozi za to grzywna, kara ograniczenia wolności albo pozbawienia wolności do 2 lat (art. 107 ustawy o ochronie danych osobowych)."},
  {"t": "callout", "kind": "take", "label": "Co to znaczy dla Ciebie",
   "text": "Obie ustawy liczą czas od wykrycia incydentu: KSC wymaga wczesnego ostrzeżenia CSIRT w ciągu 24 godzin, RODO zgłoszenia do UODO w ciągu 72 godzin. Spółka zdąży tylko wtedy, gdy Ty zgłosisz sprawę od razu."},
  {"t": "list", "items": [
   "Źródła: art. 83 RODO; art. 107 ustawy z 10 maja 2018 r. o ochronie danych osobowych; ustawa o krajowym systemie cyberbezpieczeństwa w brzmieniu obowiązującym od 3 kwietnia 2026 r."
  ]}
 ],
 "notes": ""
}
scr.insert(ids.index('start') + 1, ksc)

# 3. Dane osobowe: wyróżniony rodo@action.pl
s07 = next(x for x in scr if x.get('id') == 's07')
for it in s07['blocks'][0]['items']:
    if it['h'] == 'Błędny adresat':
        it['t'] = 'Mail z danymi poszedł do złej osoby? To naruszenie, zgłaszasz je od razu na rodo@action.pl'
contact = {"t": "contact", "label": "Zdarzenia i incydenty dotyczące danych osobowych zgłaszasz na adres",
           "addr": "rodo@action.pl",
           "text": "Na przykład: błędny adresat, zgubione wydruki lub nośnik z danymi, dane wklejone do publicznego AI albo zapisane na prywatnym dysku, dostęp do danych osoby nieuprawnionej. Zgłaszasz także wtedy, gdy nie masz pewności, czy to naruszenie."}
s07['blocks'].insert(1, contact)
for b in s07['blocks']:
    if b.get('label') == 'Liczy się czas':
        b['text'] = 'Spółka ma 72 godziny od stwierdzenia naruszenia ochrony danych osobowych na zgłoszenie do UODO (art. 33 RODO). Im szybciej zgłosisz na rodo@action.pl, tym więcej czasu ma zespół.'

# 4. Ekran "Co i gdzie zgłaszać" przed podsumowaniem
W, R = 'wlamy@action.pl', 'rodo@action.pl'
report = {
 "kind": "content", "group": "S", "id": "s17b",
 "eyebrow": "Podsumowanie",
 "title": "Co i gdzie zgłaszać",
 "icon": "incident",
 "lead": "Nie każde zdarzenie jest włamaniem, ale każde trzeba zgłosić. Zgłoszenie w dobrej wierze nigdy nie jest błędem.",
 "blocks": [
  {"t": "contacts", "items": [
   {"label": "Cyberbezpieczeństwo", "addr": W, "text": "Podejrzane wiadomości, kliknięcie w link, przejęte konto lub komputer, zgubiony sprzęt"},
   {"label": "Dane osobowe", "addr": R, "text": "Zdarzenia i incydenty dotyczące danych osobowych, także te bez udziału hakera"}
  ]},
  {"t": "table", "head": ["Sytuacja", "Gdzie zgłaszasz"], "rows": [
   ["Podejrzany mail, SMS, telefon lub strona", W],
   ["Kliknąłeś w link, wpisałeś hasło albo zatwierdziłeś logowanie MFA, którego nie wywołałeś", W + " i przełożony. Odłącz komputer od sieci"],
   ["Komputer działa dziwnie, pojawił się nieznany program lub komunikat", W],
   ["Prośba o pilny przelew albo zmianę numeru rachunku", "Nie realizujesz. Potwierdzasz telefonem na znany numer i zgłaszasz na " + W],
   ["Zgubiony lub skradziony laptop, telefon, pendrive albo karta dostępu", W + ", a jeśli były na nim dane osobowe, także " + R],
   ["Mail lub dokument z danymi osobowymi trafił do złej osoby", R],
   ["Zgubione wydruki z danymi, dane w prywatnej skrzynce, na prywatnym dysku lub w publicznym AI", R],
   ["Ktoś miał dostęp do danych osobowych, do których nie powinien", R]
  ]},
  {"t": "callout", "kind": "take", "label": "Nie wiesz, gdzie?",
   "text": "Wyślij na " + W + ", a jeśli w sprawie są dane osobowe, dodaj w kopii " + R + ". Lepiej zgłosić dwa razy niż wcale."}
 ],
 "notes": ""
}
scr.insert([x.get('id') for x in scr].index('s18'), report)

# 5. Podsumowanie
s18 = next(x for x in scr if x.get('id') == 's18')
i = next(k for k, t in enumerate(s18['items']) if t.startswith('Przy wątpliwości'))
s18['items'].insert(i + 1, 'Zdarzenia z danymi osobowymi zgłaszam na rodo@action.pl')

out = pre + json.dumps(C, ensure_ascii=False, indent=1) + ';\n'
open(p, 'w', encoding='utf-8').write(out)
print(len(scr), 'screens;', sum(1 for x in scr if x['kind']=='content'), 'content')

import json, sys
p = sys.argv[1]; pre = 'const Content = '
C = json.loads(open(p, encoding='utf-8').read()[len(pre):].rstrip().rstrip(';'))
s = next(x for x in C['screens'] if x.get('id') == 's01b')
s['lead'] = 'Action jest podmiotem kluczowym w rozumieniu ustawy o krajowym systemie cyberbezpieczeństwa (KSC), która wdraża unijną dyrektywę NIS2, i podlega RODO. Obie ustawy przewidują wysokie kary, a ich przyczyną bywa jeden błąd pracownika albo incydent zgłoszony za późno.'
st = s['blocks'][0]['items']
st[1] = {"big": "10 mln €", "h": "lub 2% przychodów: kara z KSC dla Action",
         "t": "Tyle maksymalnie może wynieść kara dla podmiotu kluczowego, takiego jak Action. Za najpoważniejsze naruszenia, które zagrażają bezpieczeństwu państwa lub życiu ludzi, nawet 100 mln zł."}
st[2] = {"big": "300%", "h": "wynagrodzenia: kara dla zarządu",
         "t": "KSC pozwala ukarać osobiście kierownika podmiotu kluczowego, czyli członków zarządu Action, za niewykonanie obowiązków z zakresu cyberbezpieczeństwa."}
open(p, 'w', encoding='utf-8').write(pre + json.dumps(C, ensure_ascii=False, indent=1) + ';\n')

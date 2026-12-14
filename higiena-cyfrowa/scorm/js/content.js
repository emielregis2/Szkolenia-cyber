const Content = {
 "course": {
  "title": "Higiena cyfrowa w ACTION",
  "subtitle": "Szkolenie dla pracowników i współpracowników\nAction SA",
  "org": "Action SA",
  "topbarTitle": "Higiena cyfrowa w ACTION",
  "topbarSub": "Action SA · zasady bezpiecznej pracy na stanowisku",
  "versionLine": "Wersja kursu 1.0 · grudzień 2026 · e-learning, ok. 25 minut + test",
  "authorLine": "Szkolenie przygotowane przez Zespół ds. Bezpieczeństwa Informacji Action SA"
 },
 "supplementLabel": "Materiał uzupełniający",
 "groupTitles": {
  "0": "Wprowadzenie",
  "1": "Część 1 – Twoje stanowisko pracy",
  "2": "Część 2 – Najczęstsze ataki w Polsce",
  "3": "Część 3 – Statystyki CERT Polska",
  "S": "Podsumowanie",
  "T": "Test końcowy",
  "R": "Wynik"
 },
 "result": {
  "passText": "Gratulacje, szkolenie zostało zaliczone. Platforma Dolineo zarejestrowała ukończenie kursu i wynik testu.",
  "failText": "Próg zaliczenia to 80% (11 z 13 pytań). Przejrzyj odpowiedzi i podejdź do testu jeszcze raz."
 },
 "screens": [
  {
   "id": "cover",
   "kind": "cover",
   "group": "0"
  },
  {
   "id": "start",
   "kind": "start",
   "group": "0",
   "title": "O szkoleniu",
   "intro": [
    "To szkolenie pokazuje, jak zachować się na swoim stanowisku pracy m.in.: jak chronić hasło i ekran, jak wysyłać poufne dokumenty, jak korzystać z AI i danych osobowych oraz co zrobić, gdy klikniesz w złośliwy link. Potem poznasz ataki, które najczęściej trafiają dziś do firm w Polsce, a na końcu zobaczysz statystyki CERT Polska.",
    "Staraliśmy się pokazać aktualne przykłady, w tym prawdziwe wiadomości, które dotarły do pracowników Action SA."
   ],
   "meta": [
    [
     "ok. 25 min",
     "czas szkolenia"
    ],
    [
     "19",
     "tematów"
    ],
    [
     "13",
     "pytań testu"
    ],
    [
     "80%",
     "próg zaliczenia (11/13)"
    ]
   ],
   "dataInfo": {
    "label": "Informacja o przetwarzaniu danych uczestników",
    "text": "Dane uczestnika (imię i nazwisko, spółka, data rozpoczęcia i ukończenia, czas w kursie, wynik testu) są przetwarzane w celu dokumentowania udziału w szkoleniu z bezpieczeństwa informacji."
   }
  },
  {
   "kind": "content",
   "group": "0",
   "id": "s01b",
   "eyebrow": "Wprowadzenie",
   "title": "Dlaczego to ważne: KSC i RODO",
   "icon": "penalty",
   "lead": "Action SA jest podmiotem kluczowym w rozumieniu ustawy o krajowym systemie cyberbezpieczeństwa (KSC), która wdraża unijną dyrektywę NIS2, i podlega RODO. Obie ustawy przewidują wysokie kary, a ich przyczyną bywa jeden błąd pracownika albo incydent zgłoszony za późno.",
   "blocks": [
    {
     "t": "stats",
     "items": [
      {
       "big": "20 mln €",
       "h": "lub 4% całkowitego rocznego obrotu: kara z RODO",
       "t": "Maksymalna kara Prezesa UODO za naruszenie ochrony danych osobowych (art. 83 RODO). Stosuje się wyższą z tych kwot."
      },
      {
       "big": "10 mln €",
       "h": "lub 2% przychodów: kara z KSC dla Action SA",
       "t": "Tyle maksymalnie może wynieść kara dla podmiotu kluczowego, takiego jak Action SA. Za najpoważniejsze naruszenia, które zagrażają bezpieczeństwu państwa lub życiu ludzi, nawet 100 mln zł."
      },
      {
       "big": "300%",
       "h": "wynagrodzenia: kara dla zarządu",
       "t": "KSC pozwala ukarać osobiście kierownika podmiotu kluczowego, czyli członków zarządu Action SA, za niewykonanie obowiązków z zakresu cyberbezpieczeństwa."
      }
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Odpowiedzialność osobista",
     "text": "Kto przetwarza dane osobowe bez uprawnienia, popełnia przestępstwo. Grozi za to grzywna, kara ograniczenia wolności albo pozbawienia wolności do 2 lat (art. 107 ustawy o ochronie danych osobowych)."
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Co to znaczy dla Ciebie",
     "text": "**Obie ustawy liczą czas od wykrycia incydentu: KSC wymaga wczesnego ostrzeżenia CSIRT w ciągu 24 godzin, RODO zgłoszenia do UODO w ciągu 72 godzin. Spółka zdąży tylko wtedy, gdy Ty zgłosisz sprawę od razu.**"
    },
    {
     "t": "list",
     "items": [
      "Źródła: art. 83 RODO; art. 107 ustawy z 10 maja 2018 r. o ochronie danych osobowych; ustawa o krajowym systemie cyberbezpieczeństwa w brzmieniu obowiązującym od 3 kwietnia 2026 r."
     ]
    }
   ],
   "notes": ""
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Hasło i jego zmiana",
   "icon": "credentials",
   "lead": "Hasło jest kluczem do Twojego konta i do danych firmy. Chroń je tak, jak chronisz klucze do biura.",
   "blocks": [
    {
     "t": "cards",
     "cols": 2,
     "items": [
      {
       "h": "Długie i unikalne",
       "t": "Co najmniej 12 znaków, najlepiej fraza z kilku słów; inne hasło do każdego systemu"
      },
      {
       "h": "Tylko Twoje",
       "t": "Nie podajesz go nikomu, także przełożonemu ani działowi IT"
      },
      {
       "h": "Bez mieszania",
       "t": "Hasła służbowego nie używasz w prywatnych serwisach"
      },
      {
       "h": "Menedżer haseł",
       "t": "Tylko narzędzie zatwierdzone przez IT; żadnych karteczek pod klawiaturą"
      }
     ]
    },
    {
     "t": "steps",
     "items": [
      {
       "h": "Naciśnij Ctrl + Alt + Del",
       "t": "Na komputerze z Windows"
      },
      {
       "h": "Wybierz „Zmień hasło”",
       "t": "Wpisz stare hasło, potem dwa razy nowe"
      },
      {
       "h": "Zmieniaj hasło, gdy system o to poprosi lub gdy podejrzewasz wyciek",
       "t": "Hasło wygasa co 90 dni i nie może powtórzyć żadnego z 24 ostatnich"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Pamiętaj",
     "text": "Dział IT nigdy nie prosi o Twoje hasło ani o kod MFA."
    }
   ],
   "notes": "",
   "id": "s02"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Drugi składnik logowania (MFA)",
   "icon": "verify",
   "lead": "MFA to kod lub zatwierdzenie w aplikacji Microsoft Authenticator. Chroni konto nawet wtedy, gdy ktoś pozna Twoje hasło.",
   "blocks": [
    {
     "t": "cards",
     "cols": 1,
     "items": [
      {
       "h": "Zatwierdzasz tylko swoje logowania",
       "t": "Powiadomienie, którego nie wywołałeś, oznacza, że ktoś zna Twoje hasło"
      },
      {
       "h": "Nie podajesz kodów nikomu",
       "t": "Ani przez telefon, ani w czacie, ani w mailu"
      },
      {
       "h": "Seria powiadomień to atak",
       "t": "Odrzuć je wszystkie, zmień hasło i zgłoś na wlamy@action.pl"
      },
      {
       "h": "Nowy telefon",
       "t": "Przenieś aplikację razem z IT, nie przez prywatne kanały"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "info",
     "label": "Przykład: Uber, 2022",
     "text": "Napastnik wysyłał wykonawcy serię próśb o zatwierdzenie logowania. Wykonawca w końcu kliknął „zatwierdź”, co dało napastnikowi dostęp do systemów firmy."
    }
   ],
   "notes": "",
   "id": "s03"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Blokada ekranu",
   "icon": "classify",
   "lead": "Odchodząc od komputera, nawet na minutę, blokujesz ekran. Ktoś przy odblokowanym komputerze działa jako Ty.",
   "blocks": [
    {
     "t": "stats",
     "items": [
      {
       "big": "Win + L",
       "h": "Zablokuj ekran",
       "t": "Naciśnij klawisz z logo Windows razem z literą L. Odblokujesz hasłem lub PIN-em."
      }
     ]
    },
    {
     "t": "cards",
     "cols": 2,
     "items": [
      {
       "h": "Kiedy blokujesz",
       "t": "Zawsze, gdy odchodzisz: kawa, rozmowa, spotkanie, wyjście do magazynu"
      },
      {
       "h": "Praca zdalna i podróż",
       "t": "Ekran i rozmowy poza zasięgiem osób postronnych; publiczne Wi-Fi unikaj"
      },
      {
       "h": "Czyste biurko",
       "t": "Dokumenty z danymi odbierasz z drukarki od razu i nie zostawiasz na biurku"
      },
      {
       "h": "Zgubiony sprzęt",
       "t": "Laptop, telefon lub nośnik: zgłaszasz natychmiast do działu IT"
      }
     ]
    }
   ],
   "notes": "",
   "id": "s04"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Poczta i dokumenty: wewnątrz i na zewnątrz",
   "icon": "catalog",
   "lead": "Korespondencja wewnątrz Action SA jest chroniona automatycznie. Informacje, które wysyłasz poza Action SA, musisz zaszyfrować sam, a hasło przekazać innym kanałem niż e-mail.",
   "blocks": [
    {
     "t": "cards",
     "cols": 2,
     "items": [
      {
       "h": "Etykieta Internal",
       "t": "Poczta wewnątrz Action SA. System szyfruje ją automatycznie, nic nie musisz robić."
      },
      {
       "h": "Etykieta Public",
       "t": "Poczta wysyłana poza Action SA, bez szyfrowania. Bez dodatkowej ochrony wysyłasz tak tylko informacje publiczne."
      }
     ]
    },
    {
     "t": "callout",
     "kind": "must",
     "label": "Obowiązek",
     "text": "Wysyłasz poza Action SA informacje niepubliczne, np. dane osobowe, dane klientów, umowy, oferty, dane finansowe albo inne wrażliwe informacje biznesowe? **Masz obowiązek zaszyfrować plik.** Hasło przekazujesz innym kanałem niż e-mail."
    },
    {
     "t": "steps",
     "items": [
      {
       "h": "Zaszyfruj plik",
       "t": "Narzędziem zatwierdzonym przez IT, z szyfrowaniem AES-256. Samo spakowanie pliku nie wystarczy"
      },
      {
       "h": "Ustaw długie hasło",
       "t": "Co najmniej 16 znaków, inne dla każdej przesyłki"
      },
      {
       "h": "Wyślij zaszyfrowany plik mailem",
       "t": "Do właściwego adresata, po sprawdzeniu adresu"
      },
      {
       "h": "Hasło podaj innym kanałem niż e-mail",
       "t": "Telefonem, SMS-em lub komunikatorem, nigdy mailem"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Nie",
     "text": "Nie wpisujesz hasła w mailu i nie wysyłasz plików firmy przez prywatną pocztę ani prywatne chmury."
    }
   ],
   "notes": "",
   "id": "s05"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Sztuczna inteligencja w pracy",
   "icon": "trend",
   "lead": "Narzędzia AI pomagają, ale to, co do nich wpiszesz, opuszcza firmę.",
   "blocks": [
    {
     "t": "callout",
     "kind": "take",
     "label": "Tak",
     "text": "• Narzędzia AI zatwierdzone przez spółkę\n• Pytania ogólne i teksty, które nie zawierają danych firmy ani klientów\n• Sprawdzenie wyniku przed użyciem: AI się myli"
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Nie",
     "text": "• Wklejanie danych firmy, cen, umów, kodu, danych klientów i danych osobowych do publicznych chatbotów i tłumaczy\n• Instalowanie wtyczek i aplikacji AI bez zgody IT\n• Zgoda na „nagrywanie” spotkań przez nieznanego bota"
    },
    {
     "t": "callout",
     "kind": "info",
     "label": "Najważniejsza zasada",
     "text": "Jeśli nie wysłałbyś tej treści obcej osobie, nie wklejaj jej do AI."
    }
   ],
   "notes": "",
   "id": "s06"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Dane osobowe",
   "icon": "classify",
   "lead": "Dane osobowe to wszystko, co pozwala zidentyfikować człowieka: imię i nazwisko, adres, telefon, PESEL, e-mail, zdjęcie.",
   "blocks": [
    {
     "t": "cards",
     "cols": 2,
     "items": [
      {
       "h": "Minimum",
       "t": "Zbierasz i kopiujesz tylko te dane, które są potrzebne do zadania"
      },
      {
       "h": "Tylko uprawnieni",
       "t": "Udostępniasz je osobom, które ich potrzebują do pracy"
      },
      {
       "h": "Tylko systemy spółki",
       "t": "Nie zapisujesz ich w prywatnych plikach, na prywatnych dyskach ani w publicznych narzędziach AI"
      },
      {
       "h": "Błędny adresat",
       "t": "Mail z danymi poszedł do złej osoby? To naruszenie, zgłaszasz je od razu na rodo@action.pl"
      }
     ]
    },
    {
     "t": "contact",
     "label": "Zdarzenia i incydenty dotyczące danych osobowych zgłaszasz na adres",
     "addr": "rodo@action.pl",
     "text": "Na przykład: błędny adresat, zgubione wydruki lub nośnik z danymi, dane wklejone do publicznego AI albo zapisane na prywatnym dysku, dostęp do danych osoby nieuprawnionej. Zgłaszasz także wtedy, gdy nie masz pewności, czy to naruszenie."
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Liczy się czas",
     "text": "Spółka ma 72 godziny od stwierdzenia naruszenia ochrony danych osobowych na zgłoszenie do UODO (art. 33 RODO). Im szybciej zgłosisz na rodo@action.pl, tym więcej czasu ma zespół."
    }
   ],
   "notes": "",
   "id": "s07"
  },
  {
   "kind": "content",
   "group": "1",
   "eyebrow": "Część 1 z 3 · Twoje stanowisko pracy",
   "title": "Kliknąłem w link albo ktoś przejął mój komputer",
   "icon": "incident",
   "lead": "Zdarza się każdemu. Liczą się pierwsze minuty i to, że nie ukrywasz sprawy.",
   "blocks": [
    {
     "t": "steps",
     "items": [
      {
       "h": "Zatrzymaj się",
       "t": "Nie wpisuj kolejnych danych, nie próbuj sam usuwać skutków"
      },
      {
       "h": "Odłącz od sieci",
       "t": "Wyjmij kabel i wyłącz Wi-Fi, ale nie wyłączaj komputera"
      },
      {
       "h": "Zgłoś natychmiast",
       "t": "wlamy@action.pl, a w pilnej sytuacji także przełożonemu"
      },
      {
       "h": "Opisz",
       "t": "Co kliknąłeś, kiedy i co wpisałeś. Hasło, które mogło wyciec, zmienisz po zgłoszeniu"
      },
      {
       "h": "Współpracuj",
       "t": "Wykonuj polecenia zespołu bezpieczeństwa i nie rozmawiaj o sprawie na zewnątrz"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Nie ukrywaj",
     "text": "Nie ukrywasz i nie wstydzisz się. Ukrywanie daje atakującemu dodatkowe godziny. Za zgłoszenie w dobrej wierze, także własnego błędu, nie ponosisz konsekwencji."
    },
    {
     "t": "callout",
     "kind": "info",
     "label": "Gdzie zgłaszać",
     "text": "wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s08"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Fałszywe maile: faktura, „prezes”, nowy rachunek",
   "icon": "mistakes",
   "lead": "Poczta pozostaje głównym kanałem ataków na firmy. Wiadomość podszywa się pod kontrahenta, urząd, bank albo przełożonego.",
   "blocks": [
    {
     "t": "cards",
     "cols": 2,
     "items": [
      {
       "h": "Fałszywa faktura",
       "t": "Załącznik lub link do „faktury” od nieznanej firmy; może zawierać złośliwe oprogramowanie"
      },
      {
       "h": "„Na prezesa”",
       "t": "Pilny, poufny przelew; podrobiony mail, głos lub wideo (deepfake)"
      },
      {
       "h": "„Na zmianę rachunku”",
       "t": "Dostawca „zmienia” numer konta, często z przejętej, prawdziwej skrzynki kontrahenta"
      },
      {
       "h": "Podszycie pod urząd i bank",
       "t": "„Zwrot podatku”, „zablokowane konto”, „zaległa płatność”"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Zasada",
     "text": "Weryfikujesz innym kanałem: dzwonisz na numer, który znasz wcześniej, nie z wiadomości. Procedury płatnicze obowiązują zawsze."
    },
    {
     "t": "callout",
     "kind": "info",
     "label": "Przykład: Arup, 2024",
     "text": "Pracownik wziął udział w wideorozmowie z „dyrektorem finansowym” i innymi osobami wygenerowanymi przez AI. Wykonał 15 przelewów na ok. 25,6 mln USD."
    }
   ],
   "notes": "",
   "id": "s09"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Telefon i SMS",
   "icon": "incident",
   "lead": "Atakujący dzwonią i piszą, podszywając się pod kuriera, bank, urząd albo dział IT.",
   "blocks": [
    {
     "t": "cards",
     "cols": 1,
     "items": [
      {
       "h": "SMS z linkiem",
       "t": "„Dopłata do przesyłki”, „Twoje konto zablokowane”. Nie klikaj i zgłoś SMS na wlamy@action.pl (zrzut ekranu z numerem nadawcy). Na prywatnym telefonie możesz też przekazać go na numer 8080 CERT Polska"
      },
      {
       "h": "„Dzwonię z IT”",
       "t": "Prośba o hasło, kod albo instalację programu do zdalnego dostępu. IT tego nie robi"
      },
      {
       "h": "Fałszywa inwestycja",
       "t": "Reklamy z „gwiazdą” lub znaną spółką, np. Orlen, PGE, Tesla, obiecujące szybki zysk"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "info",
     "label": "Przykład: M&S, 2025",
     "text": "Napastnicy zadzwonili do service desku, podali się za pracownika i poprosili o reset hasła. Skończyło się atakiem ransomware i 46 dniami przerwy w sprzedaży online."
    }
   ],
   "notes": "",
   "id": "s10"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Fałszywe strony, kody QR i „weryfikacja”",
   "icon": "verify",
   "lead": "Atakujący zmieniają formę, ale chcą tego samego: żebyś zareagował pod wpływem chwili.",
   "blocks": [
    {
     "t": "cards",
     "cols": 1,
     "items": [
      {
       "h": "Fałszywa strona logowania",
       "t": "Wygląda jak prawdziwa i może przekazać atakującemu hasło oraz kod MFA. Do systemów wchodź przez znaną zakładkę"
      },
      {
       "h": "Kody QR",
       "t": "Kod w mailu, pliku PDF lub na naklejce prowadzi do fałszywego logowania. Nie skanuj prywatnym telefonem"
      },
      {
       "h": "Fałszywa „weryfikacja” (ClickFix)",
       "t": "Strona każe wcisnąć Windows + R i wkleić polecenie. To przejęcie komputera, nie CAPTCHA"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Co robisz",
     "text": "Niczego nie skanujesz, nie wklejasz i nie uruchamiasz na prośbę strony. Zamykasz ją i zgłaszasz zdarzenie."
    }
   ],
   "notes": "",
   "id": "s11"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Jak sprawdzić fałszywy mail: przykład banku",
   "icon": "mistakes",
   "lead": "To prawdziwa wiadomość, która dotarła do Action SA. Siedem miejsc, w których widać, że to oszustwo.",
   "blocks": [
    {
     "t": "img",
     "src": "img/mail-bank-ING.png",
     "alt": "Infografika: fałszywy mail ze „zmianą w bankowości”, siedem miejsc do sprawdzenia",
     "cap": "Infografika zespołu bezpieczeństwa: fałszywy mail „ING”"
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Zatrzymaj się. Zweryfikuj. Zgłoś.",
     "text": "Nie klikaj i nie odpowiadaj. Zgłoś od razu na adres: wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s12"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Jak sprawdzić fałszywy mail: przykład „zwrotu podatku”",
   "icon": "mistakes",
   "lead": "Ten sam schemat, inny pretekst: wiadomość „z urzędu” z obietnicą pieniędzy.",
   "blocks": [
    {
     "t": "img",
     "src": "img/mail-zwrot-podatku.png",
     "alt": "Infografika: fałszywy mail o zwrocie podatku, siedem miejsc do sprawdzenia",
     "cap": "Infografika zespołu bezpieczeństwa: fałszywy mail o zwrocie podatku"
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Zatrzymaj się. Zweryfikuj. Zgłoś.",
     "text": "Nie klikaj i nie odpowiadaj. Zgłoś od razu na adres: wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s13"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Pięć sygnałów ostrzegawczych",
   "icon": "verify",
   "lead": "Wystarczy jeden z nich, żeby się zatrzymać.",
   "blocks": [
    {
     "t": "steps",
     "items": [
      {
       "h": "Presja czasu",
       "t": "„Pilne”, „do końca dnia”, „konto zostanie zablokowane”"
      },
      {
       "h": "Dziwny nadawca lub link",
       "t": "Adres nie pasuje do nazwy, literówka w domenie; najedź kursorem na link"
      },
      {
       "h": "Prośba o dane lub kod",
       "t": "Hasło, kod SMS, kod MFA, dane karty"
      },
      {
       "h": "Nieoczekiwany załącznik",
       "t": "Archiwum, plik z makrami, „faktura” od nieznanej firmy"
      },
      {
       "h": "Zbyt dobra oferta",
       "t": "Zwrot, nagroda, szybki zysk, nietypowa prośba przełożonego"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Co robisz",
     "text": "Nie klikasz, nie odpowiadasz, zgłaszasz na wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s14"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Prawdziwe przykłady z Action SA (1 z 2)",
   "icon": "mistakes",
   "lead": "Wiadomości z ostatnich dni, które pracownicy zgłosili zespołowi bezpieczeństwa. Dane osób i domen usunęliśmy.",
   "blocks": [
    {
     "t": "cards",
     "cols": 1,
     "items": [
      {
       "h": "„DocuSign” i zgoda aplikacji",
       "t": "Nadawca z obcej domeny, w nazwie wyświetlanej Twoje imię i nazwisko, w temacie Twój adres. Przycisk prowadził na prawdziwą stronę Microsoft z prośbą o zgodę dla nieznanej aplikacji. Zgoda daje atakującemu dostęp do poczty i plików bez hasła."
      },
      {
       "h": "„Oczekujące powiadomienia e-mail”",
       "t": "„Administrator” z obcej domeny pisze o wstrzymanych mailach. Oba przyciski („Otrzymaj” i „Usuń”) prowadzą w to samo miejsce, w nazwach są greckie litery zamiast łacińskich, a w załączniku jest profil konfiguracji dla iPhone’a i Maca, który może przekierować pocztę."
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Najważniejsza zasada",
     "text": "Administrator poczty Action SA nie pisze z obcej domeny. Nie klikasz, nie zatwierdzasz zgód i nie otwierasz załączników, tylko zgłaszasz na wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s15"
  },
  {
   "kind": "content",
   "group": "2",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Prawdziwe przykłady z Action SA (2 z 2)",
   "icon": "incident",
   "lead": "Dwa kolejne przypadki z grudnia 2026. Oba mają znajomą nazwę i obcy adres.",
   "blocks": [
    {
     "t": "cards",
     "cols": 1,
     "items": [
      {
       "h": "„DPD – Twoja paczka czeka”",
       "t": "Nadawca z domeny z Japonii, bez polskich znaków, bez imienia, nadawcy paczki i adresu. Jedyny link jest skrócony, więc nie widać, dokąd prowadzi. Celem są zwykle dane karty płatniczej."
      },
      {
       "h": "Prośba do działu płac o zmianę rachunku",
       "t": "Nazwa wyświetlana jak u prawdziwego pracownika, ale adres z obcej domeny. Wiadomość w środku nocy pyta, jakie dokumenty są potrzebne do zmiany rachunku do wypłaty. To pierwszy krok oszustwa, po którym przychodzi numer konta sprawcy."
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Najważniejsza zasada",
     "text": "Zmianę rachunku przyjmujesz dopiero po potwierdzeniu innym kanałem niż mail, np. telefonem na numer, który znasz. Podejrzaną wiadomość zgłaszasz na wlamy@action.pl"
    }
   ],
   "notes": "",
   "id": "s16"
  },
  {
   "kind": "content",
   "group": "2",
   "id": "s16b",
   "eyebrow": "Część 2 z 3 · Najczęstsze ataki w Polsce",
   "title": "Handlowcy, zakupy i finanse: trzy zasady",
   "icon": "verify",
   "lead": "Atakujący podszywają się pod dostawcę i podmieniają numer rachunku. Jeśli rozmawiasz z kontrahentami albo zlecasz płatności, trzymaj się trzech zasad.",
   "blocks": [
    {
     "t": "steps",
     "items": [
      {
       "h": "Nie używaj komunikatorów do dokumentów i płatności",
       "t": "WeChat, WhatsApp, Telegram i podobne łatwo przejąć, a spółka nie ma w nich logów ani kontroli. Pierwszy kontakt jest możliwy, ale dokumenty, faktury i dane do płatności wymieniasz tylko kanałem firmowym"
      },
      {
       "h": "Nie działaj pod presją czasu",
       "t": "Termin płatności, podwyżka ceny od następnego miesiąca, „okno produkcyjne”: pośpiech to klasyczny sygnał oszustwa. Termin handlowy nie skraca weryfikacji, a nacisk jest powodem, by sprawdzić dokładniej"
      },
      {
       "h": "Każdą zmianę potwierdź innym kanałem",
       "t": "Nowy lub zmieniony numer rachunku, dane firmy czy adres e-mail potwierdzasz kanałem innym niż ten, którym przyszła wiadomość, np. telefonem na numer ze strony firmy lub z dawnej umowy. Nigdy na numer z samej wiadomości, bo skrzynka kontrahenta mogła zostać przejęta"
      }
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "label": "Sygnały ostrzegawcze",
     "text": "Zmiana rachunku po nieudanej płatności. Rachunek w innym kraju niż siedziba kontrahenta. Nowy „pośrednik” albo „lokalny agent”. Brak numeru VAT lub e-maila w dokumentach firmy. Faktura, potwierdzenie i dane banku z tego samego kanału: ich zgodność nie dowodzi, że są prawdziwe."
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Płatność wróciła albo bank ją zablokował?",
     "text": "Nie ponawiaj jej z innego banku. Wstrzymaj kolejne płatności i zgłoś sprawę na wlamy@action.pl."
    }
   ],
   "notes": ""
  },
  {
   "kind": "content",
   "group": "3",
   "eyebrow": "Część 3 z 3 · Statystyki CERT Polska",
   "title": "Statystyki CERT Polska za 2025 rok",
   "icon": "trend",
   "lead": "Liczby pokazują skalę zagrożenia. Za większością z nich stoi ktoś, kto kliknął.",
   "blocks": [
    {
     "t": "stats",
     "items": [
      {
       "big": "260 783",
       "h": "obsłużonych incydentów",
       "t": "Wzrost o 152% w porównaniu z 2024 r."
      },
      {
       "big": "97%",
       "h": "to oszustwa komputerowe",
       "t": "Phishing i inne wyłudzenia stanowią zdecydowaną większość incydentów."
      },
      {
       "big": "658 tys.",
       "h": "zgłoszeń od obywateli",
       "t": "Ludzie zgłaszają podejrzane wiadomości i strony do CERT Polska."
      }
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Wniosek dla Ciebie",
     "text": "Najczęstszy atak to oszustwo skierowane do człowieka. Twoja uwaga i szybkie zgłoszenie na wlamy@action.pl przerywają go najskuteczniej."
    },
    {
     "t": "list",
     "items": [
      "Źródło: CERT Polska, raport za 2025 r. (cert.pl)",
      "Numer 8080 służy do przekazywania podejrzanych SMS-ów do CERT Polska"
     ]
    }
   ],
   "notes": "",
   "id": "s17"
  },
  {
   "kind": "content",
   "group": "S",
   "id": "s17b",
   "eyebrow": "Podsumowanie",
   "title": "Co i gdzie zgłaszać",
   "icon": "incident",
   "lead": "Nie każde zdarzenie jest włamaniem, ale każde trzeba zgłosić. Zgłoszenie w dobrej wierze nigdy nie jest błędem.",
   "blocks": [
    {
     "t": "contacts",
     "items": [
      {
       "label": "Cyberbezpieczeństwo",
       "addr": "wlamy@action.pl",
       "text": "Podejrzane wiadomości, kliknięcie w link, przejęte konto lub komputer, zgubiony sprzęt"
      },
      {
       "label": "Dane osobowe",
       "addr": "rodo@action.pl",
       "text": "Zdarzenia i incydenty dotyczące danych osobowych, także te bez udziału hakera"
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Sytuacja",
      "Gdzie zgłaszasz"
     ],
     "rows": [
      [
       "Podejrzany mail, SMS, telefon lub strona",
       "wlamy@action.pl"
      ],
      [
       "Kliknąłeś w link, wpisałeś hasło albo zatwierdziłeś logowanie MFA, którego nie wywołałeś",
       "wlamy@action.pl i przełożony. Odłącz komputer od sieci"
      ],
      [
       "Komputer działa dziwnie, pojawił się nieznany program lub komunikat",
       "wlamy@action.pl"
      ],
      [
       "Prośba o pilny przelew albo zmianę numeru rachunku",
       "Nie realizujesz. Potwierdzasz telefonem na znany numer i zgłaszasz na wlamy@action.pl"
      ],
      [
       "Zgubiony lub skradziony laptop, telefon, pendrive albo karta dostępu",
       "wlamy@action.pl, a jeśli były na nim dane osobowe, także rodo@action.pl"
      ],
      [
       "Mail lub dokument z danymi osobowymi trafił do złej osoby",
       "rodo@action.pl"
      ],
      [
       "Zgubione wydruki z danymi, dane w prywatnej skrzynce, na prywatnym dysku lub w publicznym AI",
       "rodo@action.pl"
      ],
      [
       "Ktoś miał dostęp do danych osobowych, do których nie powinien",
       "rodo@action.pl"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "take",
     "label": "Nie wiesz, gdzie?",
     "text": "Wyślij na wlamy@action.pl, a jeśli w sprawie są dane osobowe, dodaj w kopii rodo@action.pl. Lepiej zgłosić dwa razy niż wcale."
    }
   ],
   "notes": ""
  },
  {
   "kind": "summary",
   "group": "S",
   "title": "Podsumowanie",
   "items": [
    "Blokuję ekran (Win + L), chronię hasło i kod MFA",
    "Wewnętrzna poczta w Action SA jest chroniona automatycznie, a to, co wysyłam na zewnątrz, szyfruję i podaję hasło innym kanałem niż e-mail",
    "Nie wklejam danych firmy ani danych osobowych do AI",
    "Nie używam komunikatorów do dokumentów i płatności, nie działam pod presją czasu, a każdą zmianę rachunku potwierdzam innym kanałem",
    "Przy wątpliwości: nie klikam, weryfikuję innym kanałem i zgłaszam na wlamy@action.pl",
    "Zdarzenia z danymi osobowymi zgłaszam na rodo@action.pl",
    "Przejdź do testu (próg zaliczenia: 80%, czyli 11 z 13 pytań)"
   ],
   "id": "s18"
  },
  {
   "id": "test",
   "kind": "test",
   "group": "T"
  },
  {
   "id": "result",
   "kind": "result",
   "group": "R"
  }
 ],
 "test": {
  "title": "Test sprawdzający wiedzę",
  "intro": "13 pytań jednokrotnego wyboru. Próg zaliczenia: 80% (co najmniej 11 z 13 poprawnych odpowiedzi).",
  "passThreshold": 0.8,
  "minCorrect": 11,
  "questions": [
   {
    "q": "Odchodzisz od komputera na pięć minut, żeby zrobić kawę. Co robisz?",
    "options": [
     "Nic, bo za chwilę wrócę",
     "Naciskam Windows + L",
     "Wyłączam monitor",
     "Proszę sąsiada, żeby popatrzył na ekran"
    ],
    "correct": 1,
    "basis": ""
   },
   {
    "q": "Chcesz wysłać plik z danymi osobowymi klientów. Jak to zrobisz?",
    "options": [
     "Zaszyfruję plik, ustawię hasło i podam je innym kanałem, np. telefonem",
     "Wyślę plik, a hasło dopiszę w treści tego samego maila",
     "Wyślę plik bez hasła, bo mail jest służbowy",
     "Wyślę przez prywatną pocztę, bo jest szybsza"
    ],
    "correct": 0,
    "basis": ""
   },
   {
    "q": "Aplikacja Authenticator prosi o zatwierdzenie logowania, którego nie wykonujesz. Co robisz?",
    "options": [
     "Zatwierdzam, żeby powiadomienia ustały",
     "Ignoruję powiadomienie",
     "Odrzucam logowanie, zmieniam hasło i zgłaszam na wlamy@action.pl",
     "Czekam, aż samo przestanie"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Chcesz użyć narzędzia AI do poprawienia treści umowy z klientem. Co jest zgodne z zasadami?",
    "options": [
     "Wklejam całą umowę do darmowego chatbota",
     "Używam narzędzia zatwierdzonego przez spółkę i nie wklejam danych klientów ani danych osobowych",
     "Wklejam umowę, ale usuwam nazwę klienta",
     "Robię zrzut ekranu umowy i wysyłam go do chatbota"
    ],
    "correct": 1,
    "basis": ""
   },
   {
    "q": "Kliknąłeś link w mailu i strona poprosiła o hasło, które wpisałeś. Co robisz najpierw?",
    "options": [
     "Czekam, czy coś się wydarzy",
     "Zamykam kartę i nikomu nie mówię, żeby uniknąć kłopotów",
     "Przestaję pracować, odłączam komputer od sieci bez wyłączania go i zgłaszam na wlamy@action.pl",
     "Usuwam maila i historię przeglądarki"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Dostajesz SMS od „kuriera” z prośbą o dopłatę 1,50 zł i linkiem. Co robisz?",
    "options": [
     "Klikam, bo kwota jest mała",
     "Nie klikam i zgłaszam SMS na wlamy@action.pl (zrzut ekranu z numerem nadawcy)",
     "Klikam, ale nie podaję danych karty",
     "Odpisuję „STOP”"
    ],
    "correct": 1,
    "basis": ""
   },
   {
    "q": "Telefon: „Dzwonię z IT, proszę podać hasło, bo musimy je zresetować”. Co robisz?",
    "options": [
     "Podaję hasło, bo to IT",
     "Podaję tylko pierwsze cztery znaki",
     "Rozłączam się i zgłaszam próbę wyłudzenia, bo IT nigdy nie prosi o hasło",
     "Proszę o numer i oddzwaniam później z hasłem"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Mail od „prezesa” prosi o pilny, poufny przelew na nowy rachunek. Co robisz?",
    "options": [
     "Wykonuję przelew, bo to polecenie prezesa",
     "Odpowiadam na ten mail z pytaniem, czy to na pewno on",
     "Weryfikuję polecenie innym kanałem, dzwoniąc na numer, który znam z wcześniej, i zgłaszam wiadomość",
     "Przekazuję mail koleżance, żeby zdecydowała"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Strona wyświetla „Potwierdź, że nie jesteś robotem” i każe wcisnąć Windows + R i wkleić polecenie. Co robisz?",
    "options": [
     "Wykonuję instrukcję, to zwykła weryfikacja",
     "Zamykam stronę, niczego nie uruchamiam i zgłaszam zdarzenie",
     "Wklejam polecenie, ale go nie zatwierdzam",
     "Wykonuję instrukcję, jeśli antywirus milczy"
    ],
    "correct": 1,
    "basis": ""
   },
   {
    "q": "Które z poniższych jest sygnałem fałszywej wiadomości?",
    "options": [
     "Adres nadawcy pasuje do domeny firmy, a treść jest neutralna",
     "Presja czasu, nietypowy adres nadawcy lub linku i prośba o dane",
     "Wiadomość przyszła w godzinach pracy",
     "Wiadomość ma logo firmy"
    ],
    "correct": 1,
    "basis": ""
   },
   {
    "q": "Dostajesz mail od „współpracownika” z prośbą o zmianę rachunku do wypłaty. Nazwa nadawcy jest znajoma, ale adres pochodzi z obcej domeny. Co robisz?",
    "options": [
     "Odpowiadam i pytam o dokumenty",
     "Zmieniam rachunek, bo nazwa się zgadza",
     "Nie odpowiadam, potwierdzam sprawę telefonem na znany numer i zgłaszam wiadomość na wlamy@action.pl",
     "Przekazuję wiadomość dalej koleżance z kadr"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Czy możesz zataić fakt kliknięcia w podejrzany link, jeśli komputer wydaje się działać normalnie?",
    "options": [
     "Tak, jeśli nic się nie dzieje",
     "Tak, jeśli sam to naprawię",
     "Nie. Zgłaszasz od razu, bo liczy się czas, a za zgłoszenie w dobrej wierze nie ma konsekwencji",
     "Tak, jeśli to był tylko jeden link"
    ],
    "correct": 2,
    "basis": ""
   },
   {
    "q": "Dostawca z zagranicy pisze na komunikatorze, że od jutra zmienia numer rachunku, bo inaczej cena wzrośnie. Co robisz?",
    "options": [
     "Zmieniam rachunek w systemie, żeby nie stracić dobrej ceny",
     "Proszę o fakturę z nowym rachunkiem w tym samym czacie",
     "Nie zmieniam rachunku. Potwierdzam zmianę telefonem na numer ze strony firmy lub z umowy i zgłaszam próbę na wlamy@action.pl",
     "Odpisuję w tym samym czacie z prośbą o potwierdzenie zmiany"
    ],
    "correct": 2,
    "basis": ""
   }
  ]
 }
};

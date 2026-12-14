# Szkolenie „Higiena cyfrowa w ACTION”

E-learning SCORM 1.2 dla pracowników i współpracowników Action SA (Dolineo), ok. 25 minut, 24 ekrany i test 13 pytań (próg 80%, czyli 11 poprawnych).

## Zawartość
- `scorm/` – zawartość paczki SCORM (to, co trafia do `Higiena cyfrowa w ACTION.zip`). Treść jest w `scorm/js/content.js`.
- `content_dump.json` – ta sama treść jako JSON, do czytania i porównań.
- `narzedzia/` – skrypty pomocnicze użyte przy wersji po uwagach IOD (13.12.2026):
  - `edit.py`, `edit2.py`, `edit3.py`, `edit4.py` – kolejne zmiany treści (KSC i RODO, rodo@action.pl, „Co i gdzie zgłaszać”, poczta Internal/Public, kary dla podmiotu kluczowego, zasady dla handlowców, zakupów i finansów),
  - `sa.py` – zamiana „Action” na „Action SA”.
  - `shots.py` – zrzuty ekranów każdego ekranu szkolenia (Playwright + Chrome),
  - `build_pptx.py` – prezentacja PPTX ze zrzutów, z pełnym tekstem w notatkach prelegenta.

Skrypty mają na sztywno ścieżki z maszyny autora (`~/hc/...`), więc przed użyciem trzeba je dostosować.

## Budowa paczki
Spakować do ZIP-a pliki: `imsmanifest.xml`, `index.html`, `css/style.css`, `js/*.js`, `img/*.png` (bez folderu nadrzędnego).

## Pliki binarne
Gotowe `.zip`, `.pptx` i `.pdf` nie są w repozytorium. Leżą w folderze szkolenia na Dropboxie.

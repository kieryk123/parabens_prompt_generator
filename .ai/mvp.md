# MVP: Generator Promptów JSON dla Nano Banana

## 1. GŁÓWNY PROBLEM (Problem Statement)

### Persona
Głównymi użytkownikami MVP są dwie konkretne osoby korzystające z narzędzia prywatnie:
- mężczyzna, 28 lat, Polska,
- kobieta, 23 lata, Brazylia.

Oboje tworzą spersonalizowane materiały wizualne z użyciem generatorów obrazów AI, a następnie zamieniają je na krótkie wideo w narzędziach typu image-to-video. Użytkownikami realnie klikającymi w produkt są sami twórcy promptów, nie zespół, nie administrator i nie klienci końcowi.

### Sytuacja decyzyjna
Problem pojawia się w momencie przygotowywania obrazu wejściowego do krótkiego wideo. Użytkownik chce wygenerować:
- obraz zgodny z konkretną sceną,
- z dwiema postaciami,
- z określonym wyglądem, ubiorem, emocją, kadrem i lokacją,
- z personalizowanym napisem umieszczonym w scenie,
- oraz drugi bardzo podobny obraz, który będzie naturalną kontynuacją pierwszego ujęcia do kolejnej 8-sekundowej części wideo.

### Obecne obejścia
Obecnie użytkownik:
- pisze prompty ręcznie,
- układa je samodzielnie w formacie JSON,
- kopiuje stare prompty i ręcznie podmienia ich fragmenty,
- pilnuje ręcznie spójności pomiędzy dwoma promptami dla dwóch kolejnych scen.

### Dlaczego to nie działa
Obecne podejście jest niewydajne, ponieważ:
- przygotowanie jednego kompletu promptów zajmuje około 15 minut,
- wymaga dobrej znajomości struktury JSON,
- łatwo o błędy składniowe lub logiczne,
- prompty opisane językiem naturalnym dają nieprzewidywalne rezultaty,
- trudno zachować spójność postaci i sceny między dwoma kadrami,
- personalizacja napisu w obrazie wymaga każdorazowo ręcznego dopisywania instrukcji.

### Konsekwencja braku rozwiązania
Jeśli problem nie zostanie rozwiązany, użytkownik będzie nadal:
- tracił około 10 dodatkowych minut na każdy komplet promptów względem oczekiwanego czasu docelowego,
- wykonywał ręczne poprawki JSON,
- uzyskiwał mniej przewidywalne obrazy,
- częściej generował niespójne pary kadrów do dwóch części wideo,
- ponosił koszt czasu i frustracji przy codziennej pracy.

Przy codziennym użyciu oznacza to co najmniej kilkadziesiąt minut tygodniowo straconych na ręczne składanie promptów zamiast na iterację kreatywną.

## 2. HIPOTEZA WARTOŚCI (Value Hypothesis)

> Jeśli dostarczymy generator promptów JSON dla użytkowników tworzących spersonalizowane obrazy do wideo, to będą oni w stanie szybciej generować poprawne i powtarzalne prompty, co spowoduje mniej pracy ręcznej i bardziej przewidywalne obrazy.

### Dlaczego to ma znaczenie ekonomicznie
To MVP ma znaczenie ekonomiczne na poziomie produktywności użytkownika:
- skraca czas operacyjny potrzebny do przygotowania promptów,
- obniża koszt ręcznego poprawiania błędów,
- zmniejsza liczbę nieudanych prób generowania obrazów,
- zwiększa szansę na szybkie uzyskanie dwóch spójnych ujęć do dwóch części wideo.

Nawet bez monetyzacji komercyjnej produkt ma uzasadnienie ekonomiczne jako narzędzie oszczędzające czas w codziennym workflow.

### Co musi się wydarzyć, aby uznać hipotezę za potwierdzoną
Hipotezę uznajemy za potwierdzoną, jeśli w ciągu 1-2 tygodni używania:
- średni czas przygotowania kompletu promptów spadnie z około 15 minut do maksymalnie 5 minut,
- liczba ręcznych poprawek JSON wyraźnie się zmniejszy,
- użytkownicy będą używać narzędzia codziennie,
- para wygenerowanych promptów częściej będzie prowadzić do dwóch spójnych kadrów nadających się do dwóch kolejnych części wideo.

## 3. NAJMNIEJSZY ZESTAW FUNKCJONALNOŚCI (Strict MVP Scope)

Poniżej wyłącznie funkcje konieczne do weryfikacji hipotezy.

### 3.1. Ustrukturyzowany formularz generowania promptu
**Co dokładnie robi?**
- Zbiera wszystkie dane potrzebne do zbudowania promptu JSON dla jednego zestawu scen.
- Umożliwia wybór parametrów dla dwóch postaci oraz sceny.
- Obsługuje pola predefiniowane oraz pola typu „wpisz własne”.
- Obsługuje interfejs w języku polskim i portugalskim.

Minimalny zakres pól:
- płeć i konfiguracja dwóch postaci,
- etniczność,
- wygląd,
- ubiór,
- lokacja,
- styl kadru,
- oświetlenie,
- emocje,
- proporcje 9:16 lub 16:9,
- dodatkowe instrukcje własne.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Czy scena jest wystarczająco dobrze opisana, aby wygenerować obraz zgodny z założeniem.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Nie. To rdzeń MVP.

### 3.2. Wstrzykiwanie stałych elementów promptu
**Co dokładnie robi?**
- Automatycznie dodaje do JSON-a niezmienne elementy, których użytkownik nie ustawia w kreatorze:
  - styl zawsze fotorealistyczny,
  - stałe negatywne elementy promptu.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Użytkownik nie musi decydować o tych elementach przy każdej sesji; może ufać, że baza promptu jest spójna.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Nie w pełni. Bez tej funkcji spada przewidywalność i rośnie liczba ręcznych poprawek.

### 3.3. Moduł personalizowanego napisu w scenie
**Co dokładnie robi?**
- Pozwala wpisać własny tekst, który ma pojawić się na obrazie.
- Pozwala wybrać miejsce napisu z listy predefiniowanej, np.:
  - koszulka,
  - balony,
  - ściana,
  - dekoracja,
  - stół,
  - inne miejsce wskazane ręcznie przez użytkownika.
- Dodaje odpowiednią instrukcję do JSON-a.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Czy prompt nadaje się do spersonalizowanego wideo-prezentu.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Nie dla głównego przypadku użycia, ponieważ personalizacja jest kluczową częścią wartości narzędzia.

### 3.4. Automatyczne generowanie dwóch powiązanych promptów
**Co dokładnie robi?**
- Z jednego formularza generuje dwa prompty:
  - Prompt A: scena bazowa,
  - Prompt B: bardzo podobna scena z lekko zmienionym kadrem, ułożeniem postaci lub elementów.
- Zachowuje te same postacie, tę samą tożsamość wizualną i tę samą logikę sceny.
- Pozwala na minimalne sterowanie siłą zmiany między A i B.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Czy para promptów nadaje się do wygenerowania dwóch następujących po sobie ujęć do dwóch części wideo.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Nie. Główna wartość produktu dotyczy właśnie szybkiego tworzenia dwóch spójnych promptów do sekwencyjnego wideo.

### 3.5. Wynik w formacie JSON + kopiowanie jednym kliknięciem
**Co dokładnie robi?**
- Wyświetla gotowy JSON dla promptu A i promptu B.
- Umożliwia skopiowanie każdego promptu jednym kliknięciem.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Czy wynik nadaje się od razu do użycia w zewnętrznym narzędziu generującym obraz.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Nie. Użytkownik musi móc od razu wykorzystać rezultat bez dodatkowej obróbki.

### 3.6. Lokalna historia ostatnich zestawów promptów
**Co dokładnie robi?**
- Zapisuje lokalnie ostatnie 50 wygenerowanych zestawów.
- Pozwala otworzyć poprzedni zestaw jako bazę do edycji.
- Pozwala ponownie skopiować JSON.
- Pozwala usunąć wpis z historii.
- Najstarsze wpisy są usuwane po przekroczeniu limitu 50.

**Jaką decyzję użytkownik może dzięki niej podjąć?**
- Czy szybciej wrócić do sprawdzonej konfiguracji zamiast budować prompt od zera.

**Czy bez niej hipoteza nadal może być zweryfikowana?**
- Tak, ale słabiej. W tym MVP historia zostaje włączona, ponieważ produkt ma być używany codziennie i ma skracać również czas kolejnych sesji, nie tylko pierwszego użycia.

## 4. GŁÓWNY PRZEPŁYW UŻYTKOWNIKA (Primary User Flow)

### Przepływ 1: wygenerowanie nowego zestawu promptów
1. Użytkownik otwiera aplikację webową.
2. Wybiera język interfejsu: polski lub portugalski.
3. Wypełnia formularz sceny:
   - ustawia dwie postacie,
   - wybiera wygląd, etniczność, ubiór, emocje, lokację, kadr, oświetlenie i proporcje,
   - wpisuje własne instrukcje tam, gdzie są potrzebne,
   - wpisuje tekst do umieszczenia na obrazie,
   - wybiera miejsce napisu lub wpisuje je ręcznie.
4. Ustawia minimalną siłę różnicy pomiędzy promptem A i B.
5. Klika „Generuj”.
6. Otrzymuje dwa gotowe prompty JSON.
7. Kopiuje prompt A i/lub prompt B jednym kliknięciem.
8. Wkleja je do zewnętrznego narzędzia generującego obraz.

### Przepływ 2: ponowne użycie starego zestawu
1. Użytkownik otwiera aplikację.
2. Przechodzi do historii lokalnej.
3. Wybiera wcześniejszy zestaw promptów.
4. Otwiera go jako bazę do edycji.
5. Wprowadza drobne zmiany.
6. Ponownie generuje i kopiuje JSON.

MVP posiada tylko dwa kluczowe przepływy: nowe generowanie oraz szybki powrót do wcześniej użytej konfiguracji.

## 5. DANE I INTEGRACJE

### Źródła danych
MVP korzysta wyłącznie z:
- danych wpisanych przez użytkownika w formularzu,
- lokalnych list predefiniowanych opcji w aplikacji,
- lokalnie zapisanej historii promptów w przeglądarce.

### Aktualizacja danych
- Presety i tłumaczenia są aktualizowane ręcznie wraz z wdrożeniem nowej wersji aplikacji.
- Historia promptów aktualizuje się lokalnie po każdej generacji lub edycji.

### Cache i przechowywanie
- Brak zewnętrznego cache.
- Historia przechowywana lokalnie w przeglądarce użytkownika.
- Dane nie są synchronizowane między urządzeniami.

### Minimalny zakres danych potrzebny do działania MVP
- parametry dwóch postaci,
- parametry sceny,
- tekst personalizowany,
- miejsce napisu,
- dodatkowe instrukcje własne,
- proporcje obrazu,
- poziom zmiany pomiędzy promptem A i B,
- wygenerowany JSON A i B,
- znacznik czasu wpisu historii.

### Integracje
- Brak integracji z generatorami obrazów,
- brak integracji z wideo,
- brak integracji z chmurą,
- brak integracji z kontami użytkowników.

## 6. AUTORYZACJA I MONETYZACJA (jeśli dotyczy MVP)

### Autoryzacja
- MVP nie wymaga logowania.
- MVP nie posiada kont użytkowników.
- Dostęp do historii odbywa się wyłącznie lokalnie w tej samej przeglądarce i na tym samym urządzeniu.

### Monetyzacja
- Monetyzacja nie jest częścią MVP.
- Produkt jest budowany do użytku prywatnego.
- Płatność nie jest elementem walidacji.

## 7. CO NIE WCHODZI W ZAKRES MVP (Anti-Scope)

Poza zakresem MVP znajdują się explicite:
- generowanie obrazów w aplikacji,
- generowanie wideo w aplikacji,
- jakakolwiek bezpośrednia integracja z narzędziami zewnętrznymi,
- logowanie i profile użytkowników,
- synchronizacja danych między urządzeniami,
- autosave i przechowywanie danych w chmurze,
- eksport promptów do pliku,
- import własnych presetów,
- edytor JSON-a,
- podgląd obrazu,
- analityka użycia,
- panel administracyjny,
- role użytkowników,
- wersja natywna mobilna,
- zaawansowane reguły personalizacji scen zależne od wielu warunków,
- system rekomendacji promptów oparty o AI,
- współdzielenie promptów,
- oznaczanie promptów jako ulubione,
- ręczne nazwy promptów jako osobna funkcja organizacji biblioteki.

## 8. KRYTERIA SUKCESU (Measurable Success Criteria)

MVP uznajemy za skuteczne, jeśli spełni wszystkie poniższe warunki:

### Wartość dla użytkownika
- Użytkownik jest w stanie wygenerować komplet dwóch promptów JSON w maksymalnie 5 minut.
- Co najmniej w większości sesji nie jest potrzebna ręczna poprawka struktury JSON.
- W co najmniej 7 na 10 prób para promptów prowadzi do dwóch wizualnie spójnych kadrów ocenionych przez użytkowników jako użyteczne do dwóch części wideo.

### Aktywność i retencja
- Narzędzie jest używane codziennie przez okres minimum 7 kolejnych dni testowych.
- Użytkownicy wracają do historii i wykorzystują poprzednie konfiguracje zamiast tworzyć wszystko od zera.

### Wydajność systemu
- Wygenerowanie JSON trwa poniżej 1 sekundy od kliknięcia przycisku.
- Kopiowanie promptu działa jednym kliknięciem.
- Aplikacja działa poprawnie na desktopie i na telefonie.

### Skala danych
- MVP obsługuje minimum:
  - 10 opcji etniczności,
  - 10 opcji emocji,
  - 10 opcji lokacji,
  - 5 opcji oświetlenia,
  - 5 opcji kadrów,
  - 10 opcji ubioru,
  - oraz opcję ręcznego wpisania wartości w każdej z tych kategorii.
- Historia przechowuje do 50 ostatnich zestawów.

## 9. OGRANICZENIA TECHNICZNE

### Maksymalny zakres danych
- Lista presetów jest ograniczona do małego, ręcznie kuratowanego zbioru opcji.
- Historia jest ograniczona do 50 ostatnich zestawów.
- Brak przechowywania plików, obrazów i wideo.

### Docelowe środowisko
- Responsive web app.
- Obsługa desktop i mobile web.
- Bez aplikacji natywnej.

### Ograniczenia wydajnościowe
- Generowanie JSON musi odbywać się lokalnie i szybko.
- Docelowy czas odpowiedzi interfejsu po kliknięciu „Generuj” to poniżej 1 sekundy.

### Wymagania dotyczące cache i przechowywania
- Brak backendu.
- Brak serwerowej bazy danych.
- Lokalna trwałość historii po stronie przeglądarki.
- Utrata historii po wyczyszczeniu danych przeglądarki jest akceptowalnym kompromisem MVP.

### Architektoniczne kompromisy
- MVP wspiera wyłącznie jeden format wyjściowy: Nano Banana.
- Mechanizm tworzenia promptu B nie korzysta z AI ani z dynamicznej analizy sceny; bazuje na z góry określonych regułach lekkiej modyfikacji.
- Stałe elementy promptu, takie jak fotorealizm i negatywne instrukcje, są zapisane na stałe w logice generatora.
- Tłumaczenia interfejsu PL/PT są utrzymywane ręcznie.
- Brak synchronizacji między urządzeniami jest świadomym uproszczeniem.

## Założenia przyjęte do dokumentu
- Historia jest realizowana lokalnie w przeglądarce.
- Limit historii wynosi 50 wpisów.
- Wariant B jest generowany automatycznie na podstawie stałych reguł niewielkiej zmiany.
- Funkcje ulubionych i ręcznych nazw zostały świadomie wykluczone z MVP jako elementy niepotrzebne do weryfikacji głównej hipotezy.

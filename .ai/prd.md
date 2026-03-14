# Dokument wymagań produktu (PRD) - Parabens Prompt Generator

## 1. Przegląd produktu

### 1.1. Cel produktu

Parabens Prompt Generator to responsywna aplikacja webowa do lokalnego generowania dwóch powiązanych promptów JSON dla formatu Nano Banana. Produkt ma skrócić czas przygotowania poprawnego zestawu promptów do sceny z dwiema postaciami oraz zwiększyć spójność dwóch kolejnych ujęć wykorzystywanych później do krótkiego wideo.

### 1.2. Kontekst użycia

Produkt jest budowany do użytku prywatnego przez dwie osoby tworzące spersonalizowane materiały wizualne z użyciem generatorów obrazów AI oraz narzędzi image-to-video. Użytkownik końcowy nie oczekuje edytora JSON, backendu, logowania ani integracji z zewnętrznymi generatorami. Oczekuje szybkiego formularza, przewidywalnego wyniku i możliwości natychmiastowego skopiowania gotowego JSON.

### 1.3. Zakres MVP

MVP obejmuje:

1. formularz do skonfigurowania jednego zestawu scen z dokładnie dwiema postaciami,
2. wygenerowanie dwóch promptów JSON: Prompt A i Prompt B,
3. obsługę personalizowanego napisu w scenie,
4. kopiowanie Promptu A i Promptu B jednym kliknięciem,
5. lokalną historię ostatnich 50 zestawów promptów,
6. interfejs w języku polskim i portugalskim,
7. wynikowy JSON zawsze generowany po angielsku.

### 1.4. Główne założenia produktowe

Produkt opiera się na następujących założeniach:

1. Aplikacja działa bez backendu, bez logowania i bez synchronizacji danych między urządzeniami.
2. Wszystkie dane użytkownika, w tym historia, są przechowywane lokalnie w przeglądarce.
3. Każdy zestaw promptów zawiera dokładnie 2 postacie, modelowane jako `subject_1` i `subject_2`.
4. Jedna i tylko jedna postać pełni rolę osoby trzymającej kadr selfie.
5. Dominującym typem sceny jest selfie, a kamera pozostaje niewidoczna.
6. Styl fotorealistyczny oraz stały zestaw negatywnych instrukcji są wstrzykiwane automatycznie przez generator.
7. Formularz startuje bez presetów scen.
8. Pola opcjonalne są pomijane w JSON, a nie zapisywane jako `null`.
9. Słowniki kluczowych pól korzystają z modelu hybrydowego: lista opcji plus wartość własna użytkownika.
10. Emocja nie jest osobnym polem i jest modelowana w ramach pola `pose`.

### 1.5. Wartość biznesowa MVP

Wartość produktu polega na ograniczeniu ręcznej pracy podczas codziennego przygotowywania promptów. Narzędzie ma zmniejszyć czas operacyjny, ograniczyć liczbę błędów strukturalnych w JSON oraz poprawić przewidywalność wizualnej spójności pomiędzy Promptem A i Promptem B.

## 2. Problem użytkownika

### 2.1. Sytuacja problemowa

Użytkownik chce szybko przygotować dwa prawie identyczne prompty opisujące dwa kolejne kadry tej samej sceny. Oba prompty mają zawierać te same postacie, ich wygląd, ubiór oraz spersonalizowany napis, a jednocześnie różnić się na tyle, by uzyskać naturalną kontynuację ujęcia w krótkim wideo.

### 2.2. Aktualny sposób pracy

Obecnie użytkownik:

1. tworzy prompty ręcznie,
2. samodzielnie pilnuje struktury JSON,
3. kopiuje stare prompty i ręcznie podmienia fragmenty,
4. ręcznie zachowuje spójność pomiędzy dwoma kadrami,
5. każdorazowo dopisuje instrukcję personalizowanego napisu.

### 2.3. Główne trudności

Obecne podejście jest niewydajne z kilku powodów:

1. przygotowanie jednego kompletu promptów trwa około 15 minut,
2. łatwo o błędy składniowe i logiczne w JSON,
3. trudno zachować spójność wyglądu postaci i sceny pomiędzy dwoma promptami,
4. trudno powtarzalnie opisać personalizowany tekst i jego pozycję,
5. naturalne, ręcznie pisane prompty dają mniej przewidywalne rezultaty.

### 2.4. Oczekiwany efekt

Użytkownik potrzebuje narzędzia, które pozwoli w maksymalnie 5 minut wygenerować dwa gotowe prompty JSON, zachowujące spójność postaci i logiki sceny, bez konieczności ręcznego poprawiania struktury.

### 2.5. Hipoteza wartości

Jeżeli użytkownik otrzyma prosty, lokalny generator promptów JSON z dwujęzycznym interfejsem i deterministyczną logiką różnic pomiędzy Promptem A i Promptem B, to będzie przygotowywał poprawne prompty szybciej, z mniejszą liczbą poprawek i z wyższą przewidywalnością wynikowych obrazów.

## 3. Wymagania funkcjonalne

### 3.1. Dostęp i model działania aplikacji

#### FR-001. Aplikacja musi działać jako responsywna aplikacja webowa na desktopie i mobile.

#### FR-002. Aplikacja nie może wymagać logowania, konta użytkownika ani backendu do działania w MVP.

#### FR-003. Dane formularza i historii muszą być przechowywane lokalnie w przeglądarce użytkownika.

#### FR-004. Aplikacja musi umożliwiać przełączenie języka interfejsu pomiędzy polskim i portugalskim.

#### FR-005. Zmiana języka interfejsu nie może wpływać na język wygenerowanego JSON, który zawsze musi być angielski.

#### FR-006. Nowa sesja formularza musi startować bez presetów scen i bez automatycznego wypełniania treści użytkownika.

### 3.2. Model danych formularza

#### FR-007. Formularz musi zawsze obsługiwać dokładnie 2 postacie.

Postacie są modelowane jako `subject_1` i `subject_2`.

#### FR-008. Każda postać musi posiadać zestaw pól opisujących co najmniej:

`gender`, `age`, `ethnicity`, `skin_tone`, `height`, `build`, `pose`, `hair_color`, `hair_length`, `hair_type_or_style`, `eyes`, `upper_clothing`, `lower_clothing` oraz opcjonalny `prop`.

#### FR-009. Jedna i tylko jedna postać musi być oznaczona jako `is_selfie_holder`.

W MVP przyjmuje się domyślne oznaczenie `subject_1` jako osoby trzymającej kadr, z możliwością zmiany przez użytkownika.

#### FR-010. Formularz musi wspierać dowolną parę płci: kobieta-kobieta, mężczyzna-mężczyzna oraz kobieta-mężczyzna.

#### FR-011. Słowniki dla kluczowych cech postaci i sceny muszą działać w modelu hybrydowym.

Oznacza to listę najczęstszych opcji oraz możliwość wpisania własnej wartości.

#### FR-012. Minimalny zestaw słowników predefiniowanych musi obejmować co najmniej kategorie:

etniczność, kolor skóry, kolor włosów, długość włosów, styl włosów, kolor oczu, sylwetka oraz poza.

#### FR-013. MVP nie wprowadza ograniczeń wieku w warstwie produktowej poza techniczną możliwością zapisania wartości w formularzu i wyniku.

### 3.3. Model ubioru i rekwizytów

#### FR-014. Model ubioru każdej postaci musi być rozdzielony na część górną i dolną.

#### FR-015. Górna część stroju musi wspierać wariant `bare chest` lub `no upper clothing`.

#### FR-016. Generator musi zachować identyczny ubiór postaci pomiędzy Promptem A i Promptem B.

#### FR-017. Każda postać może mieć zero lub jeden opcjonalny rekwizyt (`prop`).

#### FR-018. Rekwizyt (`prop`) i nośnik napisu (`text_carrier`) muszą być modelowane jako niezależne pojęcia.

### 3.4. Model sceny i personalizowanego napisu

#### FR-019. Formularz sceny musi umożliwiać ustawienie co najmniej:

lokacji, kadru, oświetlenia, proporcji obrazu, pozy postaci oraz dodatkowych instrukcji własnych.

#### FR-020. Emocja nie może być modelowana jako osobne pole formularza.

Jej opis ma być zawarty w polu `pose`.

#### FR-021. Formularz musi umożliwiać wpisanie jednego wspólnego personalizowanego tekstu dla całego zestawu promptów.

#### FR-022. Formularz musi umożliwiać wybór wspólnego nośnika napisu (`text_carrier`) dla całego zestawu promptów.

#### FR-023. Predefiniowana lista najczęstszych nośników napisu musi obejmować co najmniej:

górną część stroju, ścianę w tle, balony, dekorację oraz tort.

#### FR-024. Użytkownik musi mieć możliwość podania własnego nośnika napisu poza listą predefiniowaną.

#### FR-025. Jeśli nośnikiem napisu jest górna część stroju, generator musi domyślnie przypisać identyczny napis do górnej części stroju obu postaci jednocześnie.

#### FR-026. Jeśli którakolwiek z postaci ma ustawione `bare chest` lub `no upper clothing`, nośnik `upper clothing` nie może zostać użyty dla zestawu promptów.

#### FR-027. W MVP nie są wprowadzane dodatkowe ograniczenia długości, formatu ani treści personalizowanego napisu poza techniczną obsługą danych wejściowych.

### 3.5. Generowanie Promptu A i Promptu B

#### FR-028. Jedna akcja generowania musi tworzyć dwa prompty JSON: Prompt A i Prompt B.

#### FR-029. Prompt A jest sceną bazową wynikającą bezpośrednio z danych formularza.

#### FR-030. Prompt B musi zachować identyczne:

postacie, wygląd postaci, ubiór oraz pozycję napisu.

#### FR-031. Prompt B może zmieniać wyłącznie w ograniczonym zakresie:

kadr, ułożenie postaci, względną pozycję jednej osoby względem drugiej oraz posturę lub ustawienie ciała.

#### FR-032. Generator musi wspierać prosty, deterministyczny mechanizm sterowania siłą zmiany pomiędzy Promptem A i Promptem B.

W MVP przyjmuje się trzy poziomy zmiany: niski, średni i wysoki.

#### FR-033. Dla tego samego zestawu danych wejściowych i tego samego poziomu zmiany generator musi zwracać przewidywalny, powtarzalny wynik strukturalny.

### 3.6. Stałe elementy promptu i format wyjściowy

#### FR-034. Generator musi automatycznie wstrzykiwać stałe elementy promptu niewidoczne jako osobne pola formularza.

#### FR-035. Stałe elementy promptu muszą obejmować co najmniej:

styl fotorealistyczny, niewidoczną kamerę, dominujący tryb selfie oraz stały zestaw `negative_prompt` utrzymywany w logice aplikacji.

#### FR-036. Wynikowy JSON musi być zawsze generowany po angielsku, niezależnie od języka interfejsu i języka wprowadzonych etykiet formularza.

#### FR-037. Puste pola opcjonalne muszą być pomijane w wyniku JSON.

#### FR-038. Generator nie może zapisywać pustych wartości jako `null` tylko dlatego, że pole istnieje w modelu wewnętrznym.

### 3.7. Prezentacja wyniku i kopiowanie

#### FR-039. Aplikacja musi wyświetlać Prompt A i Prompt B jako dwa odrębne wyniki JSON.

#### FR-040. Użytkownik musi mieć możliwość skopiowania Promptu A jednym kliknięciem.

#### FR-041. Użytkownik musi mieć możliwość skopiowania Promptu B jednym kliknięciem.

#### FR-042. Czas od kliknięcia „Generuj” do prezentacji obu wyników powinien pozostawać poniżej 1 sekundy w typowych warunkach pracy lokalnej.

### 3.8. Lokalna historia promptów

#### FR-043. Po każdej generacji aplikacja musi zapisać lokalnie kompletny zestaw promptów wraz z danymi formularza potrzebnymi do ponownego użycia.

#### FR-044. Historia musi przechowywać maksymalnie 50 ostatnich zestawów promptów.

#### FR-045. Po przekroczeniu limitu 50 wpisów aplikacja musi automatycznie usuwać najstarszy wpis.

#### FR-046. Użytkownik musi móc otworzyć wpis z historii jako bazę do dalszej edycji.

#### FR-047. Użytkownik musi móc ponownie skopiować Prompt A lub Prompt B bezpośrednio z historii.

#### FR-048. Użytkownik musi móc usunąć pojedynczy wpis z historii.

## 4. Granice produktu

### 4.1. Elementy wchodzące w zakres MVP

W zakres MVP wchodzi wyłącznie lokalne przygotowanie danych wejściowych i wygenerowanie poprawnej pary promptów JSON do dalszego użycia poza aplikacją. Produkt nie odpowiada za wygenerowanie obrazu ani za późniejszy etap tworzenia wideo.

### 4.2. Elementy poza zakresem MVP

Poza zakresem MVP pozostają:

1. generowanie obrazów w aplikacji,
2. generowanie wideo w aplikacji,
3. integracje z zewnętrznymi generatorami obrazów lub wideo,
4. logowanie, konta i profile użytkowników,
5. synchronizacja danych między urządzeniami,
6. autosave w chmurze,
7. eksport promptów do pliku,
8. import presetów,
9. edytor JSON,
10. podgląd obrazu,
11. analityka produktu w aplikacji,
12. panel administracyjny,
13. role i uprawnienia użytkowników,
14. aplikacja natywna mobile,
15. system rekomendacji promptów oparty o AI,
16. współdzielenie promptów,
17. oznaczanie promptów jako ulubione,
18. ręczne nazwy promptów jako osobna funkcja organizacyjna.

### 4.3. Ograniczenia techniczne i architektoniczne

1. MVP wspiera tylko jeden format wyjściowy: Nano Banana.
2. Logika różnic pomiędzy Promptem A i Promptem B nie korzysta z AI i musi być oparta o z góry określone reguły.
3. Historia jest lokalna i może zostać utracona po wyczyszczeniu danych przeglądarki.
4. Tłumaczenia interfejsu są utrzymywane ręcznie.
5. Brak backendu oznacza brak centralnego źródła danych i brak współdzielenia historii.

### 4.4. Założenia do doprecyzowania przed implementacją

Następujące elementy wymagają formalnego doprecyzowania lub zamrożenia przed rozpoczęciem developmentu produkcyjnego:

1. finalna specyfikacja `JSON v1`, w tym pełna lista kluczy i przykład referencyjnego outputu,
2. ostateczna matryca pól `required`, `optional`, `hidden default` i `omit if empty`,
3. pełne listy opcji dla lokacji, kadrów, oświetlenia, typów ubioru, rekwizytów i nośników napisu,
4. szczegółowa mapa zmian dla poziomów niski, średni i wysoki pomiędzy Promptem A i Promptem B,
5. finalna kanoniczna treść `negative_prompt`,
6. praktyczny sposób mierzenia sukcesu MVP bez analityki w produkcie.

### 4.5. Ryzyka produktowe

1. Brak ograniczeń wieku w MVP zwiększa elastyczność, ale wymaga świadomej odpowiedzialności na etapie realnego użycia promptów.
2. Brak ograniczeń długości i formatu personalizowanego napisu upraszcza MVP, ale może obniżać czytelność lub przewidywalność wygenerowanych obrazów.
3. Brak presetów wspiera elastyczność, ale może wydłużyć pierwsze użycie, jeśli formularz nie zostanie dobrze zaprojektowany.

## 5. Historyjki użytkowników

### US-001. Dostęp bez logowania

- ID: US-001
- Tytuł: Korzystanie z aplikacji bez konta i bez logowania
- Opis: Jako użytkownik chcę otworzyć aplikację i od razu z niej korzystać bez tworzenia konta, aby nie tracić czasu na autoryzację i pracować lokalnie.
- Kryteria akceptacji:

1. Użytkownik może otworzyć aplikację i przejść do formularza bez logowania, rejestracji i podawania danych konta.
2. Dane historii zapisują się wyłącznie lokalnie w przeglądarce używanej przez użytkownika.
3. Po otwarciu aplikacji na innym urządzeniu lub w innej przeglądarce historia nie jest synchronizowana.

### US-002. Wybór języka interfejsu

- ID: US-002
- Tytuł: Przełączanie interfejsu między polskim i portugalskim
- Opis: Jako użytkownik chcę korzystać z interfejsu po polsku albo po portugalsku, aby szybciej i pewniej wypełniać formularz.
- Kryteria akceptacji:

1. Użytkownik może wybrać język polski lub portugalski podczas rozpoczęcia pracy oraz zmienić go później.
2. Po zmianie języka wszystkie etykiety, przyciski i komunikaty formularza aktualizują się do wybranego języka.
3. Wygenerowany JSON pozostaje po angielsku niezależnie od wybranego języka interfejsu.

### US-003. Start od pustego formularza

- ID: US-003
- Tytuł: Rozpoczęcie nowej konfiguracji bez presetów
- Opis: Jako użytkownik chcę zaczynać od pustego formularza, aby samodzielnie budować scenę bez narzuconych presetów.
- Kryteria akceptacji:

1. Nowy formularz nie wypełnia automatycznie sceny gotowym presetem.
2. Dane z poprzedniej sesji nie pojawiają się automatycznie w nowym formularzu, chyba że użytkownik świadomie otworzy wpis z historii.
3. Stałe elementy generatora, takie jak fotorealizm czy `negative_prompt`, pozostają ukrytymi domyślnymi, a nie presetem sceny.

### US-004. Konfiguracja dokładnie dwóch postaci

- ID: US-004
- Tytuł: Zdefiniowanie dwóch postaci i roli selfie holdera
- Opis: Jako użytkownik chcę skonfigurować dokładnie dwie postacie oraz określić, która z nich trzyma kadr selfie, aby generator budował zgodny zestaw promptów.
- Kryteria akceptacji:

1. Formularz zawsze udostępnia dokładnie dwie sekcje postaci: `subject_1` i `subject_2`.
2. Użytkownik nie może dodać trzeciej postaci ani usunąć jednej z dwóch wymaganych postaci.
3. Dokładnie jedna postać jest oznaczona jako `is_selfie_holder`.
4. Domyślnie `subject_1` jest ustawiony jako osoba trzymająca kadr, a użytkownik może to zmienić.

### US-005. Wprowadzanie cech postaci

- ID: US-005
- Tytuł: Opis wyglądu postaci z użyciem list i wartości własnych
- Opis: Jako użytkownik chcę opisać każdą postać przez zestaw kluczowych cech wyglądu, aby otrzymać przewidywalny i spójny wynik wizualny.
- Kryteria akceptacji:

1. Dla każdej postaci dostępne są pola co najmniej dla płci, wieku, etniczności, koloru skóry, wzrostu, sylwetki, pozy, włosów, oczu oraz ubioru.
2. Dla kluczowych kategorii dostępna jest lista najczęstszych opcji oraz możliwość wpisania wartości własnej.
3. Wartości wybrane z listy i wpisane ręcznie są mapowane do angielskiej reprezentacji w wyniku JSON.
4. MVP nie blokuje wieku na podstawie minimalnego lub maksymalnego progu biznesowego.

### US-006. Model ubioru z górą i dołem

- ID: US-006
- Tytuł: Definiowanie ubioru każdej postaci
- Opis: Jako użytkownik chcę ustawić górną i dolną część stroju niezależnie dla każdej postaci, aby prompt był bardziej precyzyjny i zgodny z planowanym kadrem.
- Kryteria akceptacji:

1. Każda postać posiada oddzielne pole `upper_clothing` i `lower_clothing`.
2. Górna część stroju obsługuje wariant `bare chest` lub `no upper clothing`.
3. Wybrany ubiór pozostaje identyczny w Promptcie A i Promptcie B.

### US-007. Dodawanie opcjonalnego rekwizytu

- ID: US-007
- Tytuł: Przypisanie rekwizytu do postaci
- Opis: Jako użytkownik chcę opcjonalnie dodać rekwizyt do postaci, aby wzbogacić scenę bez mieszania tego z logiką napisu.
- Kryteria akceptacji:

1. Każda postać może mieć brak rekwizytu albo jeden opcjonalny `prop`.
2. Rekwizyt jest niezależny od nośnika napisu i nie staje się nim automatycznie.
3. Brak rekwizytu nie blokuje generowania promptów.

### US-008. Konfiguracja parametrów sceny

- ID: US-008
- Tytuł: Ustawienie parametrów sceny i dodatkowych instrukcji
- Opis: Jako użytkownik chcę skonfigurować lokację, kadr, oświetlenie, proporcje i dodatkowe instrukcje, aby generator odzwierciedlał zamierzoną scenę.
- Kryteria akceptacji:

1. Formularz umożliwia ustawienie co najmniej lokacji, kadru, oświetlenia, proporcji obrazu i dodatkowych instrukcji własnych.
2. Pole emocji nie występuje jako osobny element formularza, a jego znaczenie jest zawarte w polu `pose`.
3. Dla kluczowych parametrów sceny użytkownik może wybrać wartość z listy lub wpisać własną.

### US-009. Wprowadzenie personalizowanego napisu

- ID: US-009
- Tytuł: Dodanie jednego wspólnego napisu do sceny
- Opis: Jako użytkownik chcę wpisać własny tekst i wskazać nośnik napisu, aby wygenerować spersonalizowany obraz.
- Kryteria akceptacji:

1. Użytkownik może wpisać jeden wspólny tekst dla całego zestawu promptów.
2. Użytkownik może wybrać nośnik napisu spośród co najmniej: górna część stroju, ściana, balony, dekoracja, tort oraz wartość własna.
3. MVP nie narzuca limitu długości ani formatu wpisanego tekstu na poziomie produktowym.

### US-010. Napis na ubraniu obu postaci

- ID: US-010
- Tytuł: Automatyczne przypisanie napisu do górnej części stroju obu postaci
- Opis: Jako użytkownik chcę, aby przy wyborze napisu na ubraniu system automatycznie umieszczał identyczny napis na górnej części stroju obu postaci, abym nie musiał konfigurować tego dwa razy.
- Kryteria akceptacji:

1. Jeżeli nośnikiem napisu jest górna część stroju, system przypisuje identyczny tekst do górnej części stroju `subject_1` i `subject_2`.
2. Użytkownik nie musi osobno definiować napisu dla każdej postaci.
3. Pozycja napisu na ubraniu pozostaje taka sama w Promptcie A i Promptcie B.

### US-011. Blokada napisu na ubraniu przy braku górnej części stroju

- ID: US-011
- Tytuł: Obsługa scenariusza `bare chest`
- Opis: Jako użytkownik chcę, aby system nie pozwalał umieścić napisu na ubraniu, jeśli któraś postać nie ma górnej części stroju, aby uniknąć nielogicznego wyniku.
- Kryteria akceptacji:

1. Jeżeli `subject_1` albo `subject_2` ma ustawione `bare chest` lub `no upper clothing`, opcja `upper clothing` nie może być użyta jako nośnik napisu.
2. System wymaga wtedy wyboru innego nośnika, na przykład ściany, balonów, dekoracji lub tortu.
3. Po zmianie nośnika na dozwolony użytkownik może wygenerować prompty bez dalszej blokady związanej z tym warunkiem.

### US-012. Generowanie pary promptów A/B

- ID: US-012
- Tytuł: Wygenerowanie dwóch powiązanych promptów jednym kliknięciem
- Opis: Jako użytkownik chcę wygenerować jednocześnie Prompt A i Prompt B, aby szybko uzyskać dwa kolejne kadry tej samej sceny.
- Kryteria akceptacji:

1. Jedna akcja generowania tworzy dwa wyniki: Prompt A i Prompt B.
2. Prompt B zachowuje te same postacie, wygląd, ubiór oraz pozycję napisu co Prompt A.
3. Prompt B zmienia wyłącznie kadr, ułożenie postaci, ich względną pozycję oraz posturę lub ustawienie ciała.
4. Użytkownik może wybrać jeden z trzech poziomów zmiany: niski, średni albo wysoki.

### US-013. Powtarzalny i poprawny JSON wyjściowy

- ID: US-013
- Tytuł: Otrzymanie poprawnego JSON po angielsku
- Opis: Jako użytkownik chcę otrzymywać gotowy, spójny JSON po angielsku, aby móc wkleić go bez ręcznych poprawek do zewnętrznego narzędzia.
- Kryteria akceptacji:

1. Wynik JSON jest generowany po angielsku niezależnie od języka interfejsu.
2. Puste pola opcjonalne są pomijane zamiast zapisywane jako `null`.
3. Stałe elementy generatora, takie jak fotorealizm, niewidoczna kamera, selfie i `negative_prompt`, są dodawane automatycznie.
4. Dla tych samych danych wejściowych i tego samego poziomu zmiany generator zwraca powtarzalny wynik strukturalny.

### US-014. Kopiowanie wyników jednym kliknięciem

- ID: US-014
- Tytuł: Skopiowanie Promptu A lub Promptu B
- Opis: Jako użytkownik chcę skopiować każdy wynik jednym kliknięciem, aby natychmiast użyć go w zewnętrznym generatorze obrazu.
- Kryteria akceptacji:

1. Prompt A i Prompt B są wyświetlane jako dwa oddzielne bloki wyniku.
2. Każdy z promptów ma osobny przycisk kopiowania.
3. Po kliknięciu kopiowania zawartość schowka odpowiada dokładnie wybranemu blokowi JSON.

### US-015. Zapis do lokalnej historii

- ID: US-015
- Tytuł: Automatyczne zachowanie wygenerowanego zestawu w historii
- Opis: Jako użytkownik chcę, aby po wygenerowaniu zestaw promptów zapisał się lokalnie, abym mógł do niego wrócić później.
- Kryteria akceptacji:

1. Po wygenerowaniu Promptu A i Promptu B system zapisuje lokalnie dane formularza oraz oba wyniki JSON.
2. Historia pozostaje dostępna po odświeżeniu strony w tej samej przeglądarce.
3. Jeden wpis historii zawiera znacznik czasu zapisania.

### US-016. Ponowne użycie wpisu z historii

- ID: US-016
- Tytuł: Otworzenie starego zestawu jako bazy do edycji
- Opis: Jako użytkownik chcę otworzyć wcześniejszy zestaw promptów jako punkt wyjścia, aby szybciej przygotować nową wariację sceny.
- Kryteria akceptacji:

1. Użytkownik może przejrzeć listę zapisanych wpisów historii.
2. Użytkownik może otworzyć wybrany wpis jako bazę do dalszej edycji formularza.
3. Użytkownik może ponownie skopiować Prompt A i Prompt B bezpośrednio z poziomu historii.

### US-017. Utrzymanie limitu 50 wpisów historii

- ID: US-017
- Tytuł: Automatyczne zarządzanie limitem historii
- Opis: Jako użytkownik chcę, aby historia przechowywała tylko ostatnie 50 zestawów, dzięki czemu aplikacja pozostaje lekka i przewidywalna.
- Kryteria akceptacji:

1. Historia przechowuje maksymalnie 50 ostatnich wpisów.
2. Po zapisaniu 51. wpisu najstarszy wpis zostaje usunięty automatycznie.
3. Nowo zapisany wpis pozostaje dostępny bez ręcznego odświeżania listy.

### US-018. Usuwanie pojedynczego wpisu z historii

- ID: US-018
- Tytuł: Ręczne usunięcie niepotrzebnego wpisu
- Opis: Jako użytkownik chcę usunąć pojedynczy wpis z historii, aby zachować porządek w lokalnej bibliotece promptów.
- Kryteria akceptacji:

1. Użytkownik może usunąć dowolny pojedynczy wpis z historii.
2. Usunięty wpis znika z listy natychmiast po potwierdzeniu akcji.
3. Usunięcie jednego wpisu nie modyfikuje pozostałych wpisów poza aktualizacją kolejności listy.

### US-019. Użycie na desktopie i mobile

- ID: US-019
- Tytuł: Korzystanie z aplikacji na różnych rozmiarach ekranu
- Opis: Jako użytkownik chcę wygodnie korzystać z formularza, wyników i historii zarówno na desktopie, jak i na telefonie, aby narzędzie wspierało codzienną pracę niezależnie od urządzenia.
- Kryteria akceptacji:

1. Formularz, wyniki i historia są czytelne i używalne na desktopie oraz na typowym ekranie telefonu.
2. Kluczowe akcje, takie jak generowanie, kopiowanie i otwieranie historii, są dostępne bez blokującego przeładowania interfejsu.
3. W typowych warunkach lokalnych wygenerowanie obu promptów trwa poniżej 1 sekundy.

## 6. Metryki sukcesu

### 6.1. Metryki wartości dla użytkownika

1. Średni czas od otwarcia aplikacji do skopiowania kompletu dwóch promptów nie przekracza 5 minut.
2. W większości sesji użytkownik nie musi ręcznie poprawiać struktury JSON przed użyciem promptów.
3. W co najmniej 7 na 10 próbach para Prompt A i Prompt B prowadzi do dwóch wizualnie spójnych kadrów ocenionych jako użyteczne do dwóch kolejnych części wideo.

### 6.2. Metryki aktywności i retencji

1. Narzędzie jest używane codziennie przez minimum 7 kolejnych dni testowych.
2. Użytkownicy wracają do historii i ponownie wykorzystują wcześniejsze konfiguracje zamiast każdorazowo zaczynać od zera.

### 6.3. Metryki wydajności i jakości działania

1. Wygenerowanie obu promptów trwa poniżej 1 sekundy od kliknięcia przycisku generowania.
2. Kopiowanie każdego promptu działa jednym kliknięciem.
3. Aplikacja działa poprawnie na desktopie i mobile web.

### 6.4. Sposób pomiaru sukcesu w MVP

Ponieważ analityka produktu nie wchodzi do zakresu MVP, pomiar sukcesu powinien odbywać się poza aplikacją. Rekomendowanym sposobem walidacji jest prosty dziennik sesji lub arkusz testowy prowadzony przez dwóch użytkowników testowych.

Minimalny zestaw danych do pomiaru obejmuje:

1. czas od otwarcia aplikacji do skopiowania JSON,
2. informację, czy JSON wymagał ręcznej poprawki,
3. ocenę spójności wizualnej pary A/B,
4. informację, czy wykorzystano wpis z historii,
5. subiektywną ocenę użyteczności narzędzia.

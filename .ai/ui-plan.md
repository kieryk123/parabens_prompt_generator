# Architektura UI dla Parabens Prompt Generator

## 1. Przegląd struktury UI

Parabens Prompt Generator powinien działać jako pojedyncza aplikacja SPA z jednym głównym środowiskiem roboczym i trzema obszarami produktu: formularz, wyniki oraz historia. Na desktopie formularz i wyniki współdzielą główny obszar roboczy, a historia działa jako zwijany panel boczny. Na mobile ten sam model funkcjonalny jest rozdzielony na sekwencyjny przepływ: formularz, wyniki, historia, przy czym historia jest pełnoekranową zakładką.

Architektura UI powinna wspierać dwa równoległe poziomy stanu:

- stan roboczy formularza, w którym użytkownik buduje nowy zestaw lub kopię roboczą wpisu historycznego,
- stan ostatnio wygenerowanego wyniku, który może być aktualny albo oznaczony jako nieaktualny względem bieżących danych formularza.

Najważniejsze założenia interfejsu wynikające z PRD i notatek z planowania:

- dokładnie dwie postacie, bez możliwości dodania trzeciej ani usunięcia jednej z dwóch,
- jeden centralny wybór `is_selfie_holder`, umieszczony ponad sekcjami postaci,
- ustalona kolejność sekcji formularza: ustawienia sceny, postać 1, postać 2, napis, poziom zmiany, generowanie,
- wyniki Prompt A i Prompt B pozostają na tym samym ekranie co formularz,
- po generacji interfejs przewija użytkownika do wyników,
- historia przechowuje maksymalnie 50 niezmiennych snapshotów,
- otwieranie historii i akcja „Nowy zestaw” są chronione przed utratą niezapisanych zmian,
- język UI jest globalny, przełączany natychmiast i zapisywany lokalnie,
- wynikowy JSON pozostaje zawsze w języku angielskim,
- dane pozostają lokalne; brak logowania, kont, synchronizacji i backendu.

### Kluczowe wymagania z PRD przekładające się na UI

| Obszar                   | Wymaganie produktowe                                                    | Konsekwencja dla UI                                                                           |
| ------------------------ | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Dostęp i model działania | Aplikacja responsywna, bez logowania, z danymi lokalnymi                | Jeden shell SPA, bez ekranów konta, z jasną informacją o lokalnym charakterze danych          |
| Formularz                | Dokładnie dwie postacie, słowniki hybrydowe, centralny selfie holder    | Formularz sekcyjny z powtarzalnym układem dla obu postaci i wspólnymi kontrolerami domenowymi |
| Scena i napis            | Jeden wspólny napis i wspólny nośnik napisu                             | Jedna sekcja napisu dla całego zestawu, bez pól per postać                                    |
| Walidacja                | Twarde reguły domenowe plus walidacja kompletności przy generowaniu     | Natychmiastowe komunikaty przy konfliktach oraz jawny stan gotowości formularza               |
| Generowanie              | Jedna akcja generuje Prompt A i Prompt B                                | Jeden blok akcji generowania i dwa równoległe bloki wyników                                   |
| Wyniki                   | Kopiowanie jednym kliknięciem, zachowanie wyników po zmianie formularza | Lokalne przyciski kopiowania, globalne szybkie akcje, badge „nieaktualne”                     |
| Historia                 | 50 ostatnich wpisów, ponowne użycie, usuwanie                           | Lista skróconych rekordów z akcjami otwórz, kopiuj, usuń                                      |
| Język                    | UI po polsku i portugalsku, JSON po angielsku                           | Globalny switch języka niezależny od generatora i danych wynikowych                           |

### Zgodność z planem API

W obecnym MVP nie istnieje realne API sieciowe ani backendowe endpointy. Z punktu widzenia architektury UI należy jednak utrzymać stabilne kontrakty „API-like” pomiędzy warstwą interfejsu a logiką domenową. UI powinien być zaprojektowany tak, jakby konsumował następujące zasoby lokalne:

| Kontrakt logiczny              | Cel                                                 | Odpowiednik operacji UI                            |
| ------------------------------ | --------------------------------------------------- | -------------------------------------------------- |
| `POST /prompt-pairs`           | Generowanie Prompt A i Prompt B z aktualnego draftu | Kliknięcie „Generuj”                               |
| `POST /draft/validate`         | Walidacja kompletności i zależności domenowych      | Zmiany formularza i stan gotowości                 |
| `GET /history`                 | Pobranie listy snapshotów historii                  | Render panelu historii                             |
| `GET /history/:id`             | Pobranie szczegółów wpisu                           | Otworzenie podglądu szczegółu lub akcji kopiowania |
| `POST /history`                | Zapis nowego snapshotu po generacji                 | Automatyczny zapis po sukcesie generatora          |
| `DELETE /history/:id`          | Usunięcie wpisu historii                            | Akcja „Usuń” na rekordzie                          |
| `GET /preferences/ui-language` | Odczyt preferencji języka                           | Start aplikacji                                    |
| `PUT /preferences/ui-language` | Zapis preferencji języka                            | Przełączenie języka                                |
| `POST /clipboard-copy`         | Kopiowanie Prompt A lub B do schowka                | Przyciski kopiowania i quick actions               |

To mapowanie nie oznacza żądań HTTP w MVP. Oznacza jedynie, że widoki, stany ładowania, błędy i interakcje mają być gotowe na stabilny kontrakt wejścia i wyjścia.

### Główne punkty bólu użytkownika i odpowiedź UI

| Problem użytkownika                             | Odpowiedź w architekturze UI                                                             |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Ręczne pilnowanie struktury JSON                | Formularz sekcyjny, generator dwóch gotowych wyników, brak potrzeby ręcznej edycji JSON  |
| Trudność w utrzymaniu spójności między A i B    | Jeden model wejściowy i osobna kontrola poziomu zmiany, bez ręcznego duplikowania danych |
| Powolne wracanie do wcześniejszych scen         | Historia z krótkimi opisami, kopiowaniem i otwieraniem jako nowa kopia robocza           |
| Ryzyko utraty pracy podczas otwierania historii | Globalny mechanizm dirty-state i dialog potwierdzenia                                    |
| Niepewność co do ukrytych reguł generatora      | Zwijany panel „Stałe zasady generatora” w obszarze roboczym                              |
| Ryzyko błędów lokalnych operacji                | Jawne komunikaty dla `localStorage` i schowka oraz degradacja bez utraty formularza      |

## 2. Lista widoków

### Widok 1. Shell aplikacji / przestrzeń robocza

- Nazwa widoku: Przestrzeń robocza generatora
- Ścieżka widoku: `/`
- Główny cel: Udostępnić jedno miejsce pracy dla całego procesu tworzenia, generowania i ponownego używania zestawów promptów.
- Kluczowe informacje do wyświetlenia: aktywny język UI, status gotowości formularza, stan lokalnych danych, status ostatniej generacji, dostęp do historii.
- Kluczowe komponenty widoku: globalny pasek narzędzi, przełącznik języka, przycisk „Nowy zestaw”, wskaźnik gotowości, layout desktop/mobile, obszar formularza, obszar wyników, panel historii, panel „Stałe zasady generatora”, globalny system komunikatów.
- UX, dostępność i względy bezpieczeństwa: shell nie może przeciążać użytkownika dodatkowymi ekranami; na desktopie preferowany układ wielopanelowy, na mobile układ krokowy. Focus po zamknięciu dialogów i paneli powinien wracać do elementu wywołującego. Interfejs musi od początku komunikować, że dane są wyłącznie lokalne i mogą zostać utracone po wyczyszczeniu danych przeglądarki.

### Widok 2. Formularz konfiguracji zestawu

- Nazwa widoku: Formularz sceny i postaci
- Ścieżka widoku: `/form` jako logiczny stan w shellu; na desktopie renderowany w `/`
- Główny cel: Zebrać wszystkie dane niezbędne do wygenerowania pary promptów A/B.
- Kluczowe informacje do wyświetlenia: kolejność sekcji, wymagane pola, stan dirty, bieżące błędy domenowe, status minimalnej gotowości do generowania, centralny wybór `is_selfie_holder`.
- Kluczowe komponenty widoku: sekcja ustawień sceny, przełącznik selfie holdera, karta Postać 1, karta Postać 2, hybrydowe pola „lista + własna wartość”, sekcja napisu i nośnika, sekcja poziomu zmiany, sekcja generowania, podsumowanie brakujących danych.
- UX, dostępność i względy bezpieczeństwa: układ sekcji powinien odpowiadać naturalnej kolejności pracy. Na desktopie obie sekcje postaci są rozwinięte domyślnie, na mobile domyślnie rozwinięta jest pierwsza sekcja. Błędy domenowe muszą być pokazywane przy polu źródłowym, a przycisk „Generuj” pozostaje nieaktywny do czasu spełnienia minimum. Nie wolno renderować wpisanego tekstu jako HTML; wszystkie własne wartości użytkownika są traktowane jako zwykły tekst.

### Widok 3. Wyniki generowania

- Nazwa widoku: Wyniki Prompt A i Prompt B
- Ścieżka widoku: `/results` jako logiczny stan w shellu; na desktopie renderowany w `/`
- Główny cel: Pokazać gotową parę JSON-ów i umożliwić ich natychmiastowe użycie.
- Kluczowe informacje do wyświetlenia: Prompt A, Prompt B, znacznik czasu ostatniej generacji, status aktualności wyniku względem formularza, wynik kopiowania, szybkie akcje.
- Kluczowe komponenty widoku: dwa bloki JSON, lokalne przyciski „Kopiuj A” i „Kopiuj B”, globalne quick actions po generacji, badge „aktualne/nieaktualne”, puste stany przed pierwszą generacją, komunikaty błędów kopiowania.
- UX, dostępność i względy bezpieczeństwa: po generacji użytkownik jest przewijany do wyników. Gdy formularz zostanie zmieniony, wyniki pozostają widoczne, ale wyraźnie oznaczone jako nieaktualne, zamiast znikać. Komunikaty sukcesu i błędu kopiowania powinny być krótkie, widoczne i niewymagające dodatkowego czytania. Bloki JSON muszą wspierać przewijanie poziome bez łamania układu mobile.

### Widok 4. Historia zestawów

- Nazwa widoku: Historia lokalna
- Ścieżka widoku: `/history`; na desktopie jako panel boczny, na mobile jako pełnoekranowa zakładka
- Główny cel: Umożliwić szybki powrót do wcześniejszych snapshotów bez utraty bieżącej pracy.
- Kluczowe informacje do wyświetlenia: lista do 50 wpisów, krótki opis wpisu, timestamp, poziom zmiany, akcje otwarcia, kopiowania i usuwania, informacja o lokalnym charakterze historii.
- Kluczowe komponenty widoku: lista rekordów historii, skrócone labelki wpisów, akcja „Otwórz jako nową edycję”, akcje „Kopiuj A/B”, akcja „Usuń”, pusty stan historii, komunikat błędu storage.
- UX, dostępność i względy bezpieczeństwa: lista nie powinna renderować pełnych JSON-ów inline. Wpis historyczny jest niezmiennym snapshotem; otwarcie wpisu zawsze tworzy kopię roboczą w formularzu. Akcje destrukcyjne wymagają czytelnego potwierdzenia lub bezpiecznego wzorca cofania. Historia powinna jawnie wskazywać, że nie synchronizuje się między urządzeniami.

### Widok 5. Szczegół wpisu historii

- Nazwa widoku: Szczegół snapshotu
- Ścieżka widoku: `/history/:entryId`
- Główny cel: Umożliwić odczyt szczegółów jednego snapshotu i reużycie jego wyników bez wymuszania natychmiastowej podmiany formularza.
- Kluczowe informacje do wyświetlenia: pełne metadane wpisu, Prompt A, Prompt B, źródłowy opis wpisu, data utworzenia, akcja otwarcia do edycji.
- Kluczowe komponenty widoku: nagłówek wpisu, podgląd obu JSON-ów, akcje „Kopiuj A”, „Kopiuj B”, „Użyj jako bazę”, kontrola zamknięcia szczegółu.
- UX, dostępność i względy bezpieczeństwa: szczegół może być drawerem lub warstwą pełnoekranową zależnie od breakpointu. Otworzenie szczegółu nie może samo w sobie nadpisywać formularza. Przy akcji „Użyj jako bazę” obowiązuje ochrona przed utratą niezapisanych zmian.

### Widok 6. Dialog ochrony niezapisanych zmian

- Nazwa widoku: Potwierdzenie utraty zmian
- Ścieżka widoku: modal globalny, wywoływany z `/`, `/history` i `/history/:entryId`
- Główny cel: Ochronić użytkownika przed nieintencjonalną utratą bieżącej kopii roboczej.
- Kluczowe informacje do wyświetlenia: komunikat o niezapisanych zmianach, źródło akcji, skutki kontynuacji, opcje powrotu i kontynuacji.
- Kluczowe komponenty widoku: tytuł ostrzegawczy, opis konsekwencji, przycisk anulowania, przycisk kontynuacji, opcjonalnie podgląd akcji docelowej.
- UX, dostępność i względy bezpieczeństwa: dialog musi przejmować focus i zamykać się z pełnym przywróceniem focusu do elementu źródłowego. Tekst powinien jednoznacznie mówić, czy użytkownik otwiera historię, czy zaczyna nowy zestaw. To podstawowy mechanizm bezpieczeństwa danych w braku autosave chmurowego.

### Widok 7. Panel stałych zasad generatora

- Nazwa widoku: Stałe zasady generatora
- Ścieżka widoku: rozwijany panel informacyjny w `/`
- Główny cel: Budować zaufanie i zmniejszać niepewność co do automatycznie wstrzykiwanych reguł.
- Kluczowe informacje do wyświetlenia: fotorealizm, selfie mode, invisible camera, `negative_prompt`, zasada pomijania pustych pól, język wyjściowy JSON.
- Kluczowe komponenty widoku: akordeon/panel disclosure, lista stałych zasad, wyjaśnienie nieedytowalności, informacja o wpływie na wyniki.
- UX, dostępność i względy bezpieczeństwa: panel domyślnie powinien być zwinięty, ale łatwo dostępny w pobliżu formularza i wyników. Treść ma wyjaśniać zachowanie generatora bez ujawniania fikcyjnych możliwości ani sugerowania, że użytkownik kontroluje elementy, których w MVP nie kontroluje.

## 3. Mapa podróży użytkownika

### Główny przypadek użycia: utworzenie nowego zestawu promptów

1. Użytkownik otwiera aplikację i trafia do przestrzeni roboczej.
2. Shell odczytuje zapisany lokalnie język interfejsu i renderuje formularz w odpowiednim języku.
3. Użytkownik konfiguruje scenę, wybiera selfie holdera oraz uzupełnia obie postacie.
4. UI na bieżąco waliduje zależności domenowe, zwłaszcza kolizje między `upper_clothing` a `text_carrier`.
5. Użytkownik wpisuje wspólny `personalized_text`, wybiera nośnik napisu i poziom zmiany A/B.
6. Interfejs pokazuje stan gotowości formularza; jeśli minimum danych nie jest spełnione, przycisk „Generuj” pozostaje nieaktywny i wskazuje brakujące elementy.
7. Po kliknięciu „Generuj” UI wywołuje kontrakt generowania, zapisuje nowy snapshot w historii i przewija ekran do wyników.
8. Użytkownik kopiuje Prompt A lub Prompt B lokalnym przyciskiem albo przez quick action.
9. Jeśli użytkownik wraca do formularza i coś zmienia, stare wyniki pozostają widoczne, ale zostają oznaczone jako nieaktualne.

### Przypadek użycia: otwarcie wpisu z historii jako bazy

1. Użytkownik otwiera panel historii z poziomu shellu.
2. UI pokazuje listę skróconych rekordów z opisem, timestampem i akcjami.
3. Użytkownik wybiera „Otwórz jako nową edycję” albo wchodzi do szczegółu snapshotu.
4. Jeśli bieżący formularz jest dirty, system pokazuje dialog ochrony niezapisanych zmian.
5. Po potwierdzeniu UI ładuje dane snapshotu do formularza jako nową kopię roboczą, bez nadpisywania wpisu historycznego.
6. Użytkownik wprowadza zmiany, generuje nową parę promptów, a system zapisuje nowy wpis historii.

### Przypadek użycia: szybkie ponowne kopiowanie z historii

1. Użytkownik otwiera panel historii.
2. Wybiera akcję „Kopiuj A” lub „Kopiuj B” bez przechodzenia do formularza.
3. UI korzysta z kontraktu kopiowania, pokazuje wynik operacji i pozostawia aktualną kopię roboczą bez zmian.

### Mobilny przepływ sekwencyjny

1. Użytkownik startuje na zakładce formularza.
2. Po generacji interfejs przechodzi lub przewija do zakładki wyników.
3. Historia jest dostępna jako osobna pełnoekranowa zakładka, aby nie konkurowała o miejsce z formularzem i wynikami.
4. Dialog niezapisanych zmian działa ponad zakładkami i blokuje utratę danych przy przejściu do historii lub rozpoczęciu nowego zestawu.

### Główne stany błędów i ścieżki alternatywne

| Zdarzenie                                                             | Oczekiwane zachowanie UI                                                                                         |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Niedozwolony `text_carrier` przy `bare chest` lub `no upper clothing` | Natychmiastowy komunikat przy polu, automatyczne wyczyszczenie niedozwolonej opcji, utrzymanie reszty formularza |
| Próba generowania bez minimalnych danych                              | Zablokowany przycisk „Generuj” i widoczne wskazanie brakujących sekcji                                           |
| Błąd zapisu do `localStorage`                                         | Wyniki pozostają widoczne, ale UI komunikuje brak zapisu historii i sugeruje ręczne skopiowanie promptów         |
| Błąd kopiowania do schowka                                            | UI pokazuje komunikat o niepowodzeniu i utrzymuje wynik na ekranie do ręcznego skopiowania                       |
| Pusta historia                                                        | Widok historii pokazuje stan pusty z wyjaśnieniem, jak wpisy pojawią się po pierwszej generacji                  |
| Otwieranie historii przy dirty formularzu                             | Modal ochrony zmian blokuje natychmiastową podmianę formularza                                                   |

## 4. Układ i struktura nawigacji

Nawigacja powinna być zadaniowa, a nie klasycznie stronowa. Użytkownik ma poruszać się między etapami pracy, nie między niezależnymi ekranami produktu.

### Model nawigacji desktop

- górny pasek: język, „Nowy zestaw”, status lokalnych danych,
- lewa lub centralna kolumna: formularz,
- prawa lub dolna kolumna: wyniki,
- prawa krawędź lub drawer: zwijany panel historii,
- modale globalne: potwierdzenie utraty zmian, potwierdzenie usunięcia, komunikaty krytyczne storage.

### Model nawigacji mobile

- górny pasek: język, „Nowy zestaw”, status gotowości,
- główna nawigacja dolna lub segmentowana: Formularz, Wyniki, Historia,
- formularz prowadzi użytkownika sekwencyjnie przez sekcje,
- po generacji aktywowana jest zakładka Wyniki,
- historia działa jako osobna zakładka pełnoekranowa,
- modale pozostają globalne i przykrywają dowolną zakładkę.

### Reguły nawigacyjne

- wyniki nie są osobną „podstroną obowiązkową”; na desktopie są stale współobecne z formularzem,
- historia nie może przejmować pełnego focusu na desktopie, dopóki użytkownik sam jej nie rozwinie,
- akcja „Nowy zestaw” zawsze przechodzi przez sprawdzenie dirty-state,
- przełączanie języka nie resetuje formularza ani wyników,
- otwarcie szczegółu historii nie zmienia aktywnego draftu dopóki użytkownik nie wybierze akcji „Użyj jako bazę”.

## 5. Kluczowe komponenty

### Komponenty współdzielone

| Komponent                  | Rola w architekturze                                                              |
| -------------------------- | --------------------------------------------------------------------------------- |
| App Shell                  | Odpowiada za layout, globalne akcje, breakpointy i wspólne komunikaty             |
| Language Switcher          | Zarządza globalnym językiem UI niezależnie od języka wynikowego JSON              |
| Readiness Indicator        | Pokazuje, czy formularz spełnia minimalne warunki generowania                     |
| Dirty State Guard          | Chroni bieżący draft przed utratą przy nawigacji i akcjach globalnych             |
| Hybrid Select Input        | Obsługuje wszystkie słowniki typu „lista + własna wartość”                        |
| Subject Section            | Wspólny kontener dla danych `subject_1` i `subject_2`                             |
| Selfie Holder Selector     | Centralny kontroler `is_selfie_holder` ponad sekcjami postaci                     |
| Text Carrier Controller    | Utrzymuje spójność między `personalized_text`, `text_carrier` i regułami ubioru   |
| Change Level Selector      | Wyjaśnia poziomy `low`, `medium`, `high` i steruje zakresem różnic A/B            |
| Prompt Result Card         | Renderuje pojedynczy wynik JSON wraz z kopiowaniem i statusem aktualności         |
| History List Item          | Pokazuje skrót wpisu, metadane i szybkie akcje bez pełnego JSON                   |
| Generator Rules Panel      | Wyjaśnia ukryte stałe i ogranicza niepewność użytkownika                          |
| Local Data Notice          | Komunikuje brak synchronizacji, lokalny charakter danych i ryzyko utraty historii |
| Toast/Inline Status System | Obsługuje sukcesy i błędy schowka, storage oraz walidacji                         |

### Mapowanie historyjek użytkownika do architektury UI

| Historyjka                                                       | Pokrycie w UI                                                                   |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| US-001 Dostęp bez logowania                                      | App Shell bez ekranów autoryzacji oraz Local Data Notice                        |
| US-002 Wybór języka interfejsu                                   | Language Switcher i globalne tłumaczenia shellu, formularza, wyników i historii |
| US-003 Start od pustego formularza                               | Akcja „Nowy zestaw”, pusty draft startowy, brak presetów                        |
| US-004 Dokładnie dwie postacie                                   | Dwie stałe sekcje Subject Section i centralny Selfie Holder Selector            |
| US-005 Wprowadzanie cech postaci                                 | Hybrid Select Input, pola opisowe, bieżąca walidacja                            |
| US-006 Model ubioru z górą i dołem                               | Pola `upper_clothing` i `lower_clothing` w obu sekcjach postaci                 |
| US-007 Dodawanie rekwizytu                                       | Opcjonalne pole `prop` w każdej sekcji postaci                                  |
| US-008 Konfiguracja parametrów sceny                             | Sekcja ustawień sceny w formularzu                                              |
| US-009 Wprowadzenie personalizowanego napisu                     | Sekcja napisu i Text Carrier Controller                                         |
| US-010 Napis na ubraniu obu postaci                              | Reguła w Text Carrier Controller i komunikacja w sekcji napisu                  |
| US-011 Blokada napisu na ubraniu przy braku górnej części stroju | Natychmiastowa walidacja domenowa i czyszczenie niedozwolonej opcji             |
| US-012 Generowanie pary promptów A/B                             | Sekcja generowania, Change Level Selector, dwa Prompt Result Card               |
| US-013 Poprawny JSON po angielsku                                | Wyniki generowania i panel zasad generatora                                     |
| US-014 Kopiowanie wyników jednym kliknięciem                     | Lokalne przyciski kopiowania i quick actions                                    |
| US-015 Zapis do lokalnej historii                                | Automatyczny zapis po generacji i widok historii                                |
| US-016 Ponowne użycie wpisu z historii                           | Historia, szczegół wpisu i Dirty State Guard                                    |
| US-017 Limit 50 wpisów historii                                  | Widok historii oparty o listę limitowaną do 50 snapshotów                       |
| US-018 Usuwanie pojedynczego wpisu                               | Akcja „Usuń” w History List Item i potwierdzenie akcji                          |
| US-019 Użycie na desktopie i mobile                              | Adaptacyjny App Shell, układ wielopanelowy desktop i sekwencyjny mobile         |

### Mapowanie wymagań funkcjonalnych na elementy UI

| Zakres wymagań   | Elementy UI                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------- |
| FR-001 do FR-006 | App Shell, Language Switcher, Local Data Notice, pusty draft startowy                    |
| FR-007 do FR-013 | Subject Section, Selfie Holder Selector, Hybrid Select Input                             |
| FR-014 do FR-018 | Pola ubioru i `prop`, walidacja relacji `prop` vs `text_carrier`                         |
| FR-019 do FR-027 | Sekcja sceny, sekcja napisu, Text Carrier Controller, inline validation                  |
| FR-028 do FR-038 | Sekcja generowania, Change Level Selector, Generator Rules Panel, dwa Prompt Result Card |
| FR-039 do FR-042 | Widok wyników, copy actions, badge aktualności                                           |
| FR-043 do FR-048 | Widok historii, szczegół snapshotu, delete flow, open-as-draft flow                      |

### Wzorce UX rozwiązujące ryzyka i przypadki brzegowe

| Ryzyko lub przypadek brzegowy                                       | Wzorzec UI                                                                     |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Użytkownik nie rozumie, dlaczego „Generuj” jest zablokowane         | Readiness Indicator i podsumowanie brakujących elementów                       |
| Użytkownik traci pracę przy zmianie kontekstu                       | Dirty State Guard i dialog potwierdzenia                                       |
| Użytkownik nie ufa automatycznym stałym generatora                  | Generator Rules Panel                                                          |
| Użytkownik nie wie, czy stare wyniki nadal odpowiadają formularzowi | Badge nieaktualności na wynikach                                               |
| Użytkownik nie może skopiować do schowka                            | Komunikat błędu i utrzymanie wyniku w czytelnym bloku do ręcznego kopiowania   |
| `localStorage` jest niedostępne lub pełne                           | Globalny komunikat o braku zapisu historii przy zachowaniu generacji i wyników |
| Historia staje się nieczytelna                                      | Skrócony opis wpisu oparty o lokację, fragment napisu i poziom zmiany          |
| Mobile traci ergonomię przez zbyt wiele paneli                      | Sekwencyjna nawigacja zakładkowa zamiast równoległych paneli                   |

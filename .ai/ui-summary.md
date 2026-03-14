<conversation_summary>

<decisions>
1. Architektura UI MVP ma być oparta o pojedynczą aplikację typu single-page, z trzema głównymi obszarami produktu: formularz, wyniki i historia.
2. Na desktopie interfejs ma działać w układzie roboczym z głównym naciskiem na formularz i wyniki, a historia ma być dostępna jako zwijany panel boczny.
3. Na mobile przepływ ma być sekwencyjny: formularz → wyniki → historia, przy czym historia ma być osobną zakładką pełnoekranową.
4. Wyniki Prompt A i Prompt B mają pozostać na tym samym ekranie co formularz, a po generacji interfejs ma automatycznie przewijać do wyników.
5. Otwarcie wpisu z historii ma podmieniać formularz dopiero po ochronie przed utratą zmian; należy obsłużyć stan `dirty` i potwierdzenie przy niezapisanych zmianach.
6. Ten sam mechanizm ochrony niezapisanych zmian ma obowiązywać także przy akcji „Nowy zestaw”.
7. Wpis z historii ma być traktowany jako niezmienny snapshot; po otwarciu tworzy kopię roboczą w formularzu, a kolejne generowanie zapisuje nowy wpis zamiast nadpisywać stary.
8. Historia ma przechowywać maksymalnie 50 wpisów i prezentować na liście skrócone metadane oraz akcje, bez pełnego renderowania obu JSON-ów w widoku listy.
9. Wpisy historii mają być identyfikowane nie tylko timestampem, ale również automatycznie generowanym skróconym opisem, np. lokacja + fragment napisu + poziom zmiany.
10. Formularz ma mieć ustaloną kolejność sekcji: ustawienia sceny, postać 1, postać 2, napis, poziom zmiany, generowanie.
11. Na desktopie obie sekcje postaci mają być domyślnie rozwinięte; na mobile domyślnie rozwinięta ma być tylko pierwsza sekcja, z płynnym prowadzeniem do drugiej.
12. Wybór `is_selfie_holder` ma być realizowany centralnym kontrolerem ponad obiema sekcjami postaci, a nie jako niezależne pole w każdej sekcji.
13. Dla słowników domenowych ma zostać zastosowany jeden spójny komponent hybrydowy „lista + własna wartość”.
14. Walidacja ma mieć model mieszany: natychmiastowa dla zależności i blokad domenowych oraz końcowa przy generowaniu dla kompletności danych.
15. Reguły domenowe, np. blokada `upper clothing` jako `text_carrier` przy `bare chest` lub `no upper clothing`, mają działać jako twarda walidacja z natychmiastowym komunikatem i czyszczeniem niedozwolonej opcji.
16. Ostatnie wygenerowane wyniki mają pozostać widoczne po zmianie formularza, ale muszą być oznaczone jako nieaktualne względem bieżącego stanu danych.
17. Przyciski kopiowania mają występować zarówno lokalnie przy każdym bloku JSON, jak i jako szybkie akcje po wygenerowaniu.
18. Język interfejsu ma być przełączany globalnie i natychmiast, obejmując etykiety, komunikaty i stany pustych ekranów.
19. Wybrany język interfejsu ma być zapamiętywany lokalnie między sesjami, niezależnie od historii promptów.
20. Wynikowy JSON ma być zawsze po angielsku; wszystkie wolne pola semantyczne używane w generatorze mają być wprowadzane w kanonicznym angielskim.
21. `personalized_text` ma pozostać literalną treścią użytkownika, bez tłumaczenia i bez normalizacji językowej.
22. Ukryte stałe generatora, takie jak fotorealizm, selfie mode, invisible camera i `negative_prompt`, mają być pokazane w UI w formie nieedytowalnego, zwijanego panelu informacyjnego.
23. Poziomy zmiany `low`, `medium`, `high` mają być wyjaśnione użytkownikowi krótkim opisem lub tooltipem z deterministyczną matrycą zmian.
24. Interfejs ma jawnie komunikować lokalny charakter danych, brak synchronizacji między urządzeniami, ryzyko utraty historii po wyczyszczeniu danych przeglądarki oraz potencjalne błędy kopiowania do schowka.
25. Mimo braku rzeczywistego API w MVP, warstwa logiki ma zostać rozdzielona na cienkie usługi domenowe o stabilnym kontrakcie wejście/wyjście dla generatora, walidacji i storage.
26. Stan aplikacji ma być oparty o lokalny stan komponentów, React Hook Form i Zod, bez globalnego state managera typu Redux.
27. Dostępność nie została uznana za priorytet projektowy dla MVP poza podstawową używalnością; zespół nie chce inwestować dodatkowo w rozbudowane wymagania dostępnościowe.
28. Bezpieczeństwo i autoryzacja na poziomie logowania/API nie są częścią MVP, ponieważ aplikacja działa bez backendu, bez kont i bez synchronizacji.
29. Aplikacja ma mieć jawny stan gotowości formularza; przycisk „Generuj” ma być nieaktywny do czasu spełnienia minimalnych wymagań, z informacją o brakujących elementach.
</decisions>

<matched_recommendations>

1. Przyjąć architekturę single-page z trzema głównymi obszarami: formularz, wyniki, historia.
2. Utrzymać wyniki na tym samym ekranie co formularz i przewijać do nich po generacji.
3. Na mobile zastosować sekwencyjny przepływ formularz → wyniki → historia, z osobną zakładką dla historii.
4. Na desktopie utrzymać historię jako zwijany panel boczny, aby nie zabierała miejsca obszarowi roboczemu.
5. Wprowadzić stan `dirty` formularza i potwierdzenie przy otwieraniu historii oraz przy akcji „Nowy zestaw”.
6. Traktować wpis historii jako snapshot i pracować dalej na kopii roboczej, nie nadpisując rekordu historycznego.
7. Zastosować wspólny komponent hybrydowy dla wszystkich słowników typu „lista + własna wartość”.
8. Zastosować walidację mieszaną: natychmiastową dla zależności domenowych i końcową przy generowaniu.
9. Użyć twardej walidacji i automatycznego czyszczenia dla niedozwolonych kombinacji, szczególnie `text_carrier` i `upper_clothing`.
10. Zachować ostatnie wyniki na ekranie, ale oznaczać je jako nieaktualne po zmianach formularza.
11. Dodać skrócony, automatycznie generowany opis wpisu historii dla lepszej skanowalności listy.
12. Pokazywać w liście historii tylko metadane i akcje, a pełne JSON-y odsłaniać dopiero w szczegółach wpisu.
13. Wprowadzić centralny kontroler wyboru `is_selfie_holder`.
14. Zamrozić kolejność sekcji formularza zgodną z naturalnym przebiegiem pracy użytkownika.
15. Pokazać nieedytowalny panel „Stałe zasady generatora”, aby budować zaufanie do wyniku.
16. Dodać lokalne przyciski „Kopiuj A/B” oraz globalne szybkie akcje po wygenerowaniu.
17. Rozdzielić język interfejsu od warstwy kanonicznych wartości generatora; UI może być po `pl`/`pt`, ale JSON ma pozostać po angielsku.
18. Traktować `personalized_text` jako literalny input użytkownika, bez tłumaczenia.
19. Zapisywać wybrany język interfejsu w `localStorage` jako preferencję użytkownika.
20. Dodać opisy poziomów `low`/`medium`/`high`, aby użytkownik rozumiał zakres różnic między Promptem A i B.
21. Jawnie komunikować lokalny charakter danych i obsługiwać błędy `localStorage` oraz `navigator.clipboard`.
22. Zbudować cienką warstwę usług domenowych o kontrakcie „API-like” dla generatora, walidacji i storage.
23. Oprzeć stan aplikacji na React Hook Form, Zod, lokalnym stanie komponentów i adapterze storage, bez Redux.
24. Wprowadzić stan „generator gotowy / niegotowy” sterujący aktywnością przycisku „Generuj”.
    </matched_recommendations>

<ui_architecture_planning_summary>

### a. Główne wymagania dotyczące architektury UI

Architektura UI dla MVP ma być maksymalnie prosta, szybka i lokalna. Produkt nie posiada backendu, logowania ani integracji z zewnętrznymi usługami. Głównym celem interfejsu jest umożliwienie szybkiego skonfigurowania sceny z dokładnie dwiema postaciami, wygenerowania dwóch spójnych promptów JSON oraz ich natychmiastowego skopiowania.

Interfejs powinien:

- działać jako jedna aplikacja webowa typu SPA,
- obsługiwać dwa języki interfejsu: polski i portugalski,
- zawsze generować JSON po angielsku,
- korzystać z lokalnego przechowywania danych w `localStorage`,
- utrzymywać prostą i przewidywalną logikę domenową bez AI i bez API sieciowego,
- wyraźnie oddzielać warstwę UI od generatora domenowego i storage.

Przyjęto również, że aplikacja ma pokazywać użytkownikowi podstawowe stałe reguły generatora w formie informacyjnej, ale bez możliwości ich edycji.

### b. Kluczowe widoki, ekrany i przepływy użytkownika

#### Główne obszary UI

Architektura obejmuje trzy podstawowe obszary:

1. Formularz konfiguracji sceny i postaci.
2. Widok wyników z Promptem A i Promptem B.
3. Historia ostatnich 50 zestawów.

#### Widok roboczy

Na desktopie:

- formularz i wyniki są głównymi kolumnami roboczymi,
- historia funkcjonuje jako zwijany panel boczny.

Na mobile:

- użytkownik przechodzi sekwencyjnie przez formularz, wyniki i historię,
- historia jest pełnoekranową zakładką, a nie modalem.

#### Struktura formularza

Ustalona kolejność sekcji:

1. Ustawienia sceny,
2. Postać 1,
3. Postać 2,
4. Napis,
5. Poziom zmiany,
6. Generowanie.

Dodatkowo:

- `is_selfie_holder` wybierany centralnie ponad sekcjami postaci,
- wspólny wzorzec pól hybrydowych „lista + własna wartość”,
- walidacja zależności działa na bieżąco, a walidacja kompletności przy generowaniu,
- przycisk „Generuj” aktywny dopiero po spełnieniu minimalnych wymagań.

#### Przepływy użytkownika

Najważniejsze przepływy:

1. Start od pustego formularza.
2. Konfiguracja sceny i dwóch postaci.
3. Ustawienie wspólnego napisu i nośnika napisu.
4. Wybór poziomu zmiany A/B.
5. Generowanie pary promptów.
6. Skopiowanie Promptu A lub Promptu B.
7. Automatyczny zapis do historii.
8. Otworzenie wpisu z historii jako bazy do nowej edycji.
9. Ponowne kopiowanie promptów z historii.
10. Usunięcie wybranego wpisu z historii.

Istotne zachowania:

- po generacji następuje przewinięcie do wyników,
- po zmianie danych stare wyniki pozostają widoczne, ale są oznaczone jako nieaktualne,
- otwarcie historii lub „Nowy zestaw” przy niezapisanych zmianach wymaga potwierdzenia.

### c. Strategia integracji z API i zarządzania stanem

#### Integracja z API

W toku rozmowy ustalono, że MVP nie korzysta z realnego API ani endpointów sieciowych. Z perspektywy architektury UI oznacza to, że:

- nie ma warstwy autoryzacji,
- nie ma synchronizacji z serwerem,
- nie ma asynchronicznej komunikacji z backendem jako podstawy głównych przepływów.

Jednocześnie przyjęto, że warto już teraz zaprojektować cienkie kontrakty usługowe „API-like” dla:

1. generatora Prompt A/B,
2. walidacji i mapowania danych,
3. historii opartej o `localStorage`,
4. kopiowania do schowka.

To rozdzielenie ma przygotować architekturę na ewentualną przyszłą rozbudowę bez przebudowy UI.

#### Zarządzanie stanem

Strategia stanu:

- `React Hook Form` do obsługi formularza,
- `Zod` do walidacji i kontraktu danych,
- lokalny stan komponentów dla drobnych interakcji UI,
- wydzielony moduł logiki domenowej dla generatora promptów,
- adapter storage dla `localStorage`,
- brak Redux lub innego ciężkiego globalnego state managera.

Kluczowe stany UI:

- formularz pusty,
- formularz w edycji,
- formularz `dirty`,
- formularz gotowy / niegotowy do generacji,
- wyniki aktualne,
- wyniki nieaktualne względem formularza,
- historia załadowana,
- błąd zapisu do `localStorage`,
- sukces / błąd kopiowania do schowka.

### d. Kwestie dotyczące responsywności, dostępności i bezpieczeństwa

#### Responsywność

Responsywność jest wymagana i została potraktowana jako istotna część architektury:

- desktop: środowisko wielopanelowe,
- mobile: przepływ sekwencyjny,
- historia na mobile jako osobna zakładka,
- nacisk na szybkie akcje kopiowania i generowania,
- ergonomia formularza różna dla desktopu i mobile, np. rozwijanie sekcji postaci.

#### Dostępność

Dostępność nie została uznana przez użytkownika za obszar priorytetowy dla MVP, ponieważ z produktu mają korzystać osoby w pełni sprawne intelektualnie i fizycznie. W związku z tym:

- nie przyjęto rozbudowanych wymagań WCAG jako kryterium projektowego dla MVP,
- nacisk przesunięto na podstawową czytelność i sprawność operacyjną interfejsu.

#### Bezpieczeństwo

Bezpieczeństwo na poziomie uwierzytelniania i autoryzacji nie jest wymagane w MVP, ponieważ:

- brak logowania,
- brak kont użytkowników,
- brak backendu,
- brak synchronizacji między urządzeniami.

Istotne pozostają jednak kwestie bezpieczeństwa operacyjnego i transparentności:

- użytkownik powinien wiedzieć, że dane są wyłącznie lokalne,
- historia może zostać utracona po wyczyszczeniu danych przeglądarki,
- kopiowanie do schowka może się nie udać i wymagać fallbacku.

### e. Nierozwiązane lub wymagające dalszego doprecyzowania elementy architektury

Mimo dużej liczby uzgodnień, kilka obszarów nadal wymaga zamrożenia przed przejściem do docelowej architektury UI i implementacji:

1. Finalna specyfikacja `JSON v1`, w tym pełna lista kluczy oraz referencyjne przykłady outputu.
2. Ostateczna matryca pól `required`, `optional`, `hidden default` i `omit if empty`.
3. Kanoniczne słowniki opcji dla sceny, wyglądu postaci, ubioru, rekwizytów i nośników napisu.
4. Szczegółowa deterministyczna mapa różnic między Promptem A i Promptem B dla poziomów `low`, `medium`, `high`.
5. Finalna treść `negative_prompt`.
6. Dokładne reguły formatowania i mapowania swobodnych pól wpisywanych po angielsku.
7. Szczegóły prezentacji skróconych opisów wpisów historii, np. dokładny format labeli.
8. Finalny zakres komunikatów systemowych i błędów lokalnych dla `localStorage` i `navigator.clipboard`.
9. Jeśli w kolejnym etapie rzeczywiście ma powstać plan API, trzeba jawnie ustalić, czy chodzi o przyszły kontrakt usługowy, czy o realne endpointy backendowe, bo w obecnym MVP nie istnieje warstwa API sieciowego.
   </ui_architecture_planning_summary>

<unresolved_issues>

1. Brak sformalizowanej specyfikacji `JSON v1` i referencyjnych przykładów wyników.
2. Brak zamrożonej matrycy pól wymaganych, opcjonalnych, ukrytych i pomijanych, co wpływa na architekturę formularza i walidację.
3. Brak pełnych list opcji dla słowników domenowych, które są kluczowe dla komponentów hybrydowych.
4. Brak ostatecznej matrycy różnic między Promptem A i Promptem B dla poziomów `low`, `medium`, `high`.
5. Brak finalnej, kanonicznej wersji `negative_prompt`.
6. Brak doprecyzowania przyszłego „planu API” — obecnie MVP nie używa realnego API, więc jeśli kolejny etap ma uwzględniać integrację, potrzebny będzie osobny kontrakt.
7. Brak doprecyzowania dokładnych komunikatów błędów i fallbacków dla operacji lokalnych, zwłaszcza kopiowania oraz awarii `localStorage`.
8. Brak decyzji, czy panel „Stałe zasady generatora” ma być domyślnie zwinięty zawsze, czy np. rozwinięty przy pierwszym użyciu.
   </unresolved_issues>

</conversation_summary>

<conversation_summary>

<decisions>

1. MVP pozostaje generatorem promptów JSON dla Nano Banana, bez backendu, bez logowania, bez integracji z generatorami obrazów/wideo i bez synchronizacji danych między urządzeniami.
2. Interfejs aplikacji ma działać w języku polskim i portugalskim, ale wynikowy JSON ma być zawsze generowany po angielsku.
3. Należy ujednolicić model personalizowanego napisu w jednym spójnym podejściu, zamiast utrzymywać wiele niespójnych struktur typu `clothes.text`, `background_text`, `text`.
4. Najczęstsze nośniki napisu to:
   - górna część stroju,
   - ściana w tle,
   - balony,
   - dekoracja,
   - tort.
5. Jeśli napis znajduje się na ubraniu, to domyślnie ma być umieszczany na górnej części stroju obu postaci jednocześnie i ma być identyczny dla obu.
6. Jeśli postać nie ma górnej części stroju (`bare chest / shirtless`), napis nie może być umieszczony na ubraniu i musi trafić w inne miejsce sceny, np. na ścianę, balony albo tort.
7. Prompt B ma zachowywać identyczne:
   - postacie,
   - wygląd postaci,
   - ubiór,
   - pozycję napisu.
8. Prompt B może zmieniać głównie:
   - kadr,
   - ułożenie postaci,
   - względną pozycję jednej osoby względem drugiej,
   - posturę/ustawienie ciała.
9. Model emocji nie będzie osobnym polem; emocja ma być zaszyta w jednym wspólnym polu `pose`.
10. Dominujący typ sceny to selfie; około 90% obrazów ma być selfie, w których jedna z osób „trzyma kadr”.
11. Kamera ma być niewidoczna; ustawienia kamery mogą być w dużej mierze stałe/domniemane dla selfie.
12. W zestawie zawsze mają występować dokładnie 2 postacie.
13. Dozwolone są dowolne pary płci: kobieta-kobieta, mężczyzna-mężczyzna, kobieta-mężczyzna.
14. Jedna z dwóch postaci zawsze ma być traktowana jako osoba trzymająca kadr.
15. Identyfikatory postaci mogą zostać ustandaryzowane do `subject_1` i `subject_2`, z osobnymi polami `gender` i `is_selfie_holder`.
16. Model ubioru ma być rozdzielony na `upper` i `lower`, zamiast dowolnej liczby elementów w tablicy ubrań.
17. Należy obsłużyć przypadek „goła klatka piersiowa” jako wariant górnej części stroju.
18. Puste/opcjonalne pola mają być pomijane w JSON, a nie zapisywane jako `null`.
19. Należy rozdzielić pojęcia:

- `prop` / rekwizyt,
- `text_carrier` / nośnik napisu.

20. Formularz ma startować bez presetów; użytkownik nie chce presetów scen w MVP.
21. Dla kluczowych kategorii należy zastosować model hybrydowy: zamknięta lista opcji + możliwość wpisania własnej wartości.
22. Użytkownik podał bazowe listy opcji dla:

- etniczności,
- koloru skóry,
- stylu włosów,
- koloru oczu,
- długości włosów,
- pozy,
- sylwetki,
- koloru włosów.

23. Kluczowe cechy postaci, które mają być modelowane w formularzu i zachowywane spójnie, obejmują m.in.:

- wiek,
- etniczność,
- kolor skóry,
- wzrost,
- sylwetkę,
- pozę,
- włosy,
- oczy,
- ubiór.

24. Użytkownik nie chce w MVP ograniczeń dotyczących wieku ani dodatkowych ograniczeń walidacyjnych dla personalizowanego tekstu.
25. Użytkownik nie chce ograniczeń długości/formatu napisu w MVP.

</decisions>

<matched_recommendations>

1. Zdefiniować kanoniczny schemat `JSON v1` dla Nano Banana, z jednym językiem wyjściowym (angielski), stałymi sekcjami oraz jasną zasadą `omit if empty`.
2. Ujednolicić model personalizacji tekstu poprzez jeden wspólny model nośnika napisu zamiast kilku równoległych struktur.
3. Rozdzielić warstwę danych na:
   - `subject_1` / `subject_2`,
   - `gender`,
   - `is_selfie_holder`,
   - `upper_clothing`,
   - `lower_clothing`,
   - `prop`,
   - `text_carrier`.
4. Uprościć logikę formularza przez ukrycie większości ustawień kamery jako stałych domyślnych dla selfie.
5. Oprzeć generowanie Promptu B na deterministycznych regułach zmian, z jasno wskazanymi polami stałymi i polami dopuszczonymi do lekkiej modyfikacji.
6. Przyjąć model hybrydowy dla słowników: lista najczęstszych opcji + `custom`, z mapowaniem do kanonicznych wartości angielskich.
7. Utrzymać prosty model ubioru `góra + dół`, z obsługą wyjątku `bare chest`, co jednocześnie porządkuje logikę napisu na ubraniu.
8. Rozdzielić `prop` od `text_carrier`, ponieważ tort, balony czy ściana mogą być nośnikiem napisu, ale nie zawsze są klasycznym rekwizytem postaci.
9. Zachować brak presetów jako świadomą decyzję zakresową i zaprojektować formularz tak, aby mimo tego był szybki w użyciu.
10. Ponieważ analityka nie wchodzi do MVP, przygotować pozaproduktowy sposób walidacji sukcesu testów, np. prosty dziennik sesji lub arkusz testowy.

</matched_recommendations>

<prd_planning_summary>

#### a. Główne wymagania funkcjonalne produktu

- Responsive web app działająca na desktopie i mobile.
- Brak logowania, brak kont, brak backendu, brak chmury.
- Lokalna historia ostatnich 50 zestawów promptów w przeglądarce.
- Formularz generowania jednego zestawu scen, z którego powstają 2 prompty:
  - Prompt A,
  - Prompt B.
- Zawsze dokładnie 2 postacie.
- Obsługa dowolnej pary płci.
- Jedna postać zawsze pełni rolę osoby trzymającej selfie.
- Język UI: polski / portugalski.
- Język outputu JSON: zawsze angielski.
- Stałe elementy generatora:
  - styl fotorealistyczny,
  - niewidoczna kamera,
  - selfie jako dominujący typ ujęcia,
  - negatywny prompt osadzony w logice generatora.
- Dane postaci mają obejmować co najmniej:
  - gender,
  - age,
  - ethnicity,
  - skin_tone,
  - height,
  - build,
  - pose,
  - hair_color,
  - hair_length,
  - hair_type/style,
  - eyes,
  - upper_clothing,
  - lower_clothing,
  - opcjonalny prop.
- Model ubioru:
  - rozdzielenie na górę i dół,
  - wsparcie dla wariantu `bare chest / no upper clothing`.
- Model personalizowanego napisu:
  - jeden wspólny napis dla zestawu scen,
  - wspólny nośnik napisu dla zestawu,
  - najczęstsze nośniki: upper clothing, wall, balloons, cake, decoration,
  - przy napisie na ubraniu: domyślnie na górnej części stroju obu postaci.
- Logika warunkowa:
  - jeśli brak górnej części stroju, napis nie może trafić na ubranie.
- Wynik:
  - JSON dla Promptu A i JSON dla Promptu B,
  - kopiowanie jednym kliknięciem,
  - pola puste pomijane.
- Brak presetów scen w MVP.
- Słowniki pól mają działać jako:
  - predefiniowane opcje,
  - plus własny wpis użytkownika.

#### b. Kluczowe historie użytkownika i ścieżki korzystania

1. **Nowe generowanie zestawu promptów**
   - Użytkownik otwiera aplikację.
   - Wybiera język interfejsu.
   - Uzupełnia formularz dwóch postaci i sceny.
   - Wpisuje personalizowany tekst.
   - Wybiera nośnik napisu.
   - Ustawia parametry sceny i różnicy A/B.
   - Generuje dwa prompty JSON.
   - Kopiuje Prompt A i/lub Prompt B jednym kliknięciem.
   - Wkleja wynik do zewnętrznego narzędzia.

2. **Powrót do poprzedniego zestawu**
   - Użytkownik otwiera historię lokalną.
   - Wybiera poprzedni zestaw.
   - Otwiera go jako bazę.
   - Modyfikuje tylko wybrane pola.
   - Ponownie generuje i kopiuje JSON.

3. **Scenariusz z napisem na ubraniu**
   - Użytkownik ustawia dwie postacie z górną częścią stroju.
   - Wpisuje jeden tekst.
   - System przypisuje go domyślnie do górnej części stroju obu postaci.

4. **Scenariusz z brakiem górnej części stroju**
   - Użytkownik wybiera `bare chest`.
   - System nie pozwala potraktować ubrania jako nośnika napisu.
   - Użytkownik wskazuje inne miejsce, np. ścianę, balony lub tort.

5. **Scenariusz z rekwizytem**
   - Użytkownik może przypisać postaci rekwizyt, np. klucz francuski, miskę, tort.
   - Rekwizyt nie musi być jednocześnie nośnikiem napisu.

#### c. Ważne kryteria sukcesu i sposoby ich mierzenia

**Kryteria sukcesu z opisu projektu:**

- komplet 2 promptów generowany w maksymalnie 5 minut,
- brak potrzeby ręcznej poprawy struktury JSON w większości sesji,
- w co najmniej 7/10 prób para promptów daje dwa wizualnie spójne kadry,
- narzędzie jest używane codziennie przez minimum 7 kolejnych dni,
- historia wspiera ponowne użycie wcześniejszych konfiguracji,
- generowanie JSON trwa poniżej 1 sekundy,
- kopiowanie działa jednym kliknięciem,
- aplikacja działa poprawnie na desktopie i mobile.

**Implikacje dla pomiaru:**

- ponieważ analityka nie jest częścią MVP, pomiar sukcesu najpewniej musi odbywać się poza produktem,
- potrzebny będzie prosty proces testowy dla 2 użytkowników, np. manualny log sesji lub arkusz,
- warto mierzyć:
  - czas od otwarcia do skopiowania JSON,
  - czy JSON wymagał ręcznej poprawki,
  - czy wynik A/B był spójny wizualnie,
  - czy konfiguracja została odzyskana z historii,
  - subiektywną ocenę użyteczności.

#### d. Wszelkie nierozwiązane kwestie lub obszary wymagające dalszego wyjaśnienia

- Nie została jeszcze formalnie spisana pełna specyfikacja `JSON v1`.
- Nie ustalono ostatecznej listy wymaganych i opcjonalnych pól sceny i postaci.
- Nie doprecyzowano wszystkich słowników dla:
  - lokacji,
  - kadrów,
  - oświetlenia,
  - typów ubrań,
  - rekwizytów,
  - typów dekoracji/nośników napisu.
- Nie zdefiniowano jeszcze dokładnej reguły sterowania „siłą zmiany” między Promptem A i B.
- Nie ustalono jeszcze, czy użytkownik jawnie wybiera `is_selfie_holder`, czy system ma domyślną logikę.
- Nie ustalono dokładnej liczby i struktury rekwizytów na postać.
- Nie ustalono finalnej listy negatywnych promptów jako niezmiennego zestawu.
- Nie ustalono jeszcze konkretnego procesu walidacji sukcesu testów w ciągu 1–2 tygodni.

</prd_planning_summary>

<unresolved_issues>

1. Trzeba spisać finalny schemat `JSON v1`, w tym nazwy wszystkich kluczy, strukturę obiektów oraz przykład kompletnego poprawnego outputu.
2. Trzeba zamknąć matrycę pól `required / optional / hidden default / omit if empty`.
3. Trzeba doprecyzować pełne listy opcji dla sceny, szczególnie:
   - location,
   - framing,
   - lighting,
   - clothing types,
   - props,
   - text carriers.
4. Trzeba ustalić dokładny mechanizm „siły zmiany” między Promptem A i Promptem B oraz zmapować go na konkretne reguły modyfikacji.
5. Trzeba doprecyzować, czy rola `is_selfie_holder` jest zawsze wybierana ręcznie, czy ma wartość domyślną.
6. Trzeba potwierdzić maksymalną liczbę rekwizytów na postać i ich model danych.
7. Trzeba ustalić finalny kanoniczny zestaw `negative_prompt`.
8. Trzeba określić praktyczny sposób mierzenia sukcesu MVP bez analityki w produkcie.
9. Warto odnotować jako ryzyko projektowe decyzję o braku ograniczeń wieku i braku ograniczeń dla tekstu personalizowanego, nawet jeśli pozostaje to świadomym wyborem MVP.

</unresolved_issues>

</conversation_summary>

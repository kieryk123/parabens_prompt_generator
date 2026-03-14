## Stack technologiczny

### 1. Build i runtime

- `Vite` jako bundler i dev server,
- `React` jako warstwa UI,
- `TypeScript` jako domyslny jezyk implementacji.

### 2. Stylowanie

- `Tailwind CSS` do szybkiego budowania interfejsu,
- niewielka warstwa wlasnych komponentow UI opartych o wspolne tokeny i utility classes,
- brak ciezkiego frameworka komponentowego w MVP.

### 3. Formularze i walidacja

- `React Hook Form` do obslugi formularza,
- `Zod` do walidacji danych i modelowania kontraktu formularza,
- wspolne schematy dla danych wejsciowych i generatora JSON.

### 4. Stan aplikacji

- lokalny stan komponentow tam, gdzie to wystarczy,
- wydzielony modul logiki domenowej dla generatora Prompt A i Prompt B,
- brak globalnego state managera typu Redux w MVP.

### 5. i18n

- recznie utrzymywane slowniki tlumaczen dla `pl` i `pt`,
- `react-i18next` lub prostsza warstwa oparta o wlasne pliki slownikowe,
- wszystkie wartosci wynikowego JSON pozostaja generowane po angielsku.

### 6. Trwale dane po stronie klienta

- `localStorage` do przechowywania historii ostatnich 50 zestawow promptow,
- prosty adapter storage oddzielony od UI,
- brak backendu i brak synchronizacji miedzy urzadzeniami w MVP.

### 7. Kopiowanie i eksport roboczy

- `navigator.clipboard` do kopiowania Prompt A i Prompt B,
- brak eksportu do pliku w MVP, zgodnie z PRD.

### 8. Hosting

- statyczny hosting, np. `Vercel`, `Netlify` albo deployment na juz posiadanej domenie i hostingu,
- brak wymagan backendowych po stronie infrastruktury,
- niski koszt utrzymania i prosty proces wdrozen.

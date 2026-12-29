(function(){
  /* ---------- język interfejsu (PL / EN) ---------- */
  var LANG="pl";
  try{var savedLang=localStorage.getItem("flm_lang");if(savedLang==="en"||savedLang==="pl")LANG=savedLang}catch(e){}
  var ST={
 "title": {
  "pl": "Last Minute Radomsko: wolne terminy – uroda i zdrowie",
  "en": "Last Minute Radomsko: free slots – beauty & health"
 },
 "desc": {
  "pl": "Wolne terminy last minute w Radomsku i okolicach: fryzjer, barber, kosmetyczka, paznokcie, masaż, stomatolog. Zadzwoń do salonu i płać na miejscu.",
  "en": "Last-minute free appointments for hair, beauty and health in Radomsko and the surrounding area."
 },
 "brand": {
  "pl": "Last Minute <br>Radomsko",
  "en": "Last Minute <br>Radomsko"
 },
 "tagline": {
  "pl": "Wolne terminy na dziś i jutro<br>w Radomsku i okolicach",
  "en": "Free appointments for today and tomorrow<br>in Radomsko and nearby"
 },
 "modeC": {
  "pl": "Dla klientów",
  "en": "For customers"
 },
 "modeS": {
  "pl": "Dla salonów",
  "en": "For salons"
 },
 "appmode": {
  "pl": "Tryb aplikacji",
  "en": "App mode"
 },
 "theme": {
  "pl": "Wygląd aplikacji",
  "en": "App appearance"
 },
 "langgrp": {
  "pl": "Język / Language",
  "en": "Język / Language"
 },
 "herolab": {
  "pl": "Opis",
  "en": "Description"
 },
 "eyebrow": {
  "pl": "Najbliższe dni",
  "en": "Coming days"
 },
 "big": {
  "pl": "Wolne terminy&nbsp;–<br><span class=\"hl\">uroda i&nbsp;zdrowie</span>",
  "en": "Free slots&nbsp;–<br><span class=\"hl\">beauty &amp; health</span>"
 },
 "small": {
  "pl": "Radomsko i okolice. Wybierz termin, zarezerwuj albo zadzwoń. Płacisz na miejscu.",
  "en": "Radomsko and nearby. Choose a slot, book it or call. You pay on site."
 },
 "town": {
  "pl": "uroda i zdrowie",
  "en": "beauty & health"
 },
 "privsum": {
  "pl": "Informacja o prywatności i zasady korzystania",
  "en": "Privacy information and terms of use"
 }
};
  var EN={
    "Jeśli w menu nie ma tej opcji (np. strona otworzyła się z kodu QR), dotknij <b>Otwórz w Chrome</b> i spróbuj tam.":"If the menu doesn't have this option (e.g. the page opened from a QR code), tap <b>Open in Chrome</b> and try there.",
    "Otwórz w Chrome":"Open in Chrome",
    "Przypomnienie i kalendarz":"Reminders and calendar",
    "Gdy salon potwierdzi Twoją rezerwację, możesz dostać przypomnienie o wizycie na telefon. Pod dzwonkiem u góry ekranu wybierz: Wyłączone, Raz (rano w dniu wizyty, a przy wizytach przed 11:00 – wieczorem dzień wcześniej) albo Dwa razy (wieczorem dzień przed i około 2 godziny przed wizytą). Przypomnienia przychodzą, gdy powiadomienia są włączone (na iPhonie – w aplikacji dodanej do ekranu głównego). Przy potwierdzonej wizycie jest też przycisk „Dodaj do kalendarza”: wybierz „Kalendarz Google” albo „Apple / Outlook”. Wizyta zapisze się z adresem i telefonem salonu.":"When the salon confirms your booking, you can get a visit reminder on your phone. Under the bell at the top of the screen choose: Off, Once (in the morning on the day of the visit, or the evening before for visits before 11:00) or Twice (the evening before and about 2 hours before the visit). Reminders arrive when notifications are on (on iPhone – in the app added to the home screen). A confirmed visit also has an “Add to calendar” button: choose “Google Calendar” or “Apple / Outlook”. The visit is saved with the salon's address and phone number.",
    "Nie jesteś zalogowany.":"You are not logged in.",
    "Dodaj do kalendarza":"Add to calendar",
    "Apple / Outlook":"Apple / Outlook",
    "Kalendarz Google":"Google Calendar",
    "Wizyta zarezerwowana w aplikacji Last Minute Radomsko.":"Visit booked in the Last Minute Radomsko app.",
    "Telefon do salonu: {0}":"Salon phone: {0}",
    "Odwołanie: aplikacja → Moje rezerwacje":"To cancel: app → My bookings",
    "Nie udało się przygotować pliku kalendarza.":"Couldn't prepare the calendar file.",
    "Przypomnienia o wizycie":"Appointment reminders",
    "Wyłączone":"Off","Raz":"Once","Dwa razy":"Twice",
    "Nie wyślemy przypomnień przed wizytą. Powiadomienia o potwierdzeniu i odwołaniu rezerwacji działają jak dotąd.":"We won't send reminders before your visit. Notifications about booking confirmations and cancellations work as before.",
    "Jedno przypomnienie: rano w dniu wizyty (8:00), a przy wizytach przed 11:00 wieczorem dzień wcześniej (19:00). Przy rezerwacji na ostatnią chwilę: 2 godziny przed wizytą.":"One reminder: in the morning on the day of the visit (8:00), or the evening before (19:00) for visits before 11:00. For last-minute bookings: 2 hours before the visit.",
    "Dwa przypomnienia: wieczorem dzień przed wizytą (19:00) i około 2 godziny przed wizytą.":"Two reminders: the evening before the visit (19:00) and about 2 hours before it.",
    "Dotyczy potwierdzonych rezerwacji.":"Applies to confirmed bookings.",
    "Możesz też wybrać przypomnienia przed wizytą.":"You can also choose reminders before your visit.",
    "Zapisano ustawienie przypomnień.":"Reminder setting saved.",
    "Nie udało się zapisać. Spróbuj ponownie.":"Couldn't save. Please try again.",
    "Zatrzymaj film":"Pause video",
    "Odtwórz film":"Play video",
    "Pytanie, problem z aplikacją albo pomysł? Napisz do nas – wystarczy być zalogowanym. Odpowiedź pojawi się w tym samym miejscu.":"A question, a problem with the app or an idea? Write to us – you just need to be logged in. The reply will appear in the same place.",
    "Witaj w Last Minute Radomsko":"Welcome to Last Minute Radomsko",
    "Zanim zaczniesz, zapoznaj się z informacją o prywatności i zasadami korzystania z aplikacji. Aplikacja jest bezpłatna, nie używa reklam ani śledzących ciasteczek, a Twoje dane zbiera dopiero wtedy, gdy założysz konto, włączysz powiadomienia albo wyślesz zgłoszenie.":"Before you start, please read the privacy information and the terms of use. The app is free, uses no ads or tracking cookies, and collects your data only when you create an account, turn on notifications or send a report.",
    "Ukryj informację o prywatności i zasady korzystania":"Hide the privacy information and terms of use",
    "Przeczytaj informację o prywatności i zasady korzystania":"Read the privacy information and terms of use",
    "Akceptuję":"I accept",
    "Tę informację znajdziesz też zawsze na dole strony.":"You can always find this information at the bottom of the page too.",
    "Włącz powiadomienia: nowe wiadomości od salonów i klientów oraz poranne podsumowanie (nowe salony, zgłoszenia, salony do przypomnienia).":"Turn on notifications: new messages from salons and customers plus a morning summary (new salons, reports, salons to remind).",
    "Dyktowanie odpowiedzi":"Dictating replies",
    "W oknie wiadomości z klientem jest ikonka mikrofonu. Dotknij jej i mów – tekst wpisze się sam. Dotknij jeszcze raz, żeby skończyć, popraw tekst, jeśli trzeba, i dotknij „Wyślij”. Za pierwszym razem przeglądarka zapyta o dostęp do mikrofonu. Dyktowanie działa w Chrome, Edge i Safari; w Firefoksie ikonki nie ma.":"In the message window with a customer there is a microphone icon. Tap it and speak – the text types itself. Tap again to finish, correct the text if needed and tap “Send”. The first time, the browser will ask for microphone access. Dictation works in Chrome, Edge and Safari; there is no icon in Firefox.",
    "Kontakt z administratorem":"Contacting the administrator",
    "W zakładce „Kontakt” napiszesz do administratora aplikacji – pytanie, problem albo pomysł. Odpowiedź pojawi się w tej zakładce, a przy włączonych powiadomieniach dostaniesz też powiadomienie.":"In the “Contact” tab you can write to the app administrator – a question, a problem or an idea. The reply appears in that tab, and with notifications on you will also get a notification.",
    "Zaloguj się na konto klienta, a potem w zakładce „Pomoc” albo „Moje rezerwacje” dotknij „Wyślij wiadomość do Administratora”. Odpowiedź pojawi się w tym samym oknie (i w powiadomieniu, jeśli je włączyłeś). Administrator widzi tylko Twój pseudonim.":"Log in to your customer account, then in the “Help” or “My bookings” tab tap “Send a message to the Administrator”. The reply appears in the same window (and as a notification if you turned them on). The administrator sees only your nickname.",
    "Dyktuj wiadomość":"Dictate message",
    "Zatrzymaj dyktowanie":"Stop dictation",
    "Ta przeglądarka nie obsługuje dyktowania.":"This browser does not support dictation.",
    "Brak dostępu do mikrofonu. Zezwól na mikrofon w ustawieniach przeglądarki.":"No microphone access. Allow the microphone in your browser settings.",
    "Nic nie usłyszałem. Dotknij mikrofonu i mów wyraźnie.":"I didn't hear anything. Tap the microphone and speak clearly.",
    "Dyktowanie wymaga internetu.":"Dictation needs an internet connection.",
    "Dyktowanie nie zadziałało. Spróbuj ponownie.":"Dictation didn't work. Please try again.",
    "Administrator":"Administrator",
    "Wysłano już dużo wiadomości. Spróbuj jutro.":"You have sent many messages already. Please try tomorrow.",
    "Wiadomość może mieć od 1 do 1000 znaków.":"A message can have 1 to 1000 characters.",
    "Zaloguj się, żeby napisać do administratora.":"Log in to write to the administrator.",
    "Jesteś administratorem.":"You are the administrator.",
    "Wiadomość do administratora":"Message to the administrator",
    "Napisz, w czym możemy pomóc…":"Tell us how we can help…",
    "Wyślij wiadomość do Administratora":"Send a message to the Administrator",
    "Napisz do administratora aplikacji – np. pytanie, problem albo pomysł. Odpowiedź pojawi się tutaj.":"Write to the app administrator – e.g. a question, a problem or an idea. The reply will appear here.",
    "Kontakt z administratorem":"Contact the administrator",
    "Masz pytanie, problem albo pomysł? Napisz – odpowiedź zobaczysz tutaj, a przy włączonych powiadomieniach dostaniesz też powiadomienie.":"Have a question, a problem or an idea? Write to us – you will see the reply here, and with notifications on you will also get a notification.",
    "Tylko tekst, do 1000 znaków.":"Text only, up to 1000 characters.",
    "Mikrofon: dotknij i mów – tekst wpisze się sam.":"Microphone: tap and speak – the text types itself.",
    "Wiadomość do Administratora":"Message to the Administrator",
    "Odpowiedź pojawi się w tym oknie.":"The reply will appear in this window.",
    "Tylko tekst, do 1000 znaków. Administrator widzi Twój pseudonim.":"Text only, up to 1000 characters. The administrator sees your nickname.",
    "Wiadomość wysłana do administratora.":"Message sent to the administrator.",
    "Pytanie, problem z aplikacją albo pomysł? Napisz do nas – wystarczy być zalogowanym.":"A question, a problem with the app or an idea? Write to us – you just need to be logged in.",
    "Klient":"Customer",
    "Wszystkie wiadomości":"All messages",
    "Brak wiadomości.":"No messages.",
    "Odpowiedź":"Reply",
    "Napisz odpowiedź…":"Write a reply…",
    "Wyślij odpowiedź":"Send reply",
    "Brak wiadomości od salonów i klientów.":"No messages from salons or customers.",
    "Ty:":"You:",
    "Odpowiedź wysłana.":"Reply sent.",
    "Kontakt":"Contact",
    "Wiadomości od zalogowanych salonów i klientów. Przy każdej widać, czy pisze salon, czy klient.":"Messages from logged-in salons and customers. Each shows whether it is from a salon or a customer.",
    "Potwierdź, że nie jesteś robotem":"Confirm you are not a robot",
    "Nie udało się potwierdzić, że nie jesteś robotem. Spróbuj ponownie.":"We couldn't confirm you are not a robot. Please try again.",
    "Z tego urządzenia lub sieci założono ostatnio kilka kont. Spróbuj ponownie za godzinę albo zaloguj się na istniejące konto.":"Several accounts were recently created from this device or network. Try again in an hour or log in to an existing account.",
    "Pomiń":"Skip","Wolne terminy od ręki":"Free slots, right now","Zarezerwuj albo zadzwoń · płacisz w salonie":"Book or call · pay at the salon",
 "Dziś": "Today",
 "Jutro": "Tomorrow",
 "Pojutrze": "Day after tomorrow",
 "Poniedziałek": "Monday",
 "Wtorek": "Tuesday",
 "Środa": "Wednesday",
 "Czwartek": "Thursday",
 "Piątek": "Friday",
 "Sobota": "Saturday",
 "Niedziela": "Sunday",
 "zł": "PLN",
 "od ": "from ",
 "cena w salonie": "price at the salon",
 "cena ustalana w salonie": "price set at the salon",
 ", zniżka −{0}%": ", discount −{0}%",
 " zamiast ": " instead of ",
 "Zniżka musi być liczbą całkowitą od 1 do 90 (%), np. 30.": "The discount must be a whole number from 1 to 90 (%), e.g. 30.",
 "Cena promocyjna musi być liczbą, np. 70.": "The promotional price must be a number, e.g. 70.",
 "Cena promocyjna powinna być niższa niż regularna ({0}).": "The promotional price must be lower than the regular price ({0}).",
 "Ustaliliśmy położenie salonu na podstawie adresu.": "We located the salon from its address.",
 "Salon o takiej nazwie już istnieje.": "A salon with this name already exists.",
 "Brak uprawnień. Zaloguj się ponownie jako ten salon.": "No permission. Please log in again as this salon.",
 "Zapis odrzucony. Sprawdź, czy twoje konto ma prawo zapisu w tej aplikacji.": "Save rejected. Check that your account has write access in this app.",
 "Baza danych jest pełna. Usuń stare dane.": "The database is full. Delete old data.",
 "Za dużo operacji naraz. Spróbuj za chwilę.": "Too many operations at once. Try again in a moment.",
 "Nie udało się zapisać. Spróbuj ponownie.": "Could not save. Please try again.",
 "Twoje konto ma tylko podgląd, więc nie może zapisywać zmian.": "Your account is view-only, so it cannot save changes.",
 "Baza danych jest niedostępna.": "The database is unavailable.",
 "wolne godziny": "free hours",
 "Cena ustalana w salonie": "Price set at the salon",
 "Nie znaleziono pliku config.js. Wgraj go do repozytorium na GitHub razem z pozostałymi plikami.": "The config.js file was not found. Upload it to the GitHub repository together with the other files.",
 "W pliku config.js nie ma jeszcze klucza projektu Supabase. Wklej adres projektu (Project URL) i klucz (Publishable key) i wgraj plik ponownie.": "The config.js file does not contain a Supabase project key yet. Paste the Project URL and the Publishable key and upload the file again.",
 "Nie wczytała się biblioteka Supabase. Sprawdź, czy plik supabase.js jest wgrany do repozytorium na GitHub obok index.html, i sprawdź połączenie z internetem.": "The Supabase library did not load. Check that supabase.js is uploaded to the GitHub repository next to index.html, and check your internet connection.",
 "Sprawdź połączenie z internetem i plik config.js.": "Check your internet connection and the config.js file.",
 "Aplikacja nie jest połączona z bazą danych.": "The app is not connected to the database.",
 "Nie udało się wczytać danych z bazy. Odśwież stronę.": "Could not load data from the database. Refresh the page.",
 "Dane ładują się dłużej niż zwykle. Sprawdź połączenie z internetem.": "Data is loading more slowly than usual. Check your internet connection.",
 "Twoje konto ma tylko podgląd: możesz przeglądać oferty, ale nie możesz zmieniać danych salonu.": "Your account is view-only: you can browse offers but cannot change salon data.",
 "Wczytuję dane…": "Loading data…",
 "Zgłoś salon": "Report a salon",
 "Dziękujemy! Zgłoszenie trafiło do administratora.": "Thank you! Your report has been sent to the administrator.",
 "Zgłoś kolejny salon": "Report another salon",
 "Napisz, jakiego salonu brakuje. Nie podajesz swoich danych.": "Tell us which salon is missing. You do not provide any personal data.",
 "Nazwa salonu": "Salon name",
 "Adres lub miejscowość": "Address or town",
 "np. Główna 5, Gidle": "e.g. Główna 5, Gidle",
 "Telefon salonu (jeśli znasz)": "Salon phone (if you know it)",
 "Uwagi (opcjonalnie)": "Notes (optional)",
 "Wyślij zgłoszenie": "Send report",
 "Wpisz nazwę salonu.": "Enter the salon name.",
 "Podaj adres (miejscowość) albo telefon salonu, żebyśmy mogli go znaleźć.": "Provide the address (town) or the salon's phone number so we can find it.",
 "Wysłano już kilka zgłoszeń. Spróbuj później.": "You have already sent several reports. Try again later.",
 "Teraz jest za dużo zgłoszeń. Spróbuj za godzinę.": "There are too many reports right now. Try again in an hour.",
 "Nie udało się wysłać zgłoszenia. Spróbuj później.": "Could not send the report. Try again later.",
 "Dla właściciela salonu": "For salon owners",
 "Salon dodaje wolny termin, a klient dzwoni i rezerwuje. Aplikacja jest bezpłatna.": "The salon adds a free appointment, and the customer calls and books. The app is free.",
 "Zeskanuj kod lub otwórz link.": "Scan the code or open the link.",
 "Wybierz „Dla salonów” → „Załóż konto”.": "Choose “For salons” → “Create account”.",
 "Uzupełnij profil z telefonem i dodaj termin.": "Complete the profile with a phone number and add an appointment.",
 "Zadzwonimy, żeby potwierdzić salon.": "We will call to verify the salon.",
 "Kod QR do aplikacji": "QR code for the app",
 "Zamknij": "Close",
 "Nie ma Twojego salonu na liście?": "Is your salon not on the list?",
 "Pokaż mu aplikację podczas wizyty.": "Show them the app during your visit.",
 "Pokaż salonowi": "Show it to the salon",
 "Wyślij link": "Send link",
 "Zgłoś nam salon": "Report a salon to us",
 "Twój salon też musi tu być": "Your salon should be here too",
 "Zobacz film i pokaż go w swoim salonie": "Watch the video and show it at your salon",
 "Film: dlaczego warto dodać salon": "Video: why add your salon",
 "Pokaż to swojej fryzjerce!": "Show this to your hairdresser!",
 "Jedna rozmowa w fotelu i salon już wie": "One chat in the chair and your salon knows",
 "Film: klientka pokazuje aplikację fryzjerce": "Video: a client shows the app to her hairdresser",
 "Last Minute Radomsko": "Last Minute Radomsko",
 "Zobacz aplikację z wolnymi terminami: fryzjer, uroda i zdrowie w Radomsku i okolicach. Może dodasz w niej swój salon?": "Check out this app with free appointments for hair, beauty and health in Radomsko and nearby. Maybe you would like to add your salon?",
 "Link skopiowany. Wklej go w wiadomości do salonu.": "Link copied. Paste it in a message to the salon.",
 "Link do aplikacji: ": "App link: ",
 "Brak terminów na {0}. Wybierz „Wszystkie”.": "No appointments for {0}. Choose “All”.",
 "dziś": "today",
 "wczoraj": "yesterday",
 "jutro": "tomorrow",
 "Aplikacja dopiero się rozwija": "The app is just getting started",
 "Otwarte teraz – zadzwoń i zapytaj o wizytę": "Open now – call and ask about a visit",
 "Zadzwoń i zapytaj o wizytę": "Call and ask about a visit",
 "Salon może mieć wolne miejsce, nawet jeśli go tu nie wpisał.": "A salon may have a free spot even if it has not listed it here.",
 "otwarte do {0}": "open until {0}",
 "otwiera: {0} {1}": "opens: {0} {1}",
"Uwaga: poza godzinami otwarcia ({0}–{1}).": "Note: outside opening hours ({0}–{1}).",
 "Zobacz wszystkie salony": "See all salons",
 "Salony dopiero do nas dołączają, więc nie ma jeszcze wolnych terminów. Gdy salon zwolni miejsce, pojawi się tutaj.": "Salons are only just joining us, so there are no free appointments yet. When a salon has a free slot, it will appear here.",
 "Masz ulubiony salon?": "Do you have a favourite salon?",
 "Zgłoś go albo pokaż mu aplikację.": "Report them or show them the app.",
 "Odległość liczona od Twojej lokalizacji.": "Distance is calculated from your location.",
 "Odśwież lokalizację": "Refresh location",
 "Ustalam Twoją lokalizację…": "Finding your location…",
 "Nie znamy Twojej lokalizacji.": "We do not know your location.",
 "Zezwól na lokalizację, a pokażemy odległość do salonów.": "Allow location access and we will show the distance to salons.",
 "Użyj mojej lokalizacji": "Use my location",
 "Dzień": "Day",
 "Wszystkie": "All",
 "z wolnymi terminami, od najbliższych terminów": "with free appointments, earliest first",
 "dziś {0}–{1}": "today {0}–{1}",
 "dziś zamknięte": "closed today",
 "Wolne godziny": "Free hours",
 "do": "until",
 "Usługę i cenę ustalisz z salonem": "You agree the service and price with the salon",
 "Zadzwoń": "Call",
 "od Ciebie": "from you",
 "Zadzwoń i zarezerwuj telefonicznie:": "Call and book by phone:",
 "Kopiuj numer": "Copy number",
 "Mapa": "Map",
 "Zgłoś nadużycie": "Report abuse",
 "Numer skopiowany: ": "Number copied: ",
 "Nie udało się skopiować. Numer salonu: ": "Could not copy. Salon number: ",
 "Zalogowano:": "Logged in:",
 "Wyloguj": "Log out",
 "Nie pamiętam hasła": "I forgot my password",
 "Napisz do nas e-mailem (adres jest niżej, w części „Kontakt z administratorem”). Podaj swój pseudonim oraz salon i dzień ostatniej rezerwacji – po tym rozpoznamy, że to Twoje konto, i nadamy hasło tymczasowe. Po zalogowaniu ustawisz własne. Znane hasło zmienisz sam: „Zmień hasło” obok „Wyloguj” w „Moje rezerwacje”.": "E-mail us (the address is below, under “Contacting the administrator”). Give your nickname and the salon and day of your last booking – that's how we recognise your account and set a temporary password. After signing in you set your own. You can change a known password yourself: “Change password” next to “Log out” in “My bookings”.",
 "Hasło zmienione.": "Password changed.",
 "Od teraz loguj się nowym hasłem.": "From now on, sign in with the new password.",
 "Zalogowano hasłem tymczasowym od administratora. Ustaw teraz własne hasło.": "You signed in with a temporary password from the administrator. Set your own password now.",
 "Nowe hasło": "New password",
 "Powtórz nowe hasło": "Repeat new password",
 "Zapisz hasło": "Save password",
 "Później": "Later",
 "Co najmniej 6 znaków (lepiej 8 lub więcej). Zapamiętaj je albo zapisz w menedżerze haseł.": "At least 6 characters (8 or more is better). Remember it or save it in a password manager.",
 "Ustaw własne hasło": "Set your own password",
 "Zmień hasło": "Change password",
 "Nowe hasło musi być inne niż obecne.": "The new password must differ from the current one.",
 "Ze względów bezpieczeństwa wyloguj się, zaloguj ponownie i wtedy zmień hasło.": "For security, log out, sign in again and then change the password.",
 "Hasło jest za słabe. Użyj dłuższego hasła.": "The password is too weak. Use a longer one.",
 "Nie pamiętasz hasła? Napisz do nas i podaj nazwę salonu (oraz login, jeśli go pamiętasz). Oddzwonimy na numer z profilu salonu i nadamy nowe hasło:": "Forgot your password? Write to us with your salon name (and login, if you remember it). We'll call the phone number in the salon's profile and set a new password:",
 "Nie pamiętasz hasła? Napisz do nas i podaj pseudonim oraz salon i dzień ostatniej rezerwacji – po tym rozpoznamy Twoje konto i nadamy nowe hasło:": "Forgot your password? Write to us with your nickname and the salon and day of your last booking – that's how we recognise your account and set a new password:",
 "Nowe hasło dla": "New password for",
 "Podaj je przez telefon. Pokazuje się tylko teraz – po odświeżeniu zniknie. Stare hasło już nie działa, a konto zostało wylogowane na wszystkich urządzeniach. Po zalogowaniu aplikacja poprosi o ustawienie własnego hasła.": "Give it by phone. It is shown only now – it disappears after a refresh. The old password no longer works and the account was logged out on all devices. After signing in, the app will ask for a new own password.",
 "Nadaj nowe hasło": "Set a new password",
 "Klient zapomniał hasła": "Client forgot their password",
 "Wpisz pseudonim klienta. Najpierw upewnij się, że to ta osoba, np. zapytaj o salon i dzień ostatniej rezerwacji.": "Enter the client's nickname. First make sure it is really them, e.g. ask about the salon and day of their last booking.",
 "pseudonim": "nickname",
 "Nadać nowe hasło dla:": "Set a new password for:",
 "Stare hasło przestanie działać, a konto zostanie wylogowane na wszystkich urządzeniach.": "The old password will stop working and the account will be logged out on all devices.",
 "Zrób to dopiero po rozmowie na numer telefonu z profilu salonu.": "Do this only after a call to the phone number in the salon's profile.",
 "Nie znaleziono takiego konta.": "No such account found.",
 "To konto administratora – jego hasła nie zmienia się tutaj.": "This is an administrator account – its password is not changed here.",
 "Skopiowano.": "Copied.",
 "Panel salonu": "Salon panel",
 "Do zatwierdzenia": "To approve",
 "Od klientów": "From customers",
 "Nadużycia": "Abuse reports",
 "Zatwierdzone": "Approved",
 "Dodaj termin": "Add appointment",
 "Moje terminy": "My appointments",
 "Profil": "Profile",
 "Salon czeka na zatwierdzenie.": "The salon is waiting for approval.",
 "Klienci jeszcze go nie widzą. Zadzwonimy na numer z profilu, żeby go potwierdzić.": "Customers cannot see it yet. We will call the number from the profile to verify it.",
 "Uzupełnij numer telefonu w profilu.": "Fill in the phone number in the profile.",
 "Powiadomienia nie są skonfigurowane.": "Notifications are not configured.",
 "Brak zgody na powiadomienia.": "Notification permission was not granted.",
 "Powiadomienia włączone na tym telefonie.": "Notifications enabled on this phone.",
 "Nie udało się włączyć powiadomień.": "Could not enable notifications.",
 "Powiadomienia wyłączone.": "Notifications disabled.",
 "Nie udało się wyłączyć powiadomień.": "Could not disable notifications.",
 "Tak będą wyglądać powiadomienia.": "This is what notifications will look like.",
 "Nie udało się pokazać powiadomienia.": "Could not show the notification.",
 "Ta przeglądarka nie obsługuje powiadomień.": "This browser does not support notifications.",
 "Powiadomienia są zablokowane w ustawieniach przeglądarki.": "Notifications are blocked in the browser settings.",
 "Powiadomienia na tym telefonie są włączone.": "Notifications on this phone are enabled.",
 "Włącz powiadomienia o nowych salonach i zgłoszeniach.": "Turn on notifications about new salons and reports.",
 "Pokaż próbne": "Show a test",
 "Jak znaleźć wolny termin?": "How do I find a free appointment?",
 "Na liście są salony z wolnymi terminami na najbliższe 14 dni, od najbliższych. Pasek z dniami zawęża listę do jednego dnia. „Pokaż odległość do salonów” dopisuje odległość od Ciebie (lokalizacja nie jest nigdzie zapisywana).": "The list shows salons with free appointments in the next 14 days, soonest first. The day bar narrows the list to one day. “Show distance to salons” adds the distance from you (your location is never stored).",
 "Jak się umówić?": "How do I book?",
 "Jeśli salon ma włączone rezerwacje, przy terminie dotknij „Zarezerwuj” (zobacz „Rezerwacja w aplikacji”). Możesz też zadzwonić albo wysłać SMS – bez konta. Aplikacja nic nie kosztuje, a za wizytę płacisz w salonie.": "Tap “Call” or “Text” next to the appointment and book directly with the salon – no account needed. If the salon has bookings turned on, you can also tap “Book” (see “Booking in the app”). The app is free and you pay at the salon.",
 "Wszystkie salony": "All salons",
 "Zakładka „Wszystkie salony” pokazuje wszystkie salony z adresem, godzinami otwarcia, cennikiem i telefonem – także te, które akurat nie mają wolnych terminów.": "The “All salons” tab lists every salon with its address, opening hours, prices and phone – including those without free appointments right now.",
 "Kod QR salonu": "A salon's QR code",
 "Po zeskanowaniu kodu salonu widzisz tylko ten salon, a telefon to zapamiętuje. Żeby wrócić do wszystkich salonów, zeskanuj ogólny kod aplikacji albo otwórz radomskolastminute.pl/#wszystkie.": "After scanning a salon's code you see only that salon, and your phone remembers it. To see all salons again, scan the app's general code or open radomskolastminute.pl/#wszystkie.",
 "Powiadomienia o wolnych terminach": "Free appointment notifications",
 "Aplikacja pyta raz, czy włączyć powiadomienia – jedna zgoda włącza wszystkie: nowe wolne terminy, odpowiedzi salonu na rezerwację, wiadomości, propozycje na „Szukam terminu” i przypomnienia o wizycie. Ustawienia są pod dzwonkiem u góry ekranu: możesz tam wyłączyć wybrane powiadomienia, wybrać usługi (albo tylko swój salon) lub wyłączyć wszystko. Kilka nowych terminów łączymy w jedno powiadomienie, z jednego salonu wysyłamy najwyżej jedno na godzinę, przy wszystkich salonach najwyżej trzy dziennie, a między 21:00 a 8:00 nie wysyłamy nic.": "The app asks once whether to turn notifications on – one consent turns on all of them: new free slots, the salon's answer to your booking, messages, offers for “Looking for an appointment” and visit reminders. Settings are under the bell at the top of the screen: you can turn off selected notifications, choose services (or only your salon) or turn everything off. Several new appointments are combined into one notification, at most one per hour from a salon, at most three a day for all salons, and nothing between 9 pm and 8 am..",
 "Powiadomienia na iPhonie": "Notifications on iPhone",
 "Na iPhonie powiadomienia działają tylko w aplikacji dodanej do ekranu głównego: w Safari dotknij „Udostępnij”, potem „Do ekranu początkowego”, otwórz aplikację z nowej ikony i dotknij dzwonka u góry.": "On iPhone, notifications only work in the app added to the home screen: in Safari tap “Share”, then “Add to Home Screen”, open the app from the new icon and tap the bell at the top.",
 "Powiadomienia są zablokowane": "Notifications are blocked",
 "Jeśli przeglądarka zablokowała powiadomienia, dotknij ikony obok adresu strony, wybierz „Uprawnienia” albo „Ustawienia witryny”, potem „Powiadomienia” → „Zezwalaj” i odśwież stronę.": "If your browser blocked notifications, tap the icon next to the address, choose “Permissions” or “Site settings”, then “Notifications” → “Allow” and reload the page.",
 "Aplikacja na ekranie głównym": "App on your home screen",
 "Na telefonie dotknij przycisku „Dodaj do ekranu głównego” u góry strony. Możesz też zrobić to ręcznie – Android: w Chrome dotknij menu ⋮ i wybierz „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”. iPhone: Safari → „Udostępnij” → „Do ekranu początkowego”.": "On your phone, tap the “Add to home screen” button at the top of the page. You can also do it manually – Android: in Chrome tap the ⋮ menu and choose “Install app” or “Add to Home screen”. iPhone: Safari → “Share” → “Add to Home Screen”.",
 "Wygląd, zdjęcia i filmy": "Appearance, photos and videos",
 "Przycisk „Wygląd” u góry zmienia tryb jasny lub ciemny, kolor, styl oraz zdjęcie albo film w nagłówku – osobno dla strony głównej i każdej usługi. Przy pierwszym wejściu na stronę usługi (np. z kodu QR) pokazuje się krótki film powitalny; możesz go pominąć przyciskiem „Pomiń” albo dotykając ekranu. Każdy film wyświetla się na telefonie tylko raz. Gdy w telefonie włączone jest oszczędzanie danych lub ograniczenie ruchu, zamiast filmu widać zdjęcie.": "The “Appearance” button at the top changes light or dark mode, colour, style and the header photo or video – separately for the home page and each service. On your first visit to a service page (e.g. from a QR code) a short welcome video plays; skip it with “Skip” or by tapping the screen. Each video plays only once on your phone. If data saver or reduced motion is on, you see a photo instead of the video.",
 "Brakuje salonu?": "A salon is missing?",
 "Na dole listy wolnych terminów kliknij „Zgłoś nam salon” i podaj jego nazwę – nie podajesz swoich danych.": "At the bottom of the free appointments list tap “Report a salon” and give its name – you don't share any personal data.",
 "Logowanie i konto": "Signing in and your account",
 "Logujesz się loginem i hasłem podanymi przy rejestracji. Nowy salon pojawia się u klientów dopiero po zatwierdzeniu przez administratora. Jeśli zapomnisz hasła, napisz do nas e-mailem (adres jest niżej, w części „Kontakt z administratorem”) i podaj nazwę salonu oraz login, jeśli go pamiętasz. Oddzwonimy na numer z profilu salonu i nadamy hasło tymczasowe. Znane hasło zmienisz w „Więcej” → „Zmień hasło”.": "Sign in with the login and password from registration. A new salon becomes visible to customers only after the administrator approves it. If you forget your password, e-mail us (the address is below, under “Contacting the administrator”) with your salon name and login, if you remember it. We'll call the phone number in the salon's profile and set a temporary password. You can change a known password yourself: “Change password” next to “Log out”.",
 "Minutek, asystent": "Minutek, the assistant (Polish only)",
 "Dotknij mikrofonu i powiedz krótko, co zrobić, np. „opublikuj jutro o 15 strzyżenie”. Przed każdą zmianą Minutek zapyta o zgodę. To, co piszesz, rozpoznaje Twój telefon, a głos zamienia na tekst przeglądarka, np. przez serwery Google lub Apple. Minutek może korzystać z AI (Google Gemini), jeśli się na to zgodzisz: trafią tam Twoje zdanie i dwa poprzednie, nazwy usług z cennika i ustawienia salonu, np. czy rezerwacje są włączone, bez numerów telefonu i adresów e-mail. Nie podawaj w zdaniach danych klientów. Zgoda jest zapamiętana na tym telefonie, a wyłączysz ją słowami „wyłącz AI”. Odpowiedzi AI mogą być błędne. Nie chcesz asystenta? Powiedz „ukryj asystenta” albo wybierz „Ukryj” w „Wyglądzie” (paleta u góry).": "Tap the microphone and briefly say in Polish what to do. Minutek asks for your consent before every change. What you type is processed on your phone; speech is turned into text by the browser, e.g. via Google or Apple servers. With your consent Minutek can use AI (Google Gemini): your sentence and the two previous ones, the service names from your price list and salon settings are sent there, without phone numbers and e-mail addresses. Do not include customer data in your sentences. Your consent is remembered on this phone; say “wyłącz AI” to turn it off. AI answers may be wrong. To hide the assistant, choose “Hide” under “Look” (the palette at the top; Polish version only).",
 "Dotknij mikrofonu i powiedz, czego szukasz, np. „fryzjer jutro po 15”. Przed wysłaniem prośby, rezerwacji albo wiadomości Minutek zapyta o zgodę. To, co piszesz, rozpoznaje Twój telefon, a głos zamienia na tekst przeglądarka, np. przez serwery Google lub Apple. Jeśli w aplikacji włączona jest pomoc AI (Google Gemini), Minutek najpierw zapyta Cię o zgodę: trafią tam Twoje zdanie i dwa poprzednie, bez numerów telefonu i adresów e-mail. Odpowiedzi AI mogą być błędne. Nie chcesz asystenta? Powiedz „ukryj asystenta” albo wybierz „Ukryj” w „Wyglądzie” (paleta u góry).": "Tap the microphone and say in Polish what you are looking for. Minutek asks for your consent before sending a request, a booking or a message. What you type is processed on your phone; speech is turned into text by the browser, e.g. via Google or Apple servers. If AI help (Google Gemini) is turned on in the app, Minutek asks for your consent first: your sentence and the two previous ones are sent there, without phone numbers and e-mail addresses. AI answers may be wrong. To hide the assistant, choose “Hide” under “Look” (the palette at the top; Polish version only).",
 "Dodawanie wolnego terminu": "Adding a free appointment",
 "Zakładka „Dodaj termin”: wybierz dzień, godzinę i czas trwania, wpisz usługę i cenę (dokładną, „od” albo do ustalenia w salonie), opcjonalnie promocję. Termin od razu widzą klienci. Przełącznik „Kilka dni” publikuje naraz wolne godziny w wielu dniach: dotknij dni w kalendarzu, a będą wolne w godzinach otwarcia salonu.": "“Add appointment” tab: choose the day, time and duration, enter the service and price (exact, “from” or to be agreed), optionally a promotion. Customers see it right away. The “Several days” switch publishes free hours on many days at once: tap the days in the calendar and they will be free during your opening hours.",
 "Gdy termin zostanie zajęty": "When an appointment is booked",
 "W „Kalendarzu” wybierz dzień i oznacz termin od razu jako „Zajęty” albo dotknij „Dodaj wizytę” i wpisz imię klienta. To najważniejsza zasada: klienci ufają aplikacji, gdy wolne terminy są aktualne. Minione terminy usuwają się same.": "In “My appointments” mark it as “Booked” right away. This is the key rule: customers trust the app when free appointments are up to date. Past appointments are removed automatically.",
 "Profil salonu": "Salon profile",
 "W „Więcej” → „Profil salonu” uzupełnij dane, godziny otwarcia, cennik, logo i zdjęcia – to widzą klienci. Dotknij części, żeby ją rozwinąć.": "In “Profile” fill in the name, address, phone, opening hours, days off, prices, logo and photos – this is what customers see.",
 "Twój link i kod QR": "Your link and QR code",
 "W „Więcej” → „Profil salonu” → „Kod QR i link” znajdziesz swój link, kod QR i etykietę do druku (białą albo fioletową, PDF 4 na A4 lub obrazek PNG). Klient, który z nich wejdzie, przy pierwszym wejściu zobaczy krótki film Twojej branży, a potem tylko Twój salon – telefon to zapamiętuje.": "Your link, QR code and a printable label (white or purple, PDF with 4 on A4 or a PNG image) are in “Profile”. Customers who use them see a short video of your type of service on their first visit, and then only your salon – their phone remembers it.",
 "Tylko dla moich klientów": "Only for my customers",
 "Na Twoją prośbę administrator może włączyć opcję ukrycia salonu ze wspólnej listy. Wtedy widzą go tylko osoby z Twoim linkiem lub kodem QR.": "At your request the administrator can enable hiding your salon from the shared list. Then only people with your link or QR code can see it.",
 "Powiadomienia dla klientów": "Notifications for customers",
 "Klienci mogą włączyć powiadomienia o Twoich nowych terminach. Gdy dodasz wolny termin, dostaną powiadomienie w ciągu około minuty (między 8:00 a 21:00). Dlatego dodawaj terminy od razu, gdy się zwolnią.": "Customers can turn on notifications about your new appointments. When you add a free appointment, they get a notification within about a minute (between 8 am and 9 pm). So add appointments as soon as they become free.",
 "Przypomnienia dla Ciebie": "Reminders for you",
 "Gdy powiadomienia są włączone (dzwonek u góry ekranu), a przez 3 dni nie zmienisz terminów, przypomnimy Ci o tym na telefonie (najwyżej raz na 3 dni).": "When notifications are on (bell at the top of the screen) and you don't change your appointments for 3 days, we'll remind you on your phone (at most once every 3 days).",
 "Statystyki": "Statistics",
 "W „Kalendarzu” → „Lista wszystkich terminów” widzisz, ile razy klienci kliknęli przy Twoim salonie „Zadzwoń” albo „SMS” – dziś, w 7 i w 30 dni.": "In “My appointments” you can see how many times customers tapped “Call” or “Text” at your salon – today, in 7 and in 30 days. In the simplified layout: “More” → “Statistics”.",
 "Pomoc": "Help",
 "Pomoc – jak to działa": "Help – how it works",
 "Wybierz usługę": "Choose a service",
 "Wiadomości": "Messages",
 "Brak wiadomości. Napisz pierwszą – np. pytanie o usługę albo spóźnienie.": "No messages yet. Write the first one – e.g. a question about the service or that you're running late.",
 "Ładowanie…": "Loading…",
 "Wiadomość": "Message",
 "Napisz wiadomość…": "Write a message…",
 "Wyślij": "Send",
 "Rozmowa jest zamknięta – można ją tylko przeczytać.": "This conversation is closed – read only.",
 "Klient zablokowany.": "Customer blocked.",
 "Odblokuj": "Unblock",
 "Zablokuj tego klienta": "Block this customer",
 "Tylko tekst, do 500 znaków. Rozmowa znika 30 dni po wizycie.": "Text only, up to 500 characters. The conversation is deleted 30 days after the visit.",
 "Rozmowa jest już zamknięta.": "The conversation is already closed.",
 "Chwileczkę – wysyłasz za szybko.": "Hold on – you're sending too fast.",
 "Osiągnięto limit wiadomości w tej rozmowie. Zadzwoń, jeśli to pilne.": "Message limit reached for this conversation. Call if it's urgent.",
 "Wiadomość może mieć od 1 do 500 znaków.": "A message can have 1 to 500 characters.",
 "Salon nie przyjmuje wiadomości z tego konta.": "The salon doesn't accept messages from this account.",
 "Nie udało się wysłać. Spróbuj ponownie.": "Couldn't send. Try again.",
 "Zablokować klienta {0}? Nie zarezerwuje już u Ciebie terminu ani do Ciebie nie napisze, a jego oczekujące prośby zostaną odrzucone.": "Block {0}? They won't be able to book with you or message you, and their pending requests will be declined.",
 "Klient odblokowany.": "Customer unblocked.",
 "zablokowany": "blocked",
 "Wiadomości do salonu": "Messages to the salon",
 "Przy każdej rezerwacji w „Moje rezerwacje” jest przycisk „Wiadomości” – możesz zapytać salon np. o usługę albo uprzedzić o spóźnieniu. Potwierdzoną wizytę możesz przełożyć: dotknij „Zmień termin”, wybierz dzień i godzinę, a salon dostanie prośbę. Gdy ją przyjmie, przyjdzie wiadomość z nowym terminem. Piszesz tylko tekst (do 500 znaków), salon widzi Twój pseudonim. Rozmowa działa do 24 godzin po wizycie, a potem znika razem z rezerwacją (30 dni po wizycie).": "Each booking in “My bookings” has a “Messages” button – you can ask the salon about the service or let them know you're running late. Text only (up to 500 characters); the salon sees your nickname. The conversation is open until 24 hours after the visit and is deleted with the booking (30 days after the visit).",
 "Wiadomości i blokowanie": "Messages and blocking",
 "Przy każdej rezerwacji w części „Rezerwacje i historia” (Kalendarz) jest przycisk „Wiadomości” – rozmawiasz z klientem bez wymiany numerów telefonu. Nowe wiadomości przychodzą jako powiadomienia (gdy powiadomienia są włączone). W oknie rozmowy możesz zablokować klienta: nie zarezerwuje już u Ciebie terminu ani nie napisze, a jego oczekujące prośby zostaną odrzucone. Odblokować możesz w tym samym miejscu.": "Each booking in the “Bookings” tab has a “Messages” button – you talk to the customer without exchanging phone numbers. New messages arrive as notifications (when notifications are on). In the conversation you can block the customer: they won't book with you or message you, and their pending requests will be declined. You can unblock them in the same place.",
 "W tym okienku nie ma już wolnego czasu na rezerwację.": "There's no time left to book in this window.",
 "Usługę ustalisz z gabinetem. Rezerwujesz do 30 minut.": "You'll agree the service with the practice. You're booking up to 30 minutes.",
 "Godzina rozpoczęcia": "Start time",
 "Ta godzina jest już niedostępna – wybierz inną.": "This time is no longer available – pick another.",
 "Tej usługi nie można zarezerwować w tym terminie.": "This service can't be booked in this slot.",
 "Termin właśnie się zmienił. Zamknij okno i spróbuj ponownie.": "The slot has just changed. Close the window and try again.",
 "Czeka na potwierdzenie": "Awaiting confirmation",
 "Potwierdzona": "Confirmed",
 "Odrzucona przez salon": "Declined by the salon",
 "Salon nie potwierdził na czas": "Not confirmed in time",
 "Odwołana przez Ciebie": "Cancelled by you",
 "Odwołana przez salon": "Cancelled by the salon",
 "Odwołana przez klienta": "Cancelled by the customer",
 "Powiadomienia o rezerwacji na iPhonie działają po dodaniu aplikacji do ekranu głównego (Udostępnij → Do ekranu początkowego). Do tego czasu sprawdzaj status w „Moje rezerwacje”.": "On iPhone, booking notifications work after adding the app to the home screen (Share → Add to Home Screen). Until then, check the status in “My bookings”.",
 "Powiadomienia są zablokowane w ustawieniach przeglądarki – status rezerwacji sprawdzaj w „Moje rezerwacje”.": "Notifications are blocked in your browser settings – check the booking status in “My bookings”.",
 "Włącz powiadomienia o rezerwacjach.": "Turn on booking notifications.",
 "Dowiesz się od razu, gdy salon potwierdzi albo odwoła wizytę.": "You'll know right away when the salon confirms or cancels.",
 "Powiadomienia o rezerwacjach włączone.": "Booking notifications turned on.",
 "Zaloguj się, żeby zobaczyć swoje rezerwacje.": "Log in to see your bookings.",
 "Zalogowano jako": "Logged in as",
 "Moje rezerwacje": "My bookings",
 "Nie masz jeszcze rezerwacji. Wybierz termin z przyciskiem „Zarezerwuj”.": "No bookings yet. Pick a slot with the “Book” button.",
 "Brak nadchodzących wizyt.": "No upcoming visits.",
 "Wcześniejsze": "Earlier",
 "Rezerwacje usuwamy automatycznie 30 dni po terminie wizyty.": "Bookings are deleted automatically 30 days after the visit.",
 "Salon odpowie najpóźniej o {0}.": "The salon will reply by {0} at the latest.",
 "Zadzwoń do salonu": "Call the salon",
 "Odwołaj": "Cancel",
 "Jesteś zalogowany jako salon. Żeby zarezerwować wizytę jako klient, najpierw wyloguj się z panelu salonu.": "You are logged in as a salon. To book as a customer, log out of the salon panel first.",
 "Załóż konto klienta – wystarczy pseudonim i hasło. Nie podajesz telefonu ani e-maila.": "Create a customer account – just a nickname and password. No phone number or e-mail.",
 "Zaloguj się pseudonimem i hasłem.": "Log in with your nickname and password.",
 "Pseudonim": "Nickname",
 "Akceptuję zasady korzystania i informację o prywatności (na dole strony).": "I accept the terms of use and privacy information (at the bottom of the page).",
 "Załóż konto i dalej": "Create account and continue",
 "Zaloguj i dalej": "Log in and continue",
 "Pseudonim: 3–20 znaków (litery, cyfry, . _ -), musi być wolny. Hasło: min. 6 znaków. Zapamiętaj je – gdy je zapomnisz, napisz do nas, a nadamy nowe.": "Nickname: 3–20 characters (letters, digits, . _ -), must be free. Password: at least 6 characters. Remember it – if you forget it, write to us and we'll set a new one.",
 "Salon potwierdzi rezerwację w ciągu 30 minut (prośby z wieczoru i nocy – rano). Do tego czasu termin czeka na Ciebie.": "The salon will confirm within 30 minutes (evening and night requests – in the morning). Until then the slot is held for you.",
 "Wyślij prośbę o rezerwację": "Send booking request",
 "Rezerwujesz jako": "Booking as",
 "Prośba wysłana.": "Request sent.",
 "Asystent Minutek": "Minutek, the assistant",
 "Zakładając konto, akceptujesz zasady korzystania i informację o prywatności (na dole strony).": "By creating an account you accept the terms of use and privacy information (at the bottom of the page).",
 "Salon odpowie najpóźniej w 30 minut (wieczorem i w nocy – rano). Status zobaczysz w „Moje rezerwacje”.": "The salon will reply within 30 minutes (evening and night – in the morning). You'll see the status in “My bookings”.",
 "Gotowe": "Done",
 "Konto klienta": "Customer account",
 "Rezerwacja": "Booking",
 "Ten pseudonim jest zajęty, wybierz inny.": "This nickname is taken, choose another.",
 "Tego pseudonimu nie można użyć. Wybierz inny.": "This nickname can't be used. Choose another.",
 "Pseudonim: 3–20 znaków – litery, cyfry oraz . _ - (bez spacji).": "Nickname: 3–20 characters – letters, digits and . _ - (no spaces).",
 "Konto wymaga potwierdzenia, a aplikacja nie wysyła e-maili. Administrator musi wyłączyć opcję Confirm email w Supabase.": "The account needs confirmation, but the app sends no e-mails. The administrator must turn off Confirm email in Supabase.",
 "Nieprawidłowy pseudonim lub hasło.": "Wrong nickname or password.",
 "Nie udało się. Spróbuj ponownie.": "Something went wrong. Try again.",
 "Zaznacz akceptację zasad korzystania.": "Please accept the terms of use.",
 "Konto założone. Witaj, {0}!": "Account created. Welcome, {0}!",
 "Zalogowano jako {0}.": "Logged in as {0}.",
 "Możesz mieć naraz najwyżej 2 rezerwacje. Odwołaj jedną w „Moje rezerwacje”.": "You can have at most 2 bookings at a time. Cancel one in “My bookings”.",
 "Ktoś właśnie zajął ten termin. Wybierz inny.": "Someone has just taken this slot. Pick another.",
 "Na ten termin jest już za późno na rezerwację w aplikacji – zadzwoń do salonu.": "It's too late to book this slot in the app – call the salon.",
 "Ten salon nie przyjmuje teraz rezerwacji w aplikacji. Zadzwoń albo napisz SMS.": "This salon doesn't take bookings in the app right now. Call or text.",
 "Twoje konto nie może rezerwować. Skontaktuj się z salonem telefonicznie.": "Your account can't book. Please contact the salon by phone.",
 "Zaloguj się jako klient.": "Log in as a customer.",
 "Nie udało się wysłać prośby. Spróbuj ponownie.": "Couldn't send the request. Try again.",
 "Wylogowano.": "Logged out.",
 "Odwołać tę rezerwację? Salon dostanie powiadomienie.": "Cancel this booking? The salon will be notified.",
 "Rezerwacja odwołana.": "Booking cancelled.",
 "Tej wizyty nie można już odwołać w aplikacji – zadzwoń do salonu.": "This visit can no longer be cancelled in the app – call the salon.",
 "Nie udało się odwołać. Spróbuj ponownie.": "Couldn't cancel. Try again.",
 "Rezerwacje w aplikacji": "Bookings in the app",
 "Rezerwacje są włączone.": "Bookings are on.",
 "Przy Twoich terminach klienci widzą przycisk „Zarezerwuj”. Każdą prośbę potwierdzasz albo odrzucasz tutaj.": "Customers see a “Book” button next to your slots. You confirm or decline each request here.",
 "Rezerwacje są wyłączone.": "Bookings are off.",
 "Klienci mogą tylko dzwonić i pisać SMS. Po włączeniu mogą też wysłać prośbę o rezerwację w aplikacji – widzisz wtedy tylko ich pseudonim.": "Customers can only call and text. Once on, they can also send a booking request in the app – you only see their nickname.",
 "Włącz rezerwacje": "Turn on bookings",
 "Powiadomienia o nowych prośbach przychodzą na telefony z włączonymi przypomnieniami:": "New request notifications go to phones with reminders turned on:",
 "Lista rezerwacji jest niedostępna. Uruchom w Supabase plik supabase-rezerwacje.sql.": "The booking list is unavailable. Run supabase-rezerwacje.sql in Supabase.",
 "Nie ma jeszcze żadnych rezerwacji.": "No bookings yet.",
 "Czekają na Twoją odpowiedź": "Waiting for your reply",
 "Potwierdź": "Confirm",
 "odpowiedz do {0}": "reply by {0}",
 "Potwierdzone wizyty": "Confirmed visits",
 "Odwołaj wizytę": "Cancel visit",
 "Zmień termin": "Change time",
 "Historia": "History",
 "włączone": "on",
 "Więcej": "More",
 "Pomoc i kontakt": "Help and contact",
 "Lista wszystkich terminów": "List of all slots",
 "Rezerwacje i historia": "Bookings and history",
 "wolne terminy: {0}": "free slots: {0}",
 "Klient umówił się przez telefon? Wpisz go w kalendarzu przyciskiem „Dodaj wizytę”.": "Did a client book by phone? Add them in the calendar with “Add visit”.",
 "Pokaż więcej dni": "Show more days",
 "Logo i zdjęcia": "Logo and photos",
 "Kod QR i link": "QR code and link",
 "Zmieniasz ustawienia salonu": "Editing salon settings:",
 "Ustawienia salonu": "Salon settings",
 "Ustawienia": "Settings",
 "Klienci mogą wysłać prośbę o termin. Potwierdza ją salon.": "Customers can request a booking. The salon confirms it.",
 "Salon przyjmuje od ręki": "Salon takes walk-ins",
 "Włączone. Klienci widzą, że salon przyjmuje od ręki.": "On. Customers can see that the salon takes walk-ins.",
 "Włączone, ale salon nie ma godzin otwarcia w profilu, więc klienci go nie zobaczą.": "On, but the salon has no opening hours in its profile, so customers won't see it.",
 "Tak samo od poniedziałku do piątku": "Same Monday to Friday",
 "Godziny ustawione od poniedziałku do piątku.": "Hours set for Monday to Friday.",
 "Oznaczone jako zajęte": "Marked as taken",
 "Kalendarz i wizyty z telefonu": "Calendar and phone visits",
 "Zakładka „Kalendarz” pokazuje wizyty z aplikacji i te umówione telefonicznie. Gdy klient zadzwoni, dotknij „Dodaj wizytę” albo powiedz Minutkowi: „zapisz panią Kasię jutro o 17 na strzyżenie”. Wpisujesz samo imię, bez numeru telefonu. Widzisz je tylko Ty, a wpis znika 30 dni po wizycie. Zajęta godzina znika z wolnych terminów. Klient z telefonu nie dostaje powiadomień, więc o zmianie powiedz mu sam.": "The “Calendar” tab shows visits booked in the app and those arranged by phone. When a customer calls, tap “Add visit”. Enter only a first name, without a phone number. Only you can see it, and the entry disappears 30 days after the visit. The time disappears from your free slots. Phone customers do not get notifications, so tell them about changes yourself.",
 "wizyta: {0}": "visit: {0}",
 "telefon": "phone",
 "Dodaj wizytę": "Add visit",
 "Zmień wizytę": "Change visit",
 "Imię klienta": "Customer's first name",
 "Samo imię, bez numeru telefonu. Widzisz je tylko Ty.": "First name only, no phone number. Only you can see it.",
 "Czas": "Duration",
 "Zapisz wizytę": "Save visit",
 "Zapisz mimo to": "Save anyway",
 "Wizyta zapisana.": "Visit saved.",
 "Wizyta usunięta.": "Visit deleted.",
 "Nie udało się usunąć. Spróbuj ponownie.": "Couldn't delete. Try again.",
 "O tej porze masz inną wizytę albo zajęty termin. Wybierz inną godzinę albo zapisz mimo to.": "You have another visit or a booked slot at this time. Choose another time or save anyway.",
 "Ten dzień już minął. Wybierz późniejszy.": "This day has passed. Choose a later one.",
 "Podaj imię klienta, bez numeru telefonu.": "Enter the customer's first name, without a phone number.",
 "Masz zapisanych bardzo dużo wizyt. Usuń niepotrzebne.": "You have a lot of saved visits. Delete the ones you don't need.",
 "Tej wizyty już nie ma.": "This visit no longer exists.",
 "Usunąć wizytę: {0}, {1}? Jeśli ta godzina była wolnym terminem, wróci na listę.": "Delete the visit: {0}, {1}? If this time was a free slot, it will return to the list.",
 "Tę godzinę zajmuje wizyta z telefonu. Najpierw ją przesuń albo usuń.": "This time is taken by a phone visit. Move or delete it first.",
 "razem {0}": "{0} in total",
 "Twoja wizyta": "Your visit",
 "Zgody, jeśli chcesz": "Optional consents",
 "Wolne terminy, rezerwacje i wiadomości.": "Free slots, bookings and messages.",
 "Pomoc AI w asystencie Minutku": "AI help in the Minutek assistant",
 "Twoje zdania przeczyta Google (Gemini), bez numerów telefonu i e-maili. Od salonu także nazwy usług i ustawienia. Odpowiedź AI może być błędna.": "Google (Gemini) will read your sentences, without phone numbers and e-mails. For salons also service names and settings. AI answers may be wrong.",
 "Akceptuję wszystko": "Accept all",
 "Akceptuję wybrane": "Accept selected",
 "Akceptuję tylko zasady": "Accept the terms only",
 "Tego dnia nie masz wizyt.": "No visits on this day.",
 "wizyty: {0}": "visits: {0}",
 "Widok": "View",
 "Kalendarz": "Calendar",
 "Lista": "List",
 "Ile dni": "How many days",
 "Jeden dzień": "One day",
 "Kilka dni": "Several days",
 "brak wolnych godzin": "no free hours",
 "Opublikowane. Liczba dni: {0}.": "Published. Days: {0}.",
 "Cofnij": "Undo",
 "Dotknij dni, w których przyjmujesz. Będą wolne w godzinach otwarcia salonu.": "Tap the days you are available. They will be free during your opening hours.",
 "Najpierw ustaw godziny otwarcia w Profilu.": "First set your opening hours in Profile.",
 "Odznacz wszystkie": "Clear all",
 "Zaznacz najbliższe 14 dni": "Select the next 14 days",
 "Opublikuj zaznaczone dni ({0})": "Publish selected days ({0})",
 "Zaznacz dni w kalendarzu": "Select days in the calendar",
 "Brak godzin otwarcia tego dnia. Ustaw je w Profilu.": "No opening hours for this day. Set them in Profile.",
 "Tego dnia nie ma już wolnych godzin do dodania.": "No free hours left to add on this day.",
 "Cofnięte.": "Undone.",
 "Cofnięte. Zarezerwowane terminy zostały.": "Undone. Booked slots were kept.",
 "Klienci widzą salon w godzinach otwarcia, nawet bez wolnych terminów.": "Customers see your salon during opening hours, even without free slots.",
 "Włączone. Przyjmujesz od ręki.": "On. You accept walk-ins.",
 "Włączone. Ustaw jeszcze godziny otwarcia w Profilu.": "On. Please also set your opening hours in Profile.",
 "Wyłączone.": "Off.",
 "Wyślij prośbę": "Send request",
 "Zmień na {0}": "Change to {0}",
 "Wybierz inny dzień albo inną godzinę.": "Choose another day or time.",
 "Tego dnia salon jest nieczynny. Wybierz inny dzień.": "The salon is closed that day. Choose another day.",
 "Salon jest wtedy czynny {0}. Wybierz inną godzinę.": "The salon is open {0} that day. Choose another time.",
 "Prośba o zmianę na {0} wysłana. Do odpowiedzi salonu obowiązuje obecny termin.": "Request to change to {0} sent. Until the salon replies, the current time stands.",
 "Salon dostanie Twoją prośbę. Do jego odpowiedzi obowiązuje obecny termin.": "The salon will get your request. Until it replies, the current time stands.",
 "Prośba wysłana do salonu.": "Request sent to the salon.",
 "Nowy dzień": "New day",
 "Nowa godzina": "New time",
 "Zapisz nowy termin": "Save new time",
 "Przesuń mimo to": "Move anyway",
 "Klient od razu dostanie wiadomość z nowym terminem.": "The customer will get a message with the new time right away.",
 "O tej porze masz inną wizytę albo zajęty termin. Wybierz inną godzinę albo przesuń mimo to.": "You already have another visit or a taken slot then. Pick another time or move anyway.",
 "Ta godzina już minęła. Wybierz późniejszą.": "This time has already passed. Pick a later one.",
 "Podaj dzień i godzinę.": "Enter the day and time.",
 "Tej wizyty nie można już zmienić.": "This visit can no longer be changed.",
 "Termin zmieniony na {0}. Klient dostanie wiadomość.": "Moved to {0}. The customer will get a message.",
 "Nie udało się zmienić terminu. Spróbuj ponownie.": "Could not change the time. Please try again.",
 "Wróć na ekran główny": "Back to the home screen",
 "Zalogowany jest salon": "Signed in as a salon:",
 "To konto nie jest kontem klienta.": "This is not a customer account.",
 "Zaloguj się jako klient": "Sign in as a customer",
 "W tej przeglądarce zalogowany jest salon. Żeby wejść jako klient, wyloguj salon. Profil i terminy salonu zostaną bez zmian.": "A salon is signed in on this browser. Sign the salon out to continue as a customer. The salon's profile and slots will not change.",
 "Wyloguj salon i wejdź jako klient": "Sign the salon out and continue",
 "Brak potwierdzonych wizyt.": "No confirmed visits.",
 "Ostatnie 7 dni": "Last 7 days",
 "Rezerwacje w aplikacji włączone.": "In-app bookings turned on.",
 "Rezerwacje w aplikacji wyłączone. Oczekujące prośby możesz jeszcze potwierdzić.": "In-app bookings turned off. You can still confirm pending requests.",
 "Nie udało się zapisać. Najpierw uruchom w Supabase plik supabase-rezerwacje.sql.": "Couldn't save. First run supabase-rezerwacje.sql in Supabase.",
 "Rezerwacja potwierdzona. Klient dostanie powiadomienie.": "Booking confirmed. The customer will be notified.",
 "Prośba odrzucona. Termin wrócił na listę.": "Request declined. The slot is back on the list.",
 "Ta prośba jest już nieaktualna.": "This request is no longer current.",
 "Nie udało się zapisać odpowiedzi. Spróbuj ponownie.": "Couldn't save your reply. Try again.",
 "Odwołać tę wizytę? Klient dostanie powiadomienie, a termin wróci na listę (możesz go potem usunąć).": "Cancel this visit? The customer will be notified and the slot goes back on the list (you can delete it afterwards).",
 "Wizyta odwołana.": "Visit cancelled.",
 "Ten termin ma rezerwację klienta {0}. Klient dostanie powiadomienie o odwołaniu. Kontynuować?": "This slot is booked by {0}. The customer will be notified of the cancellation. Continue?",
 "Zarezerwuj": "Book",
 "Rezerwacje": "Bookings",
 "rezerwacja: {0}": "booked: {0}",
 "Szukam terminu": "Looking for an appointment",
 "Gdy nie widzisz pasującego terminu, dotknij „Szukam terminu” i napisz, czego potrzebujesz, np. „strzyżenie męskie”. Wybierz „Pilne” (dziś lub jutro, o dowolnej porze), „Konkretny dzień” (dzień i pora) albo „Elastycznie” (w ciągu 3 dni, tygodnia lub 2 tygodni, wybrane dni tygodnia i pory). Salony z tej branży dostaną powiadomienie i mogą zaproponować godzinę – zobaczysz ją w „Moje rezerwacje” (z powiadomieniem na telefon, jeśli je włączysz). Pasuje? Dotknij „Przyjmuję” – salon dostanie powiadomienie, a inne salony przestaną widzieć prośbę. Jeśli salon przyjmuje rezerwacje w aplikacji, wizyta od razu pojawi się w „Moje rezerwacje” – z czatem, przypomnieniem i możliwością odwołania (obowiązuje ten sam limit co przy zwykłych rezerwacjach: 2 w jednej branży, 4 łącznie). Możesz też po prostu zadzwonić. Potrzebne jest konto (pseudonim i hasło); salony widzą tylko pseudonim. Naraz możesz mieć 2 prośby w jednej branży (4 łącznie); każda wygasa po ostatnim dniu zakresu. Przy przycisku jest też krótki film „Zobacz, jak to działa”.": "If you can't find a suitable slot, tap “Looking for an appointment” and write what you need, e.g. “men's haircut”. Choose “Urgent” (today or tomorrow, any time), “Specific day” (a day and time of day) or “Flexible” (within 3 days, a week or 2 weeks, on chosen weekdays and times of day). Salons in that category get a notification and can suggest a time – you will see it in “My bookings” (with a phone notification if you turn them on). Does it suit you? Tap “I accept” – the salon is notified and other salons no longer see the request. If the salon takes bookings in the app, the visit appears in “My bookings” straight away – with chat, a reminder and the option to cancel (the same limit as for regular bookings applies: 2 in one category, 4 in total). You can also simply call. You need an account (nickname and password); salons only see your nickname. You can have 2 requests in one category at a time (4 in total); each expires after the last day of its range. Next to the button there is also a short “See how it works” video.",
 "Klienci szukają terminu": "Clients looking for an appointment",
 "W zakładce „Klienci szukają” widzisz prośby klientów z Twojej branży, np. „hybryda, jutro rano”. Pilne prośby są na górze (filtr „Pilne”), prośby poza Twoimi godzinami otwarcia – na dole (o nich nie dostajesz powiadomień). Jeśli masz wolne miejsce, wybierz dzień i godzinę z zakresu klienta i dotknij „Wyślij propozycję” – klient dostanie powiadomienie i może ją przyjąć w aplikacji („Przyjmuję”) albo zadzwonić. Gdy przyjmie, dostaniesz powiadomienie. Jeśli masz włączone rezerwacje w aplikacji, wizyta od razu trafia do „Kalendarza” jako potwierdzona – z czatem i możliwością odwołania. Jeśli nie, klient zadzwoni, a prośba zostanie na liście z dopiskiem „przyjęta”. Widzisz tylko pseudonim klienta. O nowych prośbach powiadamiamy, gdy powiadomienia są włączone (8:00–21:00).": "In the “Clients looking” tab you see requests from clients in your category, e.g. “gel nails, tomorrow morning”. Urgent requests are at the top (“Urgent” filter), requests outside your opening hours at the bottom (you get no notifications about them). If you have a free spot, choose a day and time within the client's range and tap “Send suggestion” – the client gets a notification and can accept it in the app (“I accept”) or call you. When they accept, you get a notification. If you take bookings in the app, the visit goes straight to the “Bookings” tab as confirmed – with chat and the option to cancel. If not, the client will call, and the request stays on the list marked “accepted”. You only see the client's nickname. When notifications are on, we notify you about new requests (8:00–21:00).",
 "Przymierzalnia": "Try-on",
 "Na stronach „Fryzjer” i „Uroda”, na dole listy, jest kafelek przymierzalni. W kamerze telefonu sprawdzisz kolor szminki, cieni, różu i lakieru do paznokci, a u fryzjera – kolor włosów, brodę i wąsy. Możesz też wybrać zdjęcie z galerii; obraz sam kadruje się do twarzy albo dłoni. To podgląd poglądowy: prawdziwy kolor zależy od kosmetyku, światła i cery. Obraz jest przetwarzany tylko na Twoim telefonie – nie wysyłamy go ani nie zapisujemy. Przy pierwszym użyciu telefon pobiera program rozpoznający twarz i dłonie (ok. 15–30 MB), dlatego najlepiej użyć Wi-Fi.": "On the “Hairdresser” and “Beauty” pages, at the bottom of the list, there is a try-on tile. Use your phone camera to check lipstick, eyeshadow, blush and nail polish colours, and at the hairdresser – hair colour, beard and moustache. You can also pick a photo from your gallery; the image frames itself to your face or hands. It is only a preview: the real colour depends on the product, light and skin. The image is processed only on your phone – we do not send or store it. On first use your phone downloads the face and hand recognition program (about 15–30 MB), so Wi-Fi is best.",
 "Gdy nie ma wolnych terminów": "When there are no free slots",
 "Jeśli w danej chwili żaden salon nie ma wolnego terminu, pod przyciskiem „Szukam terminu” zobaczysz listę salonów z godzinami otwarcia i przyciskiem „Zadzwoń”: najpierw te otwarte teraz, potem te, które otwierają się najwcześniej. Wystarczy zapytać, czy znajdą dla Ciebie miejsce.": "If no salon has a free slot right now, below the “Looking for an appointment” button you will see a list of salons with their opening hours and a “Call” button: first those open now, then those opening soonest. Just ask whether they can fit you in.",
 "Film: jak działa „Szukam terminu”": "Video: how “Looking for an appointment” works",
 "Kotek Minutek – dotknij, podskoczy": "Minutek the cat – tap to make him jump",
 "Cześć, tu Minutek!": "Hi, I’m Minutek!",
 "Włącz dzwonek 🔔, a dam Ci znać o wolnym terminie.": "Turn on the bell 🔔 and I’ll tell you about free slots.",
 "Kasia znalazła termin jednym dotknięciem": "Kasia found an appointment with one tap",
 "Zobacz, jak działa „Szukam terminu”": "See how “Looking for an appointment” works",
 "Rezerwacja w aplikacji": "Booking in the app",
 "Jeśli salon ma włączone rezerwacje, przy terminie jest przycisk „Zarezerwuj”. Przy „Wolnych godzinach” wybierasz usługę z cennika salonu i godzinę rozpoczęcia. Zakładasz konto z pseudonimem i hasłem (bez telefonu i e-maila) i wysyłasz prośbę. Salon odpowiada zwykle w 30 minut (prośby z wieczoru – rano); status widzisz w „Moje rezerwacje”, a po włączeniu powiadomień dostajesz informację na telefon. Naraz możesz mieć najwyżej 2 rezerwacje w jednej branży (np. u fryzjera), 4 łącznie, i w każdej chwili je odwołać.": "If the salon has bookings on, slots show a “Book” button. For “Free hours” you pick a service from the salon's price list and a start time. You create an account with a nickname and password (no phone or e-mail) and send a request. The salon usually replies within 30 minutes (evening requests – in the morning); you see the status in “My bookings”, and with notifications on you get a message on your phone. You can have at most 2 bookings in one category (e.g. hairdresser), 4 in total, and cancel them anytime.",
 "W „Więcej” → „Rezerwacje w aplikacji” włączasz przyjmowanie rezerwacji. Prośby do potwierdzenia widzisz na górze „Kalendarza”. Klient wysyła prośbę (widzisz tylko jego pseudonim), a termin od razu znika z listy. Przy „Wolnych godzinach” klient wybiera usługę z Twojego cennika i godzinę – zajęty jest tylko ten kawałek, reszta zostaje wolna, a po odrzuceniu lub odwołaniu czas wraca do okienka. Potwierdź albo odrzuć ją w ciągu 30 minut – inaczej wygaśnie i termin wróci na listę (prośby z wieczoru i nocy czekają do rana). Powiadomienia o nowych prośbach przychodzą na telefon, gdy powiadomienia są włączone (dzwonek u góry ekranu). Inny dzień lub godzinę ustawisz przyciskiem „Zmień termin”, a klient dostanie wiadomość. Gdy odwołasz wizytę albo zwolnisz lub usuniesz zarezerwowany termin, klient dostanie powiadomienie. Klient może mieć naraz najwyżej 2 rezerwacje w jednej branży (4 łącznie) – dotyczy to także wizyt z „Klienci szukają”.": "In the “Bookings” tab you turn on in-app bookings. A customer sends a request (you only see their nickname) and the slot disappears from the list right away. For “Free hours” the customer picks a service from your price list and a time – only that part is taken, the rest stays free, and after a decline or cancellation the time returns to the window. Confirm or decline within 30 minutes – otherwise it expires and the slot returns to the list (evening and night requests wait until morning). New request notifications arrive on your phone when notifications are on (bell at the top of the screen). Use “Change time” to set another day or time and the customer will get a message. If you cancel a visit or free or delete a booked slot, the customer is notified. A client can have at most 2 bookings in one category at a time (4 in total) – this also covers visits from “Clients looking”.",
 "Kosmetyka, paznokcie, brwi i rzęsy. Zadzwoń do salonu i płać na miejscu.": "Beautician, nails, brows and lashes. Call the salon and pay on site.",
 "Fryzjer i barber: strzyżenie, koloryzacja, broda. Zadzwoń do salonu i płać na miejscu.": "Hairdresser and barber: haircuts, colouring, beard. Call the salon and pay on site.",
 "Radomsko i okolice": "Radomsko and nearby",
 "brak terminów": "no slots",
 "Wszystkie usługi": "All services",
 "Przymierz makijaż i paznokcie": "Try on make-up and nails",
 "Przymierz kolor włosów i brodę": "Try on hair colour and beard",
 "Sprawdź nowy kolor włosów, brodę albo wąsy w kamerze telefonu": "Check a new hair colour, beard or moustache in your phone camera",
 "Sprawdź kolor szminki i lakieru w kamerze telefonu": "Check lipstick and nail polish colours in your phone camera",
 "wolne terminy": "free slots",
 "Strzyżenie, koloryzacja, upięcia. Zadzwoń do salonu i płać na miejscu.": "Haircuts, colouring, styling. Call the salon and pay on site.",
 "Strzyżenie męskie i broda. Zadzwoń do barbera i płać na miejscu.": "Men's haircuts and beard. Call the barber and pay on site.",
 "Zabiegi na twarz i ciało. Zadzwoń do gabinetu i płać na miejscu.": "Face and body treatments. Call the salon and pay on site.",
 "Manicure i pedicure. Zadzwoń do salonu i płać na miejscu.": "Manicure and pedicure. Call the salon and pay on site.",
 "Stylizacja brwi i rzęs. Zadzwoń do salonu i płać na miejscu.": "Brow and lash styling. Call the salon and pay on site.",
 "Masaż relaksacyjny, leczniczy i sportowy. Zadzwoń do gabinetu i płać na miejscu.": "Relaxing, therapeutic and sports massage. Call and pay on site.",
 "Wolne wizyty u dentysty. Zadzwoń do gabinetu i umów się.": "Free dentist appointments. Call the practice to book.",
 "Pozostałe usługi. Zadzwoń do salonu i płać na miejscu.": "Other services. Call the salon and pay on site.",
 "Strony usług": "Service pages",
 "Na stronie głównej wybierz kafelek, np. „Masaż” – zobaczysz tylko gabinety masażu i ich wolne terminy. Każda usługa ma swój adres, np. radomskolastminute.pl/#masaz. „← Wszystkie usługi” wraca do strony głównej.": "On the home page choose a tile, e.g. “Massage” – you will see only massage salons and their free slots. Each service has its own address, e.g. radomskolastminute.pl/#masaz. “← All services” takes you back to the home page.",
 "Strona Twojej branży": "Your service page",
 "Każda usługa ma w aplikacji swoją stronę, np. radomskolastminute.pl/#masaz – klienci widzą tam tylko salony tej branży. Twój salon pojawia się na stronach usług zaznaczonych w „Więcej” → „Profil salonu” → „Dane salonu”.": "Each service has its own page in the app, e.g. radomskolastminute.pl/#masaz – customers see only salons of that kind there. Your salon appears on the pages of the services ticked in “Profile” → “Type of services”.",
 "Wróć do terminów": "Back to appointments",
 "Jak korzystać z aplikacji": "How to use the app",
 "Jak korzystać z aplikacji – dla salonów": "How to use the app – for salons",
 "Powiadamiaj o wolnych terminach": "Notify me about free appointments",
 "Powiadomienia włączone": "Notifications on",
 "Włącz": "Turn on",
 "Powiadomienia włączone.": "Notifications turned on.",
 "Na iPhonie najpierw dodaj aplikację do ekranu początkowego – zobacz Pomoc.": "On iPhone, first add the app to your home screen – see Help.",
 "Powiadomienia są zablokowane w ustawieniach przeglądarki – zobacz Pomoc.": "Notifications are blocked in your browser settings – see Help.",
 "Widoczność dla klientów:": "Visibility to customers:",
 "PUBLICZNY – widzą go wszyscy": "PUBLIC – everyone can see it",
 "UKRYTY – tylko przez link / QR": "HIDDEN – only via link / QR",
 "Zgoda na ukrycie:": "Permission to hide:",
 "NADANA – salon może sam wybrać": "GRANTED – the salon can choose",
 "BRAK – salon nie może się ukryć": "NONE – the salon cannot hide",
 "Nadaj zgodę na ukrycie": "Grant permission to hide",
 "Odbierz zgodę na ukrycie": "Withdraw permission to hide",
 "Twój salon jest publiczny – widzą go wszyscy klienci aplikacji na wspólnej liście.": "Your salon is public – all app customers can see it on the shared list.",
 "Twój salon jest ukryty – widzą go tylko klienci z Twoim linkiem lub kodem QR.": "Your salon is hidden – only customers with your link or QR code can see it.",
 "Ten link prowadzi prosto do Twojego salonu: klient, który go otworzy albo zeskanuje kod, zobaczy od razu Twoje wolne terminy.": "This link leads straight to your salon: customers who open it or scan the code see your free appointments right away.",
 "Tryb „Tylko dla moich klientów”:": "“Only for my customers” mode:",
 "dozwolony, salon ukryty": "allowed, salon hidden",
 "dozwolony, salon publiczny": "allowed, salon public",
 "niedostępny (salon publiczny)": "not available (salon public)",
 "Zezwól na tryb „Tylko dla moich klientów”": "Allow “Only for my customers” mode",
 "Cofnij zgodę": "Withdraw permission",
 "Zezwolić temu salonowi na ukrycie się ze wspólnej listy? Zrób to tylko na wyraźną prośbę salonu.": "Allow this salon to hide from the shared list? Only do this at the salon's explicit request.",
 "Cofnąć zgodę? Salon od razu wróci na wspólną listę.": "Withdraw permission? The salon will return to the shared list immediately.",
 "Zgoda nadana. Salon może teraz wybrać „Tylko dla moich klientów” w swoim profilu.": "Permission granted. The salon can now choose “Only for my customers” in its profile.",
 "Zgoda cofnięta. Salon jest publiczny.": "Permission withdrawn. The salon is public.",
 "Kontakt od klientów przez aplikację": "Customer contacts through the app",
 "Twój salon w aplikacji": "Your salon in the app",
 "Wyświetlenia": "Views",
 "Razem kontakt": "Total contacts",
 "Wyświetlenia: ile razy karta Twojego salonu pojawiła się na ekranie klienta (raz na wejście do aplikacji). Zadzwoń i SMS: ile razy klienci kliknęli te przyciski przy Twoim salonie.": "Views: how many times your salon's card appeared on a customer's screen (once per app visit). Call and Text: how many times customers tapped these buttons at your salon.",
 "W „Kalendarzu” → „Lista wszystkich terminów” widzisz, ile razy klienci zobaczyli Twój salon i ile razy kliknęli „Zadzwoń” albo „SMS” – dziś, w 7 i w 30 dni. W układzie uproszczonym: „Więcej” → „Statystyki”. Pierwszego dnia miesiąca dostajesz powiadomienie z podsumowaniem poprzedniego miesiąca.": "In “My appointments” you can see how many times customers saw your salon and tapped “Call” or “Text” – today, in 7 and in 30 days. On the first day of each month you get a notification summing up the previous month.",
 "Ile razy klienci kliknęli przy Twoim salonie przycisk „Zadzwoń” albo „SMS”.": "How many times customers tapped “Call” or “Text” at your salon.",
 "7 dni": "7 days",
 "30 dni": "30 days",
 "Razem": "Total",
 "Jeden klient liczy się raz na jedną wizytę w aplikacji. Nie wiemy, czy rozmowa lub wiadomość doszła do skutku.": "Each customer is counted once per visit to the app. We don't know whether the call or message actually happened.",
 "Otwórz stronę salonu:": "Open the salon page:",
 "Wolne terminy": "Free appointments",
 "Zadzwoń do salonu i umów wizytę. Płacisz na miejscu.": "Call the salon to book. You pay on site.",
 "Nie znaleziono salonu z tego linku. Mógł zmienić adres albo jeszcze nie został zatwierdzony.": "No salon found for this link. It may have changed or is not approved yet.",
 "Pokaż wszystkie salony": "Show all salons",
 "Brak wolnych terminów w najbliższych dniach. Zadzwoń do salonu, żeby zapytać o wizytę.": "No free appointments in the coming days. Call the salon to ask about a visit.",
 "Twój link i kod QR dla klientów": "Your link and QR code for customers",
 "Klient, który wejdzie przez ten link albo zeskanuje kod, zobaczy tylko Twój salon i Twoje wolne terminy.": "Customers who open this link or scan the code will see only your salon and your free appointments.",
 "Kopiuj link": "Copy link",
 "Udostępnij": "Share",
 "Etykieta z kodem QR do druku": "Printable QR code label",
 "Zobacz też inne salony": "See other salons too",
 "Zobacz, jak to działa": "See how it works",
 "Napisz, czego szukasz, a salony zaproponują godzinę": "Write what you need and salons will suggest a time",
 "Odtwórz film o aplikacji dla salonów": "Play the video about the app for salons",
 "Odwołana wizyta? Wpisz wolny termin w 30 sekund – klienci z okolicy od razu go zobaczą. Za darmo, bez prowizji.": "Cancelled appointment? Add a free slot in 30 seconds – local clients see it straight away. Free, no commission.",
 "Sprawdzam zabezpieczenie…": "Security check…",
 "Zakładam konto…": "Creating account…",
 "Loguję…": "Logging in…",
 "Wczytuję salon…": "Loading salon…",
 "Trwa: {0} s": "In progress: {0} s",
 "to normalne przy słabszym internecie, nie zamykaj aplikacji.": "this is normal on a slower connection, don't close the app.",
 "Link do mapy musi zaczynać się od https://": "The map link must start with https://",
 "Masz już 300 przyszłych terminów – to maksimum. Usuń stare albo zajęte terminy.": "You already have 300 upcoming slots – that is the maximum. Delete old or booked slots.",
 "Któreś pole jest za długie albo ma zły format. Skróć tekst i spróbuj ponownie.": "One of the fields is too long or has a wrong format. Shorten the text and try again.",
 "Opublikowany": "Published",
 "Twoje terminy – {0}": "Your slots – {0}",
 "Termin {0}–{1} został opublikowany. Klienci już go widzą.": "Slot {0}–{1} has been published. Clients can see it now.",
 "Na ten dzień nie masz jeszcze terminów.": "You have no slots on this day yet.",
 "Wszystkie moje terminy": "All my slots",
 "Możesz też napisać e-mail (bez logowania):": "You can also send an e-mail (no login needed):",
 "liczba w kółku = wolne terminy tego dnia": "number in the circle = free slots that day",
 "Liczba w kółku w rogu dnia to Twoje wolne terminy. Dni zamknięte klienci widzą jako nieczynne.": "The number in the circle in the corner of a day is your free slots. Clients see closed days as closed.",
 "Przesuń wyżej": "Move up",
 "Przesuń niżej": "Move down",
 "Edycja usługi:": "Editing service:",
 "Usługa zmieniona. Opublikowane terminy zostają bez zmian.": "Service changed. Published slots stay unchanged.",
 "Kolejność zmieniona.": "Order changed.",
 "Szkice salonów": "Salon drafts",
 "Przygotuj profil salonu przed wizytą: dane, opis, cennik, zdjęcia, podgląd i etykieta WZÓR.": "Prepare a salon profile before your visit: details, description, price list, photos, preview and a SAMPLE label.",
 "Nowy szkic salonu": "New salon draft",
 "Szkic widzisz tylko Ty. Po rejestracji salonu przenosisz go w zakładce „Do zatwierdzenia” przyciskiem „Przenieś szkic”. Zdjęcia i opisy z cudzej strony lub Facebooka przenoś dopiero za zgodą właściciela. Nieużyte szkice znikają po 60 dniach.": "Only you can see drafts. After the salon registers, move the draft in the “Pending” tab with “Move draft”. Move photos and texts from someone else's website or Facebook only with the owner's consent. Unused drafts disappear after 60 days.",
 "Nie masz jeszcze szkiców.": "You have no drafts yet.",
 "bez nazwy": "no name",
 "zdjęć:": "photos:",
 "zmieniono": "changed",
 "Podgląd": "Preview",
 "Etykieta WZÓR:": "SAMPLE label:",
 "Edycja szkicu": "Edit draft",
 "Branża": "Branch",
 "Opis salonu": "Salon description",
 "Cennik – każda usługa w osobnej linii, cena na końcu": "Price list – one service per line, price at the end",
 "np. Strzyżenie damskie 80": "e.g. Women's haircut 80",
 "Zdjęcia salonu (do 6)": "Salon photos (up to 6)",
 "Wgrywam…": "Uploading…",
 "Zapisz szkic": "Save draft",
 "Wróć do listy": "Back to list",
 "Tak klienci zobaczą ten salon na liście. Termin jest przykładowy.": "This is how clients will see the salon in the list. The slot is an example.",
 "Nie udało się pokazać podglądu.": "Could not show the preview.",
 "Cennik": "Price list",
 "Szkic zapisany.": "Draft saved.",
 "Przenieść szkic „{0}” do salonu „{1}”? Do profilu salonu trafią: opis, adres, telefon, branża, godziny, cennik i zdjęcia (nazwa salonu się nie zmieni).": "Move draft “{0}” to salon “{1}”? The salon profile will get the description, address, phone, branch, hours, price list and photos (the salon name stays).",
 "Przenoszę szkic…": "Moving draft…",
 "Szkic przeniesiony. Sprawdź profil i zatwierdź salon.": "Draft moved. Check the profile and approve the salon.",
 "Nie udało się przenieść szkicu.": "Could not move the draft.",
 "Szkic:": "Draft:",
 "Przenieś szkic": "Move draft",
 "Usunąć szkic „{0}” razem ze zdjęciami?": "Delete draft “{0}” with its photos?",
 "Szkic usunięty.": "Draft deleted.",
 "Strzyżenie": "Haircut",
 "Etykieta QR do druku:": "Printable QR label:",
 "PDF biała": "PDF white",
 "PDF fioletowa": "PDF purple",
 "Ten salon nie ma jeszcze adresu (linku). Poproś go o zapisanie profilu.": "This salon has no link yet. Ask it to save its profile.",
 "Komunikaty": "Announcements",
 "Komunikat od Last Minute Radomsko": "Message from Last Minute Radomsko",
 "Zamknij komunikat": "Close message",
 "Salon:": "Salon:",
 "Klient:": "Client:",
 "Wszyscy – salony i klienci": "Everyone – salons and clients",
 "wszystkie": "all",
 "Klienci (także bez konta)": "Clients (including without an account)",
 "Tytuł": "Title",
 "np. Przerwa techniczna w niedzielę": "e.g. Maintenance break on Sunday",
 "Treść": "Message",
 "Do kogo?": "Who to?", "Obszar": "Area", "Wszystkie obszary": "All areas",
 "Wszyscy – salony i klienci (także bez konta)": "Everyone – salons and clients (including without an account)",
 "Salony – możesz wybrać branże": "Salons – you can choose branches",
 "Jeden salon": "One salon",
 "Jeden klient": "One client",
 "Branże (nic nie zaznaczone = wszystkie salony):": "Branches (none ticked = all salons):",
 "— wybierz salon —": "— choose a salon —",
 "Pseudonim klienta": "Client nickname",
 "Ważny do (opcjonalnie)": "Valid until (optional)",
 "Komunikat pokaże się jako ramka na górze aplikacji przy najbliższym otwarciu, a osoby z włączonymi powiadomieniami dostaną go na telefon (między 8:00 a 21:00). Wysyłaj rzadko i tylko w sprawach aplikacji – bez reklam, inaczej ludzie wyłączą powiadomienia.": "The message appears as a box at the top of the app next time it is opened, and people with notifications on get it on their phone (8:00–21:00). Send rarely and only about the app – no ads, or people will turn notifications off.",
 "Wyślij komunikat": "Send message",
 "Wysłane komunikaty": "Sent messages",
 "Nie wysłano jeszcze żadnego komunikatu.": "No messages sent yet.",
 "Zamknęło (przeczytało): {0}": "Closed (read): {0}",
 "powiadomienia wysłane": "notifications sent",
 "powiadomienia czekają (wysyłka 8:00–21:00)": "notifications waiting (sent 8:00–21:00)",
 "wygasł": "expired",
 "ważny do {0}": "valid until {0}",
 "Wpisz tytuł i treść komunikatu.": "Enter a title and message.",
 "Wybierz salon.": "Choose a salon.",
 "Wpisz pseudonim klienta.": "Enter the client's nickname.",
 "Wysłać komunikat „{0}”? Odbiorcy: {1}.": "Send the message “{0}”? Recipients: {1}.",
 "Komunikat wysłany.": "Message sent.",
 "Nie ma klienta o takim pseudonimie.": "There is no client with this nickname.",
 "Nie znaleziono tego salonu.": "Salon not found.",
 "Tytuł do 80 znaków, treść do 600 znaków.": "Title up to 80 characters, message up to 600.",
 "Wybierz odbiorców.": "Choose recipients.",
 "Usunąć ten komunikat? Zniknie też u osób, które go jeszcze nie zamknęły.": "Delete this message? It will also disappear for people who have not closed it yet.",
 "Komunikat usunięty.": "Message deleted.",
 "Wiadomość do wszystkich, do salonów wybranych branż, do klientów (także bez konta) albo do jednego salonu lub klienta.": "A message to everyone, to salons of chosen branches, to clients (including without an account) or to one salon or client.",
 "Przyjmuje od ręki": "Walk-ins welcome",
 "Zadzwoń, żeby mieć pewność, że jest wolne miejsce.": "Call to make sure there is a free spot.",
 "Ten salon nie przyjmuje teraz rezerwacji w aplikacji. Zadzwoń do salonu.": "This salon doesn't take bookings in the app right now. Call the salon.",
 "SMS-y od klientów:": "Texts from customers:",
 "WYŁĄCZONE – tylko telefon": "OFF – calls only",
 "WŁĄCZONE": "ON",
 "Włącz SMS-y": "Turn texts on",
 "Wyłącz SMS-y": "Turn texts off",
 "SMS-y wyłączone. Klienci widzą przy tym salonie tylko „Zadzwoń”.": "Texts are off. Customers only see “Call” for this salon.",
 "SMS-y włączone. Klienci znowu widzą przycisk „SMS”.": "Texts are on. Customers see the “SMS” button again.",
 "Najpierw uruchom w Supabase plik supabase-sms-wylacznik.sql.": "First run supabase-sms-wylacznik.sql in Supabase.",
 "Wyłączyć SMS-y do salonu {0}? Klienci będą mogli do niego tylko zadzwonić.": "Turn off texts to {0}? Customers will only be able to call.",
 "Zadzwoń lub napisz SMS, żeby mieć pewność, że jest wolne miejsce.": "Call or text to make sure there is a free spot.",
 "zadzwoń, żeby mieć pewność, że jest wolne miejsce.": "call to make sure there is a free spot.",
 "Dzień dobry, czy znajdzie się dziś wolne miejsce? Piszę z aplikacji Last Minute Radomsko.": "Hello, do you have a free spot today? I'm writing from the Last Minute Radomsko app.",
 "Dzień dobry, czy znajdzie się wolne miejsce w dniu {0}? Piszę z aplikacji Last Minute Radomsko.": "Hello, do you have a free spot on {0}? I'm writing from the Last Minute Radomsko app.",
 "Klienci bez zapisów": "Walk-in clients",
 "Przyjmuję klientów od ręki": "I accept walk-in clients",
 "Zaznacz, jeśli zwykle masz wolne miejsca i nie chcesz dodawać terminów. W dni otwarcia pokażemy Twój salon na liście z godzinami otwarcia i dopiskiem „Przyjmuje od ręki – zadzwoń lub napisz SMS, żeby mieć pewność”. Terminy możesz dalej dodawać.": "Tick this if you usually have free spots and don't want to add slots. On opening days your salon will be listed with its opening hours and the note “Walk-ins welcome – call or text to make sure”. You can still add slots.",
 "Naklej ją przy wejściu albo przy kasie. Klient zeskanuje kod telefonem i od razu zobaczy Twoje wolne terminy.": "Stick it by the entrance or the till. Clients scan the code with their phone and see your free slots straight away.",
 "Podgląd etykiety": "Label preview",
 "Tło etykiety:": "Label background:",
 "Białe": "White",
 "Fioletowe": "Purple",
 "Pobierz PDF – 4 na A4": "Download PDF – 4 labels on A4",
 "Pobierz obrazek PNG": "Download PNG image",
 "Drukuj w skali 100% (rzeczywisty rozmiar) i tnij po znacznikach. Etykieta ma 9,2 × 13,2 cm.": "Print at 100% scale (actual size) and cut along the marks. The label is 9.2 × 13.2 cm.",
 "Przygotowuję etykietę…": "Preparing the label…",
 "Link skopiowany.": "Link copied.",
 "Link zacznie działać po zatwierdzeniu salonu.": "The link will work once your salon is approved.",
 "Widoczność salonu": "Salon visibility",
 "Publiczny": "Public",
 "Salon jest na wspólnej liście w aplikacji i pod Twoim linkiem.": "Your salon is on the shared list in the app and under your link.",
 "Tylko dla moich klientów": "Only for my customers",
 "Salonu nie ma na wspólnej liście. Widzą go tylko osoby z Twoim linkiem lub kodem QR.": "Your salon is not on the shared list. Only people with your link or QR code can see it.",
 "Zapisano: salon jest publiczny.": "Saved: your salon is public.",
 "Zapisano: salon widoczny tylko przez Twój link.": "Saved: your salon is visible only through your link.",
 "Nie udało się zapisać widoczności.": "Could not save visibility.",
 "Zeskanuj telefonem": "Scan with your phone",
 "ukryty": "hidden",
 "Nie udało się przygotować kodu QR.": "Could not prepare the QR code.",
 "Włącz poranne podsumowanie: nowe salony, zgłoszenia i salony do przypomnienia.": "Turn on the morning summary: new salons, reports and salons to remind.",
 "Aktywność": "Activity",
 "Aktywność salonów": "Salon activity",
 "Kiedy salony ostatnio zmieniały terminy. Salonom bez przypomnień na telefonie możesz wysłać SMS.": "When salons last changed their appointments. You can text salons that have no reminders on their phone.",
 "Brak zatwierdzonych salonów.": "No approved salons.",
 "bez zmian od {0} dni": "no changes for {0} days",
 "aktywny": "active",
 "Ostatnia zmiana terminów:": "Last appointment change:",
 "dziś": "today",
 "{0} dni temu": "{0} days ago",
 "Wolne terminy w ofercie:": "Free appointments listed:",
 "Przypomnienia na telefonie:": "Phone reminders:",
 "włączone ({0})": "on ({0})",
 "wyłączone": "off",
 "Wysłane przypomnienia: {0} z 3, ostatnie {1}.": "Reminders sent: {0} of 3, last on {1}.",
 "Automatyczne przypomnienia wstrzymane po 3 próbach. Zadzwoń albo wyślij SMS.": "Automatic reminders paused after 3 attempts. Call or send a text.",
 "Ten salon nie dostaje przypomnień na telefon. Możesz wysłać SMS.": "This salon gets no phone reminders. You can send a text.",
 "Wyślij SMS": "Send a text",
 "Dzień dobry, tu Last Minute Radomsko. Przypominamy o dodaniu wolnych terminów w aplikacji – klienci szukają wizyt last minute. Wystarczy minuta: {0}": "Hello, this is Last Minute Radomsko. A reminder to add your free appointments in the app – customers are looking for last-minute visits. It takes a minute: {0}",
 "Dane o aktywności są niedostępne. Uruchom w Supabase plik supabase-przypomnienia.sql.": "Activity data is unavailable. Run supabase-przypomnienia.sql in Supabase.",
 "Przypomnienia są włączone.": "Reminders are on.",
 "Jeśli przez 3 dni nie zmienisz terminów, przypomnimy Ci o tym na tym telefonie.": "If you don't change your appointments for 3 days, we'll remind you on this phone.",
 "Włącz przypomnienia.": "Turn on reminders.",
 "Gdy przez 3 dni nie zmienisz terminów, przypomnimy Ci na telefonie o dodaniu wolnych miejsc. Najwyżej raz na 3 dni.": "If you don't change your appointments for 3 days, we'll remind you on your phone to add free slots. At most once every 3 days.",
 "Włącz przypomnienia": "Turn on reminders",
 "Przypomnienia na iPhonie działają po dodaniu aplikacji do ekranu głównego: w Safari kliknij „Udostępnij”, potem „Do ekranu początkowego”, otwórz aplikację z nowej ikony i włącz przypomnienia tutaj.": "On iPhone, reminders work after adding the app to the home screen: in Safari tap “Share”, then “Add to Home Screen”, open the app from the new icon and turn on reminders here.",
 "Powiadomienia są zablokowane w ustawieniach przeglądarki. Odblokuj je, żeby dostawać przypomnienia.": "Notifications are blocked in your browser settings. Unblock them to get reminders.",
 "Ta przeglądarka nie obsługuje przypomnień.": "This browser does not support reminders.",
 "Przypomnienia włączone na tym telefonie.": "Reminders turned on for this phone.",
 "Nie udało się włączyć przypomnień.": "Could not turn on reminders.",
 "Przypomnienia wyłączone.": "Reminders turned off.",
 "Nie udało się wyłączyć przypomnień.": "Could not turn off reminders.",
 "Tak będzie wyglądać przypomnienie.": "This is what a reminder will look like.",
 "Wyłącz": "Turn off",
 "Włącz powiadomienia": "Turn on notifications",
 "Zgłoszenie oznaczone jako zatwierdzone.": "Report marked as approved.",
 "Zgłoszenie odrzucone.": "Report rejected.",
 "brak numeru telefonu": "no phone number",
 "Czekają na zatwierdzenie": "Waiting for approval",
 "Zatwierdzaj po telefonie kontrolnym.": "Approve after a verification call.",
 "Zgłoszenia od klientów": "Reports from customers",
 "Salony zgłoszone przez klientów.": "Salons reported by customers.",
 "Zgłoszenia nadużyć": "Abuse reports",
 "Salony zgłoszone jako nieprawdziwe.": "Salons reported as fake.",
 "Zatwierdzone salony": "Approved salons",
 "Salony widoczne dla klientów.": "Salons visible to customers.",
 "Odśwież": "Refresh",
 "brak adresu": "no address",
 "zgłoszono": "reported",
 "Telefon:": "Phone:",
 "Odrzucone": "Rejected",
 "Brak nowych zgłoszeń od klientów.": "No new reports from customers.",
 "Brak zgłoszeń nadużyć.": "No abuse reports.",
 "Brak zatwierdzonych salonów.": "No approved salons.",
 "Brak salonów do zatwierdzenia.": "No salons waiting for approval.",
 "Zgłoszenia:": "Reports:",
 "niezatwierdzony": "not approved",
 "zatwierdzony": "approved",
 "Wstrzymaj": "Suspend",
 "Wyczyść zgłoszenia": "Clear reports",
 "terminów:": "appointments:",
 "założono": "created",
 "Zatwierdź": "Approve",
 "Odrzuć": "Reject",
 "Najpierw zadzwoń i potwierdź salon.": "Call first and verify the salon.",
 "Bez numeru nie da się zweryfikować.": "Without a number it cannot be verified.",
 "Salon zatwierdzony. Klienci już go widzą.": "Salon approved. Customers can see it now.",
 "Salon wstrzymany. Klienci go nie widzą.": "Salon suspended. Customers cannot see it.",
 "Salon odrzucony i usunięty z listy.": "Salon rejected and removed from the list.",
 "Zgłoszenia wyczyszczone.": "Reports cleared.",
 "Ten salon został już przez Ciebie zgłoszony.": "You have already reported this salon.",
 "Zgłosić ten salon administratorowi (np. gdy to nie jest jego salon albo dane są nieprawdziwe)?": "Report this salon to the administrator (e.g. if it is not their salon or the data is false)?",
 "Dziękujemy. Zgłoszenie trafi do administratora.": "Thank you. Your report will go to the administrator.",
 "Załóż konto salonu": "Create a salon account",
 "Zaloguj się": "Log in",
 "Aplikacja jest bezpłatna. Podaj nazwę salonu, login i hasło. Salon pojawi się po weryfikacji telefonicznej.": "The app is free. Enter the salon name, login and password. The salon will appear after phone verification.",
 "Zaloguj się loginem i hasłem.": "Log in with your login and password.",
 "Login": "Login",
 "Hasło": "Password",
 "Pokaż": "Show",
 "Powtórz hasło": "Repeat password",
 "Załóż konto": "Create account",
 "Zaloguj": "Log in",
 "Mam już konto": "I already have an account",
 "Login: 3–30 znaków, małe litery bez polskich znaków, cyfry lub . _ - (np. salon-uroda). Hasło: min. 6 znaków. Zapisz je – gdy je zapomnisz, nowe nada administrator po telefonie.": "Login: 3–30 characters, lowercase letters without Polish diacritics, digits or . _ - (e.g. salon-beauty). Password: at least 6 characters. Write it down – if you forget it, the administrator sets a new one after a phone call.",
 "Salon o takiej nazwie już istnieje. Wybierz inną nazwę.": "A salon with this name already exists. Choose a different name.",
 "Nieprawidłowy login lub hasło.": "Incorrect login or password.",
 "Konto z tym loginem już istnieje. Wybierz inny login albo zaloguj się.": "An account with this login already exists. Choose a different login or log in.",
 "Konto nie jest potwierdzone. Administrator musi wyłączyć opcję Confirm email w Supabase.": "The account is not confirmed. The administrator must turn off the Confirm email option in Supabase.",
 "Za dużo prób. Spróbuj ponownie za kilka minut.": "Too many attempts. Try again in a few minutes.",
 "Hasło jest za słabe. Użyj co najmniej 6 znaków.": "The password is too weak. Use at least 6 characters.",
 "Serwer odrzucił ten login. Spróbuj innego albo zgłoś problem administratorowi.": "The server rejected this login. Try another one or report the problem to the administrator.",
 "Brak połączenia z internetem. Spróbuj ponownie.": "No internet connection. Try again.",
 "Nie udało się zalogować. Spróbuj ponownie.": "Could not log in. Try again.",
 "Wpisz login i hasło.": "Enter your login and password.",
 "Login ma mieć 3–30 znaków: małe litery bez polskich znaków, cyfry oraz . _ - (bez spacji i bez @).": "The login must have 3–30 characters: lowercase letters without Polish diacritics, digits and . _ - (no spaces and no @).",
 "Hasło musi mieć co najmniej 6 znaków.": "The password must have at least 6 characters.",
 "Hasła nie są takie same.": "The passwords do not match.",
 "Konto zostało założone, ale wymaga potwierdzenia, a ta aplikacja nie wysyła e-maili. Administrator musi wyłączyć opcję Confirm email w Supabase.": "The account was created but requires confirmation, and this app does not send emails. The administrator must turn off the Confirm email option in Supabase.",
 "Aplikacja jest bezpłatna. Podaj nazwę salonu, login i hasło. Resztę uzupełnisz krok po kroku.": "The app is free. Enter the salon name, a login and a password. You will complete the rest step by step.",
 "Uzupełnij profil krok po kroku": "Complete the profile step by step",
 "Aplikacja poprowadzi Cię krok po kroku: telefon, adres, branża.": "The app guides you step by step: phone, address, type of business.",
 "otwarte": "open",
 "Numer telefonu salonu": "Salon phone number",
 "Zadzwonimy na niego, żeby potwierdzić salon. Klienci też będą na niego dzwonić.": "We will call it to confirm the salon. Customers will call it too.",
 "Adres salonu": "Salon address",
 "Dzięki niemu klient trafi do Ciebie z mapą.": "It lets customers find you on the map.",
 "Ulica i numer": "Street and number",
 "Miejscowość": "Town",
 "Czym się zajmujecie?": "What do you do?",
 "Pojedyncze dni zmienisz później w profilu.": "You can change individual days later in the profile.",
 "Pon.–pt.": "Mon–Fri",
 "Usługi i ceny": "Services and prices",
 "Dodaj kilka najważniejszych. Dotknij podpowiedzi albo wpisz własną.": "Add a few key ones. Tap a suggestion or type your own.",
 "Cena (zł)": "Price (PLN)",
 "Bez ceny pokażemy „cena w salonie”.": "Without a price we show “price at the salon”.",
 "Salon ze zdjęciami łatwiej zauważyć.": "A salon with photos is easier to notice.",
 "Gotowe!": "All done!",
 "Zadzwonimy na numer {0}, żeby potwierdzić salon. Potem zobaczą go klienci.": "We will call {0} to confirm the salon. Then customers will see it.",
 "Możesz już dodać pierwszy wolny termin. Pokaże się po zatwierdzeniu salonu.": "You can already add your first free slot. It will show once the salon is approved.",
 "Dodaj wolny termin": "Add a free slot",
 "Zobacz profil salonu": "View salon profile",
 "Każdy dzień może mieć inne godziny. Odznacz dni, gdy salon jest zamknięty.": "Each day can have different hours. Untick the days when the salon is closed.",
 "Skopiuj poniedziałek na wt.–pt.": "Copy Monday to Tue–Fri",
 "Skopiowano na wt.–pt.": "Copied to Tue–Fri.",
 "godzina zamknięcia musi być późniejsza niż otwarcia.": "closing time must be later than opening time.",
 "Krok {0} z {1}": "Step {0} of {1}",
 "Zrobię później": "I’ll do it later",
 "Wstecz": "Back",
 "Dalej": "Next",
 "Zapisuję…": "Saving…",
 "Wpisz numer telefonu, co najmniej 9 cyfr.": "Enter a phone number with at least 9 digits.",
 "Wpisz ulicę i numer, np. Główna 5.": "Enter the street and number, e.g. Główna 5.",
 "Wpisz miejscowość.": "Enter the town.",
 "Godzina zamknięcia musi być późniejsza niż otwarcia.": "Closing time must be later than opening time.",
 "Podaj kwotę w złotych, np. 90, albo zostaw puste.": "Enter an amount in PLN, e.g. 90, or leave it empty.",
 "Poczekaj, zdjęcie jeszcze się wgrywa.": "Wait, the photo is still uploading.",
 "Dodaj termin last minute": "Add a last-minute appointment",
 "Termin znika sam po godzinie lub gdy oznaczysz go jako zajęty.": "The appointment disappears by itself after its time or when you mark it as taken.",
 "Rodzaj terminu": "Appointment type",
 "Konkretna usługa": "Specific service",
 "Od": "From",
 "Do": "To",
 "Klient zadzwoni i ustali z salonem usługę i cenę.": "The customer will call and agree the service and price with the salon.",
 "Godzina": "Time",
 "Usługa": "Service",
 "Zniżka (%)": "Discount (%)",
 "Cena promocyjna (zł)": "Promotional price (PLN)",
 "opcjonalnie": "optional",
 "Bez ceny możesz podać zniżkę w %, np. 30.": "Without a price you can enter a discount in %, e.g. 30.",
 "Opublikuj termin": "Publish appointment",
 "Terminy z usługą i ceną dodasz po uzupełnieniu cennika w „Profil”.": "You can add appointments with a service and price after filling in the price list in “Profile”.",
 "Klient zobaczy: {0} {1}–{2}, wolne godziny (usługę i cenę ustalicie telefonicznie).": "The customer will see: {0} {1}–{2}, free hours (you agree the service and price by phone).",
 "Klient zobaczy: {0} {1}–{2}, {3}, {4}.": "The customer will see: {0} {1}–{2}, {3}, {4}.",
 "Wpisz godzinę rozpoczęcia.": "Enter the start time.",
 "Godzina „Do” musi być późniejsza niż „Od”.": "The “To” time must be later than the “From” time.",
 "Zakres może mieć najwyżej 18 godzin.": "The range can be 18 hours at most.",
 "Ten zakres już minął. Wybierz późniejsze godziny albo inny dzień.": "This range has already passed. Choose later hours or another day.",
 "Wybierz usługę.": "Choose a service.",
 "Ta godzina już minęła. Wybierz późniejszą godzinę albo inny dzień.": "This time has already passed. Choose a later time or another day.",
 "Ten czas nachodzi na termin {0}–{1} ({2}). Wybierz inną godzinę.": "This time overlaps with the appointment {0}–{1} ({2}). Choose a different time.",
 "Termin opublikowany: {0} {1}.": "Appointment published: {0} {1}.",
 "Gdy ktoś zarezerwuje termin telefonicznie, kliknij „Zajęty”.": "When someone books an appointment by phone, click “Taken”.",
 "Brak terminów. Dodaj pierwszy w „Dodaj termin”.": "No appointments. Add the first one in “Add appointment”.",
 "Widoczne dla klientów teraz:": "Visible to customers now:",
 "bez usługi i ceny": "no service and price",
 "Wolny": "Free",
 "Zajęty": "Taken",
 "Minął": "Past",
 "Znów wolny": "Free again",
 "Edytuj": "Edit",
 "Usuń": "Delete",
 "Bez zmiany:": "No change:",
 "Edytuj wolne godziny": "Edit free hours",
 "Zapisz zmiany": "Save changes",
 "Anuluj": "Cancel",
 "Edytuj termin": "Edit appointment",
 "brak zniżki": "no discount",
 "brak promocji": "no promotion",
 "Wybierz godzinę.": "Choose a time.",
 "Termin zaktualizowany.": "Appointment updated.",
 "Te godziny nachodzą na termin {0}–{1} ({2}). Wybierz inne godziny.": "These hours overlap with the appointment {0}–{1} ({2}). Choose different hours.",
 "Profil salonu": "Salon profile",
 "To widzą klienci.": "This is what customers see.",
 "Dane salonu": "Salon details",
 "Adres": "Address",
 "ul. Przykładowa 1, Miejscowość": "Example St 1, Town",
 "Telefon": "Phone",
 "Wpisz ulicę, numer i miejscowość po przecinku, np. Główna 5, Gidle. Bez miejscowości przyjmujemy Radomsko.": "Enter the street, number and town after a comma, e.g. Główna 5, Gidle. Without a town we assume Radomsko.",
 "Opis": "Description",
 "Link do mapy": "Map link",
 "Utwórz link z adresu": "Create link from address",
 "Godziny otwarcia": "Opening hours",
 "od": "from",
 "zamknięte": "closed",
 "Jak w poniedziałek": "Same as Monday",
 "Wpisz godziny w poniedziałek: wtorek–piątek uzupełnią się same. Każdy dzień możesz potem zmienić.": "Enter the hours for Monday: Tuesday–Friday will fill in automatically. You can change each day afterwards.",
 "Zapisz profil": "Save profile",
 "Niezapisane zmiany": "Unsaved changes",
 "Cennik usług": "Price list",
 "Z tej listy wybierasz usługę przy dodawaniu terminu.": "You choose the service from this list when adding an appointment.",
 "Nazwa usługi": "Service name",
 "np. Strzyżenie damskie, manicure hybrydowy": "e.g. Women's haircut, gel manicure",
 "Cena": "Price",
 "Dokładna cena": "Exact price",
 "Od … zł": "From … PLN",
 "Ustalana w salonie": "Set at the salon",
 "Kwota (zł)": "Amount (PLN)",
 "Dodaj usługę": "Add service",
 "Usługi fryzjerskie": "Hairdressing services",
 "Usługi w salonie": "Services at the salon",
 "Rodzaj usług": "Type of services",
 "Zaznacz wszystko, co oferuje salon.": "Select everything the salon offers.",
 "Klient zobaczy: {0} {1}–{2}, {3}.": "The customer will see: {0} {1}–{2}, {3}.",
 "Klient zobaczy: {0} {1}–{2}, wolne godziny (usługę ustalicie telefonicznie).": "The customer will see: {0} {1}–{2}, free hours (you agree the service by phone).",
 "Klient zadzwoni i ustali z salonem usługę.": "The customer will call and agree the service with the salon.",
 "Usługę ustalisz z salonem": "You agree the service with the salon",
 "bez usługi": "no service",
 "Usługi": "Services",
 "Wybierz co najmniej jeden rodzaj usług.": "Choose at least one type of service.",
 "Podstawowa": "Basic",
 "Kliknięcia „Zadzwoń” przy Twoim salonie:": "Clicks on “Call” for your salon:",
 "ostatnie 7 dni": "last 7 days",
 "ostatnie 30 dni": "last 30 days",
 "W Safari stuknij <b>Udostępnij</b>, potem <b>Do ekranu początkowego</b>.": "In Safari tap <b>Share</b>, then <b>Add to Home Screen</b>.",
 "Znajdziesz ją potem jednym stuknięciem.": "You will then find it with a single tap.",
 "W menu przeglądarki wybierz <b>Dodaj do ekranu głównego</b> lub <b>Zainstaluj aplikację</b>.": "In the browser menu choose <b>Add to Home screen</b> or <b>Install app</b>.",
 "Dodaj do ekranu głównego": "Add to Home screen",
 "Dodaj aplikację do ekranu głównego": "Add the app to your Home screen",
 "Dodaj do ekranu": "Add to screen",
 "Nie teraz": "Not now",
 "Dodaj aplikację do ekranu głównego, żeby łatwo ją znaleźć.": "Add the app to your Home screen so you can find it easily.",
 "Wyślij sobie link": "Send yourself the link",
 "Dodaj aplikację do ekranu głównego, żeby wracać tu jednym stuknięciem.": "Add the app to your Home screen to come back here with a single tap.",
 "Zapisuję profil…": "Saving profile…",
 "Profil nie został zapisany. Wyjść bez zapisywania zmian?": "The profile was not saved. Leave without saving changes?",
 "Nazwa salonu nie może być pusta.": "The salon name cannot be empty.",
 " Profil nie został zapisany.": " The profile was not saved.",
 " Nie znaleziono dokładnego adresu, odległość liczymy do środka miejscowości.": " The exact address was not found; the distance is calculated to the centre of the town.",
 " Nie znaleziono adresu, odległość nie będzie pokazywana. Wpisz ulicę, numer i miejscowość, np. Główna 5, Gidle.": " The address was not found, so the distance will not be shown. Enter the street, number and town, e.g. Główna 5, Gidle.",
 "Profil zapisany automatycznie.": "Profile saved automatically.",
 "Profil zapisany.": "Profile saved.",
 "Usługa usunięta z cennika. Opublikowane terminy zostają bez zmian.": "Service removed from the price list. Published appointments remain unchanged.",
 "Usługa dodana.": "Service added.",
 "Wpisz nazwę usługi.": "Enter the service name.",
 "Podaj kwotę w złotych, np. 90, albo wybierz „Ustalana w salonie”.": "Enter the amount in zloty, e.g. 90, or choose “Set at the salon”.",
 "Odrzucić ten salon? Jego profil i terminy zostaną usunięte. Konto logowania usuniesz w Supabase (Authentication → Users).": "Reject this salon? Its profile and appointments will be deleted. You delete the login account in Supabase (Authentication → Users).",
 "Wstrzymać ten salon? Zniknie z listy klientów.": "Suspend this salon? It will disappear from the customer list.",
 "Odrzucić to zgłoszenie? Zostanie usunięte z listy.": "Reject this report? It will be removed from the list.",
 "Odświeżam zgłoszenia…": "Refreshing reports…",
 "Najpierw wpisz adres.": "Enter the address first.",
 "Link do mapy utworzony.": "Map link created.",
 "Termin usunięty z oferty.": "Appointment removed from the offer.",
 "Termin oznaczony jako zajęty i zniknął z oferty.": "Appointment marked as taken and removed from the offer.",
 "Termin znów jest widoczny dla klientów.": "The appointment is visible to customers again.",
 "Ukryj": "Hide",
 "dziś nieczynne": "closed today",
 "Nieczynne:": "Closed:",
 "Wolne terminy": "Free slots",
 "Poprzedni miesiąc": "Previous month",
 "Następny miesiąc": "Next month",
 "święto": "holiday",
 "zamkn.": "closed",
 "zamknięte": "closed",
 "Wybierz dzień w kalendarzu": "Choose a day in the calendar",
 "Liczba na dniu to Twoje wolne terminy. Dni zamknięte klienci widzą jako nieczynne.": "The number on a day shows your free appointments. Customers see closed days as closed.",
 "Salon jest tego dnia zamknięty. Klienci nie zobaczą terminów z tego dnia.": "The salon is closed on this day. Customers will not see appointments for this day.",
 "Otwórz ten dzień": "Open this day",
 "Otwórz salon tego dnia": "Open the salon on this day",
 "W profilu salonu ten dzień tygodnia jest zamknięty. Jeśli wyjątkowo pracujesz, otwórz salon tego dnia.": "This weekday is set as closed in the salon profile. If you are working this time, open the salon on this day.",
 "Zamknięte (święto, urlop)": "Closed (holiday, leave)",
 "Terminy last minute dodajesz na najbliższe 14 dni. Ten dzień możesz już teraz oznaczyć jako zamknięty.": "Last-minute appointments can be added for the next 14 days. You can already mark this day as closed.",
 "Święto: {0}. Jeśli salon nie pracuje, oznacz dzień jako zamknięty.": "Public holiday: {0}. If the salon is not open, mark the day as closed.",
 "Już dodane:": "Already added:",
 "Tego dnia masz wolne terminy ({0}). Zostaną usunięte z oferty. Zamknąć dzień?": "You have free appointments on this day ({0}). They will be removed from the offer. Close the day?",
 "Dzień oznaczony jako zamknięty.": "Day marked as closed.",
 "Dzień znów jest otwarty.": "The day is open again.",
 "Salon jest tego dnia zamknięty. Wybierz inny dzień.": "The salon is closed on this day. Choose another day.",
 "Wybierz dzień z najbliższych 14 dni.": "Choose a day within the next 14 days.",
 "Logo salonu": "Salon logo",
 "Najlepiej kwadratowe, np. to samo co na Facebooku salonu. Zmniejszymy je automatycznie.": "Square works best, e.g. the same as on the salon's Facebook page. We resize it automatically.",
 "Wybierz zdjęcie": "Choose image",
 "Zmień logo": "Change logo",
 "Usuń logo": "Remove logo",
 "Wybierz plik ze zdjęciem.": "Choose an image file.",
 "Wgrywam logo…": "Uploading logo…",
 "Logo zapisane.": "Logo saved.",
 "Logo usunięte.": "Logo removed.",
 "Nie udało się wgrać logo. Spróbuj ponownie albo wybierz inne zdjęcie.": "Could not upload the logo. Try again or choose another image.",
 "Usunąć logo salonu?": "Remove the salon logo?",
 "Najbliższe 14 dni": "Next 14 days",
 "Odległość od Twojej lokalizacji.": "Distance from your location.",
 "Pokaż odległość do salonów": "Show distance to salons",
 "Dodaj aplikację do ekranu głównego": "Add the app to your Home screen",
 "Tel.": "Tel.",
 "Kopiuj": "Copy",
 "Więcej opcji": "More options",
 "Wcześniejsze tygodnie": "Earlier weeks",
 "Następne tygodnie": "Later weeks",
 "Zdjęcia salonu": "Salon photos",
 "Nasze realizacje": "Our work",
 "Wnętrze, fotele, recepcja. Klient zobaczy, gdzie przyjdzie.": "The interior, chairs, reception. Customers see where they are going.",
 "Fryzury, paznokcie, makijaże i inne efekty Waszej pracy.": "Haircuts, nails, make-up and other results of your work.",
 "Dodaj zdjęcia": "Add photos",
 "Usuń zdjęcie": "Delete photo",
 "Usunąć to zdjęcie?": "Delete this photo?",
 "Zdjęcie usunięte.": "Photo deleted.",
 "Wgrywam zdjęcia {0}/{1}…": "Uploading photos {0}/{1}…",
 "Dodano zdjęcia: {0}.": "Photos added: {0}.",
 "Limit zdjęć w tej sekcji: {0}. Usuń któreś, żeby dodać nowe.": "Photo limit for this section: {0}. Delete one to add new ones.",
 "Nie udało się wgrać zdjęcia. Spróbuj ponownie albo wybierz inne.": "Could not upload the photo. Try again or choose another one.",
 "Publikuj tylko własne zdjęcia. Jeśli widać na nich klienta, musisz mieć jego zgodę.": "Publish only your own photos. If a customer can be seen, you need their consent.",
 "Zdjęcia": "Photos",
 "Pokaż zdjęcie {0} z {1}": "Show photo {0} of {1}",
 "Poprzednie zdjęcie": "Previous photo",
 "Następne zdjęcie": "Next photo",
 "Nowy Rok": "New Year's Day",
 "Trzech Króli": "Epiphany",
 "Święto Pracy": "Labour Day",
 "Święto Konstytucji 3 Maja": "Constitution Day",
 "Wniebowzięcie NMP": "Assumption Day",
 "Wszystkich Świętych": "All Saints' Day",
 "Święto Niepodległości": "Independence Day",
 "Wigilia": "Christmas Eve",
 "Boże Narodzenie": "Christmas Day",
 "Drugi dzień świąt": "Boxing Day",
 "Wielkanoc": "Easter Sunday",
 "Poniedziałek Wielkanocny": "Easter Monday",
 "Zielone Świątki": "Pentecost",
 "Boże Ciało": "Corpus Christi",
 "Jasny": "Light",
 "Ciemny": "Dark",
 "Systemowy": "System",
 "Wygląd": "Look",
 "Tryb": "Mode",
 "Kolor": "Colour",
 "Terakota": "Terracotta",
 "Bordowy": "Burgundy",
 "Styl": "Style",
 "Salon": "Salon",
 "Elegancki": "Elegant",
 "Barber": "Barber",
 "Natura": "Nature",
 "Prosty": "Simple",
 "Zdjęcie w nagłówku": "Header photo",
 "Dopasuj do stylu": "Match the style",
 "Wnętrze salonu": "Salon interior",
 "Ikony usług": "Service icons",
 "Maseczka": "Face mask",
 "Kosmetyki": "Cosmetics",
 "Masaż pleców": "Back massage",
 "Gabinet masażu": "Massage room",
 "Wizyta u dentysty": "Dentist visit",
 "Gabinet dentystyczny": "Dental office",
 "Fryzura ślubna": "Bridal hair",
 "Strzyżenie brody": "Beard trim",
 "Stanowisko barbera": "Barber station",
 "Logo": "Logo",
 "Fioletowy": "Violet",
 "Purpurowy": "Purple",
 "Pomarańczowy": "Orange",
 "Różowy": "Pink",
 "Złoty": "Gold",
 "Szałwiowy": "Sage",
 "Morski": "Teal",
 "Grafitowy": "Graphite",
 "Wybór zapisuje się w tej przeglądarce.": "Your choice is saved in this browser.",
 "Zmiany zapisują się automatycznie, także po wyjściu z aplikacji.": "Changes are saved automatically, also when you leave the app.",
 "Wszystkie salony": "All salons",
 "Widok klienta": "Customer view",
 "Szukaj salonu lub usługi": "Search for a salon or service",
 "np. koloryzacja, manicure, nazwa salonu": "e.g. colouring, manicure, salon name",
 "Rodzaj salonu": "Type of salon",
 "Kolejność wg odległości od Ciebie.": "Sorted by distance from you.",
 "Kolejność wg odległości od centrum Radomska.": "Sorted by distance from Radomsko centre.",
 "Nie znaleziono salonów dla wybranych filtrów.": "No salons match the selected filters.",
 "Wyczyść filtry": "Clear filters",
 "Pokaż profil": "Show profile",
 "Zwiń profil": "Hide profile",
 "Cennik orientacyjny, cenę potwierdź w salonie.": "Prices are indicative, please confirm the price with the salon.",
 "Salon nie dodał jeszcze cennika.": "The salon has not added a price list yet.",
 "Cenę ustalisz z salonem.": "You will agree the price with the salon.",
 "Wolne terminy: {0}, najbliższy {1}": "Free slots: {0}, next {1}",
 "Zobacz terminy": "See slots",
 "Brak wolnych terminów w najbliższych dniach.": "No free slots in the coming days.",
 "nieczynne": "closed"
};
  /* tr(): tekst po polsku jest kluczem; po angielsku bierzemy tłumaczenie z EN. {0}, {1} to miejsca na wartości. */
  Object.assign(EN,{
   "Jestem klientem": "I'm a client",
   "Jestem salonem": "I'm a salon",
   "Włączony układ uproszczony. Zmienisz go w „Więcej” → „Wygląd i układ”.": "Simplified layout is on. Change it in “More” → “Appearance and layout”.",
   "Start": "Home",
   "Inny dzień": "Another day",
   "Widzisz tylko pseudonim klienta.": "You only see the client's nickname.",
   "Kiedy?": "When?",
   "Filtry": "Filters",
   "Wszystkie dni": "All days",
   "Jakiej usługi szukasz?": "What are you looking for?",
   "Co chcesz zrobić?": "What would you like to do?",
   "Dodaj wolny termin": "Add a free slot",
   "Klienci zobaczą go od razu": "Clients see it straight away",
   "Kalendarz wizyt": "Visit calendar",
   "Wizyty dzisiaj: {0}": "Visits today: {0}",
   "Dziś nie masz wizyt": "No visits today",
   "Moje wolne terminy": "My free slots",
   "Klienci widzą teraz: {0}": "Clients see now: {0}",
   "Nie masz jeszcze wolnych terminów": "You have no free slots yet",
   "Zaproponuj im godzinę": "Suggest a time",
   "Teraz nikt nie szuka terminu": "No one is looking right now",
   "Mój salon": "My salon",
   "adres, godziny, cennik, zdjęcia": "address, hours, prices, photos",
   "Co zyskuje Twój salon?": "What does your salon gain?",
   "Którego dnia?": "Which day?",
   "W jakich godzinach masz wolne?": "Which hours are free?",
   "Jaka usługa i o której?": "Which service and what time?",
   "Więcej możliwości": "More options",
   "z godziną": "with a time",
   "z godziną i ceną, także promocja": "with a time and price, offers too",
   "Kilka dni naraz": "Several days at once",
   "całe godziny otwarcia": "full opening hours",
   "Włączony układ klasyczny.": "Classic layout is on.",
   "Ulubiony salon: {0}": "Favourite salon: {0}",
   "Terminy": "Slots",
   "Dodaj": "Add",
   "Szukają": "Requests",
   "Menu główne": "Main menu",
   "Wygląd i układ": "Appearance and layout",
   "uproszczony": "simplified",
   "klasyczny": "classic",
   "Konto jest potrzebne tylko do rezerwacji.": "You only need an account to book.",
   "Prowadzisz salon?": "Do you run a salon?",
   "Zaloguj się albo załóż darmowe konto": "Log in or create a free account",
   "Szybkie filtry": "Quick filters",
   "Po 16": "After 4 pm",
   "Od ręki": "Walk-in",
   "Najbliżej": "Nearest",
   "Promocje": "Offers",
   "Powtórz ostatni": "Repeat the last one",
   "Cały kalendarz": "Full calendar",
   "Cały miesiąc": "Full month",
   "wolne, dodaj wizytę": "free, add a visit",
   "Tego dnia salon jest zamknięty.": "The salon is closed that day.",
   "Nic nie pasuje do wybranych filtrów.": "Nothing matches the selected filters.",
   "Układ": "Layout",
   "Klasyczny": "Classic",
   "Uproszczony": "Simplified",
   "Taki jak dotychczas": "As before",
   "Terminy od razu, menu na dole": "Slots first, menu at the bottom",
   "Układ: klasyczny i uproszczony": "Layout: classic and simplified",
   "Klasyczny to dotychczasowy wygląd, a wybór układu jest w „Wygląd” (paleta u góry). Uproszczony ma duże przyciski i menu na dole: Terminy, Salony, Wizyty, Więcej. Wybierasz usługę i dzień („Dziś”, „Jutro” albo „Inny dzień”), a „Filtry” rozwijają: „Po 16”, „Od ręki”, „Najbliżej”, „Promocje”. Serduszko daje salon na górę zakładki „Salony”. Do układu klasycznego wrócisz w „Więcej” → „Wygląd i układ”. Dane są te same, a wybór i ulubione salony zapisują się na tym telefonie.": "Classic is the look so far; the layout is chosen in “Appearance” (palette at the top). Simplified has large buttons and a menu at the bottom: Slots, Salons, Visits, More. You pick a service and a day (“Today”, “Tomorrow” or “Another day”), and “Filters” opens: “After 4 pm”, “Walk-in”, “Nearest”, “Offers”. The heart moves a salon to the top of the “Salons” tab. To go back to the classic layout use “More” → “Appearance and layout”. The data is the same; your choice and favourite salons are saved on this phone.",
   "W „Więcej” → „Wygląd i układ” wybierasz „Klasyczny” albo „Uproszczony”. Uproszczony po otwarciu od razu pokazuje panel salonu, a na „Start” ma cztery duże przyciski: Dodaj wolny termin, Kalendarz wizyt, Moje wolne terminy, Klienci szukają. Przyciski „Jestem klientem” i „Jestem salonem” u góry przełączają widok. W „Dodaj” wybierasz dzień i godziny, a „Więcej możliwości” rozwija: powtórzenie ostatniego terminu, konkretną usługę z ceną, kilka dni naraz, dzień zamknięty i przyjmowanie od ręki. W kalendarzu dotknięcie luki otwiera „Dodaj wizytę” z wpisaną godziną. Dane są te same, wybór dotyczy tylko tego telefonu.": "In “More” → “Appearance and layout” you choose “Classic” or “Simplified”. Simplified opens straight on your salon panel, and “Home” has four large buttons: Add a free slot, Visit calendar, My free slots, Clients looking. “I'm a client” and “I'm a salon” at the top switch the view. In “Add” you choose the day and hours, and “More options” opens: repeating the last slot, a specific service with a price, several days at once, a closed day and walk-ins. In the calendar, tapping a gap opens “Add visit” with the time filled in. The data is the same; the choice applies to this phone only.",
   "Usuń datę": "Remove date",
   "Wybierzesz usługę i godzinę": "You choose the service and time",
   "Wybierzesz godzinę": "You choose the time",
   "{0} {1}–{2} · wolne godziny · klient wybierze usługę i godzinę": "{0} {1}–{2} · free hours · the client picks the service and time",
   "{0} {1}–{2} · wolne godziny · klient wybierze godzinę": "{0} {1}–{2} · free hours · the client picks the time",
   "strzyżenie męskie": "men's haircut",
   "hybryda": "gel manicure",
   "masaż pleców": "back massage",
   "przegląd": "check-up",
   "Więcej informacji": "More information",
   "Liczba w kółku = wolne terminy tego dnia.": "The number in the circle = free slots that day.",
   "Szukam terminu": "Find me a slot",
   "Żaden termin nie pasuje? Napisz, czego szukasz – salony z tej branży dostaną powiadomienie i zaproponują godzinę.": "Nothing fits? Write what you need – salons in this category get a notification and suggest a time.",
   "od najbliższych": "earliest first",
   "Bezpłatna": "Free",
   "Bez reklam": "No ads",
   "Bez śledzenia": "No tracking",
   "Bez podawania danych": "No personal details needed",
   "Dane zbieramy dopiero, gdy założysz konto, włączysz powiadomienia albo wyślesz zgłoszenie.": "We collect data only when you create an account, turn on notifications or send a request.",
   "max 1/h z salonu": "max 1/h per salon",
   "Wizyty": "Visits",
   "Wiadomości": "Messages",
   "Propozycje": "Offers",
   "po zalogowaniu": "after signing in",
   "Prośby": "Requests",
   "Klienci szukają": "Clients looking",
   "Przypomnienie po 3 dniach": "Reminder after 3 days",
   "Nie pamiętam hasła": "I forgot my password",
   "Napisz do nas i podaj nazwę salonu (oraz login, jeśli go pamiętasz). Oddzwonimy na numer z profilu salonu i nadamy nowe hasło:": "Write to us with your salon name (and login, if you remember it). We'll call the number in your salon profile and set a new password:",
   "Napisz do nas i podaj pseudonim oraz salon i dzień ostatniej rezerwacji – po tym rozpoznamy Twoje konto i nadamy nowe hasło:": "Write to us with your nickname, the salon and the day of your last booking – that's how we'll recognise your account and set a new password:",
   "Termin znika sam po godzinie lub gdy oznaczysz go jako zajęty. Liczba w kółku to Twoje wolne terminy tego dnia, a dni zamknięte klienci widzą jako nieczynne.": "A slot disappears by itself after an hour or when you mark it as taken. The number in the circle is your free slots that day; clients see closed days as closed.",
   "Tak zobaczy klient": "This is what clients will see",
   "{0} {1}–{2} · wolne godziny · usługa przez telefon": "{0} {1}–{2} · free hours · service agreed by phone",
   "{0} {1}–{2} · wolne godziny · usługa i cena przez telefon": "{0} {1}–{2} · free hours · service and price by phone",
   "{0} {1}–{2} · {3}": "{0} {1}–{2} · {3}",
   "{0} {1}–{2} · {3} · {4}": "{0} {1}–{2} · {3} · {4}",
   "Klienci z Twojej branży napisali, czego szukają. Masz wolne miejsce? Zaproponuj godzinę – klient dostanie powiadomienie i może ją przyjąć w aplikacji albo zadzwonić.": "Clients in your category wrote what they need. Have a free spot? Suggest a time – the client gets a notification and can accept it in the app or call you.",
   "Zaproponuj godzinę": "Suggest a time",
   "tylko pseudonim": "nickname only",
   "Teraz nikt nie szuka terminu w Twojej branży.": "Nobody is looking for a slot in your category right now.",
   "dostaniesz powiadomienie (8–21)": "you'll get a notification (8–21)",
   "Ukryty – tylko z Twojego linku i kodu QR": "Hidden – only via your link and QR code",
   "Publiczny – na wspólnej liście": "Public – on the shared list",
   "skala 100% · 9,2 × 13,2 cm": "100% scale · 9.2 × 13.2 cm",
   "Ulica, numer i miejscowość po przecinku. Bez miejscowości przyjmujemy Radomsko.": "Street, number and town separated by a comma. Without a town we assume Radomsko.",
   "Główna 5, Gidle": "Główna 5, Gidle",
   "Salon widoczny w dni otwarcia, nawet bez terminów.": "Your salon shows on open days, even without slots.",
   "zapisuje się samo": "saves automatically",
   "Najlepiej kwadratowe.": "Square works best.",
   "Wnętrze, fotele, recepcja.": "Interior, chairs, reception.",
   "Efekty Waszej pracy.": "Results of your work.",
   "Tylko własne zdjęcia. Klient na zdjęciu – tylko za jego zgodą.": "Your own photos only. A client in a photo – only with their consent."
  });
  Object.assign(EN,{
   "Dodajesz terminy za salon": "You're adding slots for",
   "Panel admina": "Admin panel",
   "Terminy salonu": "Salon slots",
   "Dodaj termin za salon": "Add a slot for a salon",
   "Salon przysyła Ci SMS-a z wolnym terminem, a Ty wpisujesz go tutaj. Klienci widzą termin i dzwonią prosto do salonu.": "The salon texts you a free slot and you enter it here. Clients see the slot and call the salon directly.",
   "Dalej": "Next"
  });
  Object.assign(EN,{
   "Ten szybki link już nie działa. Poproś o nowy.": "This quick link no longer works. Ask for a new one.",
   "Nie udało się otworzyć szybkiego linku. Sprawdź internet.": "Couldn't open the quick link. Check your connection.",
   "Spróbuj ponownie": "Try again",
   "Szybkie dodawanie": "Quick add",
   "Ten link otwiera dodawanie terminów bez logowania. Nie udostępniaj go – kto go ma, może zmieniać terminy salonu.": "This link opens slot adding without signing in. Don't share it – anyone who has it can change the salon's slots.",
   "Zamknij": "Close",
   "Szybki link do dodawania terminów": "Quick link for adding slots",
   "Link otwiera formularz dodawania terminów bez logowania – zapisz go w zakładkach telefonu. Nie udostępniaj go: kto go ma, może zmieniać terminy salonu. Nowy link wyłącza poprzedni.": "The link opens the add-slot form without signing in – save it as a bookmark on your phone. Don't share it: anyone who has it can change your slots. A new link disables the previous one.",
   "Funkcja niedostępna – uruchom w Supabase plik supabase-szybki-link.sql.": "Not available – run supabase-szybki-link.sql in Supabase.",
   "zapisz go teraz – pokażemy go tylko raz": "save it now – we show it only once",
   "aktywny od {0}": "active since {0}",
   "użyty {0}": "used {0}",
   "Wymień link": "Replace link",
   "Utwórz link": "Create link",
   "Wyłącz": "Turn off",
   "Link do dodawania wolnych terminów w Last Minute Radomsko (bez logowania): {0} Zapisz go w telefonie i nie udostępniaj.": "Link for adding free slots in Last Minute Radomsko (no sign-in): {0} Save it on your phone and don't share it.",
   "Wyślij SMS do salonu": "Text it to the salon",
   "pokazujemy go tylko teraz": "shown only now",
   "Szybki link": "Quick link",
   "Tworzy link do dodawania terminów bez logowania i pozwala wysłać go salonowi SMS-em. Poprzedni link salonu przestaje działać.": "Creates a link for adding slots without signing in and lets you text it to the salon. The salon's previous link stops working.",
   "Ten czas nachodzi na inny termin. Wybierz inną godzinę.": "This time overlaps another slot. Pick a different time.",
   "Dziś dodano już dużo terminów z tego linku. Spróbuj jutro albo zaloguj się.": "Many slots were already added from this link today. Try tomorrow or sign in.",
   "Tego terminu już nie ma.": "This slot no longer exists.",
   "Link skopiowany.": "Link copied.",
   "Szybki link zamknięty na tym telefonie.": "Quick link closed on this phone.",
   "Szybki link wyłączony.": "Quick link turned off."
  });
  /* v156: brakujące tłumaczenia EN (głównie „Szukam terminu”, statystyki admina) */
  Object.assign(EN,{
   "Możesz mieć naraz najwyżej 2 rezerwacje w jednej branży (np. u fryzjera) i 4 łącznie. Odwołaj jedną w „Moje rezerwacje”.": "You can have at most 2 bookings in one category (e.g. at a hairdresser) and 4 in total at a time. Cancel one in “My bookings”.",
   "Dowolna pora": "Any time",
   "Rano (do 12)": "Morning (until 12)",
   "Po południu (12–17)": "Afternoon (12–5 pm)",
   "Wieczorem (od 17)": "Evening (from 5 pm)",
   "o dowolnej porze": "at any time",
   "rano": "morning",
   "po południu": "afternoon",
   "wieczorem": "evening",
   "pon–pt": "Mon–Fri",
   "weekend": "weekend",
   "jak najszybciej": "as soon as possible",
   "lub": "or",
   "w ciągu {0} dni": "within {0} days",
   "PILNE": "URGENT",
   "Nie ma terminu dla Ciebie?": "No slot for you?",
   "Napisz, czego szukasz, np. „{0}, dziś po 16”. Salony z tej branży dostaną powiadomienie i zaproponują godzinę.": "Write what you're looking for, e.g. “{0}, today after 4 pm”. Salons in this category get a notification and suggest a time.",
   "Załóż konto albo zaloguj się (pseudonim i hasło), żeby wysłać prośbę do salonów. Salony zobaczą tylko pseudonim.": "Create an account or sign in (nickname and password) to send a request to salons. Salons will only see your nickname.",
   "Salony z wybranej branży dostaną powiadomienie i zaproponują godzinę.": "Salons in the chosen category get a notification and suggest a time.",
   "Usługa w branży": "Service category",
   "Czego szukasz?": "What are you looking for?",
   "np. ": "e.g. ",
   "Kiedy?": "When?",
   "Pilne": "Urgent",
   "jak najszybciej: dziś lub jutro": "as soon as possible: today or tomorrow",
   "Konkretny dzień": "Specific day",
   "wybierasz dzień i porę": "you pick the day and time of day",
   "Elastycznie": "Flexible",
   "mogę poczekać, podaję zakres": "I can wait, I give a range",
   "Salony z branży dostaną powiadomienie z oznaczeniem PILNE. Szukamy dziś i jutro, o dowolnej porze.": "Salons in the category get a notification marked URGENT. We look for today and tomorrow, at any time.",
   "Pora dnia": "Time of day",
   "W ciągu": "Within",
   "3 dni": "3 days",
   "tygodnia": "a week",
   "2 tygodni": "2 weeks",
   "Dni tygodnia": "Days of the week",
   "nic nie zaznaczone = każdy dzień": "nothing selected = any day",
   "każdy dzień": "any day",
   "nic nie zaznaczone = dowolna": "nothing selected = any",
   "Uwagi (nieobowiązkowe)": "Notes (optional)",
   "np. krótkie włosy, mogę od 16:30": "e.g. short hair, I can come from 4:30 pm",
   "Salony zobaczą Twój pseudonim, usługę i termin. Propozycje zobaczysz w „Moje rezerwacje”. Prośba wygaśnie po ostatnim dniu, o który pytasz.": "Salons will see your nickname, the service and the time. You'll see offers in “My bookings”. The request expires after the last day you ask about.",
   "Wysyłam…": "Sending…",
   "Wyślij do salonów": "Send to salons",
   "Wpisz, jakiej usługi szukasz.": "Enter the service you're looking for.",
   "Nie udało się wysłać. Spróbuj ponownie za chwilę.": "Couldn't send. Try again in a moment.",
   "W wybranym zakresie nie ma zaznaczonych dni tygodnia. Wydłuż zakres albo zaznacz inne dni.": "The chosen range has none of the selected weekdays. Extend the range or select other days.",
   "Prośba wysłana. Propozycje salonów zobaczysz w „Moje rezerwacje”.": "Request sent. You'll see salon offers in “My bookings”.",
   "Masz już 2 aktywne prośby w tej branży (albo 4 łącznie). Zamknij jedną w „Moje rezerwacje” i spróbuj ponownie.": "You already have 2 active requests in this category (or 4 in total). Close one in “My bookings” and try again.",
   "Odczekaj minutę i spróbuj ponownie.": "Wait a minute and try again.",
   "Wysłano już 5 próśb w ciągu doby. Spróbuj jutro.": "5 requests were already sent in the last 24 hours. Try tomorrow.",
   "Sprawdź usługę i termin (po 21:00 wybierz jutro).": "Check the service and the time (after 9 pm choose tomorrow).",
   "Twoje konto jest zablokowane.": "Your account is blocked.",
   "Zaloguj się na konto klienta.": "Sign in to a customer account.",
   "Nie widzisz pasującego terminu? Napisz, czego szukasz – salony z branży dostaną powiadomienie.": "Can't see a suitable slot? Write what you need – salons in the category get a notification.",
   "aktywna": "active",
   "umówiona": "booked",
   "zamknięta": "closed",
   "wygasła": "expired",
   "Przyjęte:": "Accepted:",
   "proponuje": "suggests",
   "Wizyta jest w Twoich rezerwacjach poniżej – tam napiszesz do salonu albo ją odwołasz.": "The visit is in your bookings below – you can message the salon or cancel it there.",
   "Salon wie, że przyjdziesz. Jeśli coś się zmieni, zadzwoń.": "The salon knows you're coming. If anything changes, call them.",
   "Przyjmuję": "Accept",
   "Czekamy na propozycje salonów. Gdy włączysz powiadomienia, dostaniesz informację na telefon.": "Waiting for salon offers. With notifications on, you'll get an alert on your phone.",
   "Zamknij prośbę": "Close request",
   "nowa prośba": "new request",
   "Umówione!": "Booked!",
   "Przyjęte. Salon dostanie powiadomienie. Jeśli coś się zmieni, zadzwoń.": "Accepted. The salon gets a notification. If anything changes, call them.",
   "Ta godzina już minęła albo jest za blisko.": "This time has passed or is too soon.",
   "Ta propozycja jest już nieaktualna.": "This offer is no longer valid.",
   "Masz już 2 aktywne rezerwacje w tej branży (albo 4 łącznie). Odwołaj jedną albo zadzwoń do salonu.": "You already have 2 active bookings in this category (or 4 in total). Cancel one or call the salon.",
   "Nie możesz przyjąć tej propozycji.": "You can't accept this offer.",
   "Prośba zamknięta.": "Request closed.",
   "Ta funkcja jest chwilowo niedostępna.": "This feature is temporarily unavailable.",
   "Wczytuję…": "Loading…",
   "Masz wyłączone rezerwacje w aplikacji – gdy klient przyjmie Twoją propozycję, zadzwoni do Ciebie.": "In-app bookings are off – when a client accepts your offer, they'll call you.",
   "– wtedy przyjęta propozycja od razu stanie się rezerwacją z czatem i przypomnieniami.": "– then an accepted offer instantly becomes a booking with chat and reminders.",
   "Brak pilnych próśb.": "No urgent requests.",
   "przyjęta": "accepted",
   "przyjął(-ęła) Twoją propozycję:": "accepted your offer:",
   "Wizyta jest w „Kalendarzu” – tam masz czat z klientem i możesz ją odwołać.": "The visit is in the “Bookings” tab – there you can chat with the client and cancel it.",
   "Przejdź do rezerwacji": "Go to bookings",
   "Zarezerwuj ten czas dla klienta. Klient przyjdzie albo zadzwoni, jeśli coś się zmieni.": "Keep this time for the client. The client will come or call if anything changes.",
   "rano do 12, po południu 12–17, wieczorem od 17": "morning until 12, afternoon 12–5 pm, evening from 5 pm",
   "Poza Twoimi godzinami otwarcia w tym zakresie – możesz mimo to zaproponować godzinę.": "Outside your opening hours in this range – you can still suggest a time.",
   "Twoja propozycja:": "Your offer:",
   "Zmień": "Change",
   "np. strzyżenie 50 zł (nieobowiązkowe)": "e.g. haircut 50 zł (optional)",
   "Uwagi": "Notes",
   "Wyślij propozycję": "Send offer",
   "Propozycja wysłana. Klient dostanie powiadomienie.": "Offer sent. The client gets a notification.",
   "Ta godzina już minęła albo jest niepoprawna.": "This time has passed or is invalid.",
   "Limit propozycji na dziś został wyczerpany.": "Today's offer limit has been reached.",
   "Nie możesz odpowiedzieć na tę prośbę.": "You can't respond to this request.",
   "Ta godzina nie pasuje do zakresu klienta (dzień, dzień tygodnia albo pora dnia).": "This time doesn't match the client's range (day, weekday or time of day).",
   "Salony": "Salons",
   "Przyjmuje klientów od ręki": "Takes walk-in clients",
   "SMS": "SMS",
   "Nie udało się pobrać statystyk.": "Couldn't load statistics.",
   "Uruchom w Supabase plik supabase-statystyki-klientow.sql.": "Run supabase-statystyki-klientow.sql in Supabase.",
   "Jeszcze nikt nie wysłał prośby.": "Nobody has sent a request yet.",
   "Konta klientów": "Client accounts",
   "wszystkie konta": "all accounts",
   "nowe w 7 dni": "new in 7 days",
   "nowe w 30 dni": "new in 30 days",
   "z powiadomieniami": "with notifications",
   "Zablokowane konta:": "Blocked accounts:",
   "aktywne teraz": "active now",
   "wysłane dziś": "sent today",
   "w 7 dni": "in 7 days",
   "w 30 dni": "in 30 days",
   "Z propozycją salonu (30 dni):": "With a salon offer (30 days):",
   "Branże (30 dni)": "Categories (30 days)",
   "Najczęściej szukane usługi (30 dni)": "Most requested services (30 days)",
   "Od początku:": "Since the start:",
   "próśb": "requests",
   "Rezerwacje i salony": "Bookings and salons",
   "rezerwacje w 30 dni": "bookings in 30 days",
   "potwierdzone teraz": "confirmed now",
   "zatwierdzone salony": "approved salons",
   "salony z powiadomieniami": "salons with notifications",
   "Stan na:": "As of:",
   "Pora wybrana przez klienta:": "Time of day chosen by the client:",
  "Konta klientów, rezerwacje i „Szukam terminu”. Same liczby, bez danych klientów.": "Client accounts, bookings and “Find me a slot”. Numbers only, no client data."
  });
  function tr(k,a){var s=(LANG==="en"&&EN[k]!=null)?EN[k]:k;if(a)for(var i=0;i<a.length;i++)s=s.split("{"+i+"}").join(a[i]);return s}
  window.FLM_TR=tr;
  function lc(){return LANG==="en"?"en-GB":"pl-PL"}
  var DEFAULT_SVC_NAME="Usługi fryzjerskie"; /* wartość zapisana w bazie w starych terminach: NIE zmieniać */
  /* rodzaje usług salonu (kolumna salons.category, wiele wartości po przecinku) */
  var CATS=[{k:"fryzjer",pl:"Fryzjer",en:"Hairdresser"},{k:"barber",pl:"Barber",en:"Barber"},{k:"kosmetyka",pl:"Kosmetyka",en:"Beautician"},{k:"paznokcie",pl:"Paznokcie",en:"Nails"},{k:"brwi",pl:"Brwi i rzęsy",en:"Brows & lashes"},{k:"masaz",pl:"Masaż",en:"Massage"},{k:"stomatolog",pl:"Stomatolog",en:"Dentist"},{k:"inne",pl:"Inne",en:"Other"}];
  /* ikony branż (24×24, obrys) – używane w kafelkach, nagłówku i na kartach */
  var CATIC={
    fryzjer:'<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    barber:'<path d="M2.5 13.5c2.2.6 3.6-3 6.6-3 1.6 0 2.3.9 2.9 1.8.6-.9 1.3-1.8 2.9-1.8 3 0 4.4 3.6 6.6 3-.9 3.4-4.5 4.6-6.8 3.4-1.2-.6-2-1.4-2.7-2.1-.7.7-1.5 1.5-2.7 2.1-2.3 1.2-5.9 0-6.8-3.4Z"/>',
    kosmetyka:'<path d="M11 3c.7 4.5 2.5 6.3 7 7-4.5.7-6.3 2.5-7 7-.7-4.5-2.5-6.3-7-7 4.5-.7 6.3-2.5 7-7Z"/><path d="M19 15v5M16.5 17.5h5"/>',
    paznokcie:'<path d="M10 2h4v5h-4z"/><path d="M7 12a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M10 9V7M14 9V7"/>',
    brwi:'<path d="M2 14s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="14" r="2.5"/><path d="M5 7.5 6.3 9M12 5v2.2M19 7.5 17.7 9"/>',
    masaz:'<path d="M12 20c-4.2 0-8.2-2-9.2-6.2 3.2-1 6.2.2 9.2 3.2 3-3 6-4.2 9.2-3.2-1 4.2-5 6.2-9.2 6.2Z"/><path d="M12 17c-2.2-2.2-3.2-5.6-2-9.5 1 .5 1.6 1.3 2 2.1.4-.8 1-1.6 2-2.1 1.2 3.9.2 7.3-2 9.5Z"/>',
    stomatolog:'<path d="M7.5 3C5 3 3.5 5 3.5 7.5c0 3 1.5 4.5 2 7.5.4 2.6 1 6 2.6 6s1.6-4.5 3.9-4.5 2.3 4.5 3.9 4.5 2.2-3.4 2.6-6c.5-3 2-4.5 2-7.5C20.5 5 19 3 16.5 3c-2 0-2.7 1-4.5 1S9.5 3 7.5 3Z"/>',
    inne:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    uroda:'<path d="M11 3c.7 4.5 2.5 6.3 7 7-4.5.7-6.3 2.5-7 7-.7-4.5-2.5-6.3-7-7 4.5-.7 6.3-2.5 7-7Z"/><path d="M19 15v5M16.5 17.5h5"/>',
    ogolne:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  window.FLM_CATIC=CATIC;
  function catIc(k){return CATIC[k]||CATIC.inne}
  /* nagłówki stron branżowych (#fryzjer, #masaz …) */
  var CAT_TAG={uroda:"Kosmetyka, paznokcie, brwi i rzęsy. Zadzwoń do salonu i płać na miejscu.",fryzjer:"Fryzjer i barber: strzyżenie, koloryzacja, broda. Zadzwoń do salonu i płać na miejscu.",barber:"Strzyżenie męskie i broda. Zadzwoń do barbera i płać na miejscu.",kosmetyka:"Zabiegi na twarz i ciało. Zadzwoń do gabinetu i płać na miejscu.",paznokcie:"Manicure i pedicure. Zadzwoń do salonu i płać na miejscu.",brwi:"Stylizacja brwi i rzęs. Zadzwoń do salonu i płać na miejscu.",masaz:"Masaż relaksacyjny, leczniczy i sportowy. Zadzwoń do gabinetu i płać na miejscu.",stomatolog:"Wolne wizyty u dentysty. Zadzwoń do gabinetu i umów się.",inne:"Pozostałe usługi. Zadzwoń do salonu i płać na miejscu."};
  function brandName(k){return k&&k!=="inne"?catName(k)+" Last Minute":"Last Minute Radomsko"}
  function catName(k){for(var i=0;i<CATS.length;i++)if(CATS[i].k===k)return LANG==="en"?CATS[i].en:CATS[i].pl;for(i=0;i<GROUPS.length;i++)if(GROUPS[i].k===k)return LANG==="en"?GROUPS[i].en:GROUPS[i].pl;return k}
  /* kafelki/strony dla klientów: branże pogrupowane (salon w profilu wybiera dokładne rodzaje usług) */
  /* WŁASNE FILMY BRANŻ: true = branża ma swój film (film-<grupa>.mp4, film-intro-<grupa>.mp4, foto-film-<grupa>.jpg / -m.jpg); false = wspólny film ogólny */
  window.FLM_BRANZ_FILM={fryzjer:true,uroda:true,masaz:true,stomatolog:true};
  var FILM_DUR={ogolne:10,fryzjer:10,uroda:10,masaz:6,stomatolog:10};
  var GROUPS=[{k:"fryzjer",pl:"Fryzjer",en:"Hairdresser",c:["fryzjer","barber"]},{k:"uroda",pl:"Uroda",en:"Beauty",c:["kosmetyka","paznokcie","brwi"]},{k:"masaz",pl:"Masaż",en:"Massage",c:["masaz"]},{k:"stomatolog",pl:"Stomatolog",en:"Dentist",c:["stomatolog"]}];
  function grpCats(g){for(var i=0;i<GROUPS.length;i++)if(GROUPS[i].k===g)return GROUPS[i].c;return []}
  function grpOf(k){for(var i=0;i<GROUPS.length;i++)if(GROUPS[i].k===k||GROUPS[i].c.indexOf(k)>=0)return GROUPS[i].k;return ""}
  function inGrp(s,g){var c=grpCats(g);return catsOf(s).some(function(k){return c.indexOf(k)>=0})}
  /* ikona salonu: na stronie grupy pierwsza jego usługa z tej grupy */
  function salonIc(s){var l=catsOf(s);if(branch){var c=grpCats(branch);for(var i=0;i<l.length;i++)if(c.indexOf(l[i])>=0)return catIc(l[i])}return catIc(l[0])}
  function catsOf(s){var l=String((s&&s.category)||"fryzjer").split(",").filter(function(x){return x&&CATS.some(function(c){return c.k===x})});return l.length?l:["fryzjer"]}
  function noPrice(s){return !!s&&catsOf(s).indexOf("stomatolog")>=0}
  function readCats(p){var o=[];CATS.forEach(function(c){var e=document.getElementById(p+c.k);if(e&&e.checked)o.push(c.k)});return o}
  function catPick(p,sel){return '<div class="field"><span style="display:block;font-weight:500;font-size:14px;margin-bottom:4px" id="'+p+'lab">'+tr("Rodzaj usług")+'</span><div class="catpick" role="group" aria-labelledby="'+p+'lab">'+CATS.map(function(c){return '<label class="chk" for="'+p+c.k+'"><input type="checkbox" id="'+p+c.k+'"'+(sel.indexOf(c.k)>=0?' checked':'')+'> '+chipIc(c.k)+esc(catName(c.k))+'</label>'}).join("")+'</div><p class="hint">'+tr("Zaznacz wszystko, co oferuje salon.")+'</p></div>'}
  function catTags(s){return '<div class="cats">'+catsOf(s).map(function(c){return '<span class="tag"><span class="ci">'+ic(catIc(c))+'</span>'+esc(catName(c))+'</span>'}).join("")+'</div>'}
  function chipIc(k){return '<span class="chi">'+ic(catIc(k))+'</span>'}
  /* liczba wolnych terminów na każdy dzień (wszystkie zatwierdzone salony) */
  function dayCounts(){
    var c={all:0};
    allSlots().forEach(function(x){var s=salons[x.salonId];if(!pubOk(s)||isTaken(x)||isPast(x)||closedOn(s,x.date))return;var o=slotOff(x);if(o>=0&&o<NDAYS){c[o]=(c[o]||0)+1;c.all++}});
    return c;
  }
  function freeWord(n){
    if(LANG==="en")return n===1?"free slot":"free slots";
    var t=n%10,h=n%100;return n===1?"wolny termin":(t>=2&&t<=4&&(h<12||h>14))?"wolne terminy":"wolnych terminów";
  }
  /* kalendarz tygodnia dla klientów: dziś + 13 dni w dwóch rzędach, przy każdym dniu liczba wolnych terminów */
  function dayBar(){
    var c=dayCounts();
    if(!c.all&&dayF==="all")return "";
    var h='<div class="week"><div class="weekhead" data-tiphost="1"><b>'+tr("Najbliższe 14 dni")+tipB(tr("Liczba w kółku = wolne terminy tego dnia."))+'</b><button type="button" class="weekall" data-cday="all" aria-pressed="'+(dayF==="all")+'">'+tr("Wszystkie")+'<span class="n">'+c.all+'</span></button></div><div class="weekgrid" role="group" aria-label="'+tr("Dzień")+'">';
    for(var i=0;i<NDAYS;i++){
      var d=new Date();d.setDate(d.getDate()+i);
      var ds=ymd(d),n=c[i]||0,hol=holidayName(ds),we=d.getDay()===0||d.getDay()===6,sel=dayF===String(i);
      var wd=i===0?tr("Dziś"):i===1?tr("Jutro"):d.toLocaleDateString(lc(),{weekday:"short"}).replace(".","");
      wd=wd.charAt(0).toUpperCase()+wd.slice(1);
      var ws=i===0?wd:(LANG==="en"?["Su","Mo","Tu","We","Th","Fr","Sa"]:["Nd","Pn","Wt","Śr","Cz","Pt","So"])[d.getDay()];
      var full=dayDate(i)+(hol?", "+hol:"")+": "+n+" "+freeWord(n);
      h+='<button type="button" class="wday'+(n?'':' none')+(we||hol?' we':'')+(i===0?' today':'')+'" data-cday="'+i+'" aria-pressed="'+sel+'"'+(!n&&!sel?' disabled':'')+' aria-label="'+esc(full)+'" title="'+esc(full)+'">'+
        '<span class="wn"><span class="wl">'+esc(wd)+'</span><span class="ws">'+esc(ws)+'</span></span><span class="wdn">'+d.getDate()+'</span><span class="wmo">'+esc(d.toLocaleDateString(lc(),{month:"short"}).replace(".",""))+'</span>'+(hol?'<span class="whol">'+tr("święto")+'</span>':'')+
        (n?'<span class="wc" aria-hidden="true">'+n+'</span>':'')+'</button>';
    }
    return h+'</div></div>';
  }
  /* święta w Polsce (stałe i ruchome); podpowiedź w kalendarzach */
  function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(y,Math.floor(n/31)-1,n%31+1)}
  var HOLY={};
  function holidays(y){
    if(HOLY[y])return HOLY[y];
    var o={};
    [["01-01","Nowy Rok"],["01-06","Trzech Króli"],["05-01","Święto Pracy"],["05-03","Święto Konstytucji 3 Maja"],["08-15","Wniebowzięcie NMP"],["11-01","Wszystkich Świętych"],["11-11","Święto Niepodległości"],["12-24","Wigilia"],["12-25","Boże Narodzenie"],["12-26","Drugi dzień świąt"]].forEach(function(f){o[y+"-"+f[0]]=f[1]});
    var e=easter(y);[[0,"Wielkanoc"],[1,"Poniedziałek Wielkanocny"],[49,"Zielone Świątki"],[60,"Boże Ciało"]].forEach(function(f){var d=new Date(e);d.setDate(d.getDate()+f[0]);o[ymd(d)]=f[1]});
    return HOLY[y]=o;
  }
  function holidayName(ds){var n=holidays(+String(ds).slice(0,4))[ds];return n?tr(n):""}
  /* dzień zamknięty: ręcznie (święto, urlop) albo wg godzin otwarcia z profilu (np. niedziela).
     Wyjątek "otwarte mimo wolnego dnia tygodnia" zapisujemy w closed_days jako "+RRRR-MM-DD". */
  function closedList(s){return s&&Array.isArray(s.closedDays)?s.closedDays:[]}
  function closedManual(s,ds){return closedList(s).indexOf(ds)>=0}
  function weeklyClosed(s,ds){
    if(!s||!Array.isArray(s.hours)||s.hours.length!==7)return false;
    var p=String(ds).split("-"),d=new Date(+p[0],+p[1]-1,+p[2]),h=s.hours[(d.getDay()+6)%7];
    return !!(h&&h.closed);
  }
  /* salon „przyjmuje od ręki”: dzień (przesunięcie od dziś) i godziny otwarcia, gdy tego dnia jest otwarty */
  function walkHours(s,o){
    if(!s||!s.walkin||!Array.isArray(s.hours)||s.hours.length!==7)return null;
    var ds=dateOf(o);if(closedOn(s,ds))return null;
    var p=ds.split("-"),h=s.hours[(new Date(+p[0],+p[1]-1,+p[2]).getDay()+6)%7];
    if(!h||h.closed||!h.from||!h.to)return null;
    if(o===0&&nowMin()>=toMin(h.to)-15)return null;
    return {o:o,h:h};
  }
  function walkFor(s){
    if(dayF!=="all")return walkHours(s,parseInt(dayF,10));
    for(var o=0;o<NDAYS;o++){var w=walkHours(s,o);if(w)return w}
    return null;
  }
  function openedOn(s,ds){return closedList(s).indexOf("+"+ds)>=0}
  function closedOn(s,ds){return !!s&&(closedManual(s,ds)||(weeklyClosed(s,ds)&&!openedOn(s,ds)))}
  function initials(n){var w=String(n||"").replace(/["„”]/g,"").trim().split(/\s+/).filter(Boolean);return ((w[0]||"?").charAt(0)+(w[1]?w[1].charAt(0):"")).toUpperCase()}
  function logoHtml(s,cls){
    cls="slogo"+(cls?" "+cls:"");
    if(s&&s.logoUrl)return '<img class="'+cls+'" src="'+esc(s.logoUrl)+'" alt="" loading="lazy" decoding="async">';
    return '<span class="'+cls+' ini" aria-hidden="true">'+esc(initials(s&&s.name))+'</span>';
  }
  /* zdjęcia salonu: kind "salon" (wnętrze) i "work" (prace, np. fryzury) */
  var PHOTO_MAX={salon:6,work:12};
  function photosOf(s,kind){var l=(s&&Array.isArray(s.photos))?s.photos.filter(function(p){return p&&p.url}):[];return kind?l.filter(function(p){return p.kind===kind}):l}
  function galleryOf(s){return photosOf(s,"work").concat(photosOf(s,"salon"))}
  function kindName(k){return k==="salon"?tr("Zdjęcia salonu"):tr("Nasze realizacje")}
  function svcName(n){return n===DEFAULT_SVC_NAME?tr("Usługi w salonie"):n}
  window.FLM_T=tr;
  var NDAYS=14, CAL_MONTHS=6, DAYS=[], WD=[]; /* terminy: dziś + 13 kolejnych dni (2 tygodnie) */
  function dayShort(i){var d=new Date();d.setDate(d.getDate()+i);var w=d.toLocaleDateString(lc(),{weekday:"short"}).replace(".","");return w.charAt(0).toUpperCase()+w.slice(1)+" "+d.getDate()+"."+pad(d.getMonth()+1)}
  function dayHead(o){if(o<2)return '<b>'+DAYS[o]+'</b> '+esc(dayDate(o));var d=new Date();d.setDate(d.getDate()+o);return '<b>'+esc(d.toLocaleDateString(lc(),{weekday:"long"}))+'</b> '+esc(d.toLocaleDateString(lc(),{day:"numeric",month:"long"}))}
  function setNames(){DAYS=[];for(var i=0;i<NDAYS;i++)DAYS.push(i===0?tr("Dziś"):i===1?tr("Jutro"):dayShort(i));WD=[tr("Poniedziałek"),tr("Wtorek"),tr("Środa"),tr("Czwartek"),tr("Piątek"),tr("Sobota"),tr("Niedziela")]}
  setNames();
  var PLACES=[
    {k:"centrum",n:"Centrum (Plac 3 Maja)",lat:51.0677,lng:19.4451},
    {k:"dworzec",n:"Okolice dworca",lat:51.0715,lng:19.4400},
    {k:"polnoc",n:"Północ miasta",lat:51.0820,lng:19.4450},
    {k:"poludnie",n:"Południe miasta",lat:51.0540,lng:19.4480},
    {k:"wschod",n:"Wschód miasta",lat:51.0680,lng:19.4800},
    {k:"zachod",n:"Zachód miasta",lat:51.0670,lng:19.4100}
  ];

  /* ---------- stan ---------- */
  var db=null, canWrite=null, dbMissing=false, loadSlow=false, loadErr=false;
  var salons={}, slots={}, ready={s:false,t:false}, slotsFirst=true;
  /* v155: administrator działa za salon (actFor = id salonu, actView = add|mine); sid() = salon, którego terminy edytujemy */
  var actFor=null, actView="add";
  function sid(){if(isAdmin&&actFor&&salons[actFor])return actFor;if(qmode())return qt.id;return curId}
  /* v156: szybki link salonu #t/<kod> – dodawanie terminów bez logowania; kod zapamiętany w localStorage "flm_qt" */
  var qt=null;try{var q0=localStorage.getItem("flm_qt");if(q0&&/^[a-f0-9]{64}$/.test(q0))qt={tok:q0,id:null,name:"",busy:false,err:false}}catch(e){}
  function qmode(){return !!(mode==="salon"&&!curId&&qt&&qt.id&&salons[qt.id])}
  function qSet(tok){if(qt&&qt.tok===tok)return;qt={tok:tok,id:null,name:"",busy:false,err:false};actView="add";try{localStorage.setItem("flm_qt",tok)}catch(e){}}
  function qClear(){qt=null;try{localStorage.removeItem("flm_qt")}catch(e){}}
  async function qOpen(){
    if(!qt||qt.id||qt.busy||!window.FLM_QUICK)return;
    qt.busy=true;qt.err=false;var q=qt;
    try{var r=await window.FLM_QUICK.open(q.tok);if(!r||!r.salon_id)throw new Error("bad_link");q.id=r.salon_id;q.name=r.name||""}
    catch(e){if(String(e&&e.message||"").indexOf("bad_link")>=0){if(qt===q)qClear();toast(tr("Ten szybki link już nie działa. Poproś o nowy."))}else q.err=true}
    q.busy=false;render();
  }
  /* ekran profilu i ustawień: salon zalogowany albo ten, za który działa administrator (stałe id na czas zapisu) */
  function eid(){return acting()?actFor:curId}
  function profOn(){return !!(mode==="salon"&&curId&&(acting()?actView==="prof":sview==="profil"))}
  function acting(){return !!(isAdmin&&actFor&&salons[actFor])}
  var mode="client", sview="kal", rezFrom="kal", mineFrom="kal", psOpen={}, curId=null, loginMode="login", profDirty=false, profSaving=null, isAdmin=false, adminChecked=null, adminReports={}, adminReq=[], adminRepT=0, reported={};
  var user=null, locState="idle";
  var cview="find", catF="all", catQ="", catOpen={};
  var dayF="all", q="", restoreId=null, loginInfo="", editState=null;
  var addState={day:0,calM:0,time:"",to:"",kind:"range",svc:"",promo:""};
  function telHref(p){var d=String(p||"").replace(/\D/g,"");if(d.length===11&&d.indexOf("48")===0)d=d.slice(2);return "tel:"+(d.length===9?"+48":"")+d}
  /* SMS: tylko na polskie numery komórkowe (na stacjonarny, np. 44…, SMS nie dojdzie) */
  function plDigits(p){var d=String(p||"").replace(/\D/g,"");if(d.length===11&&d.indexOf("48")===0)d=d.slice(2);return d}
  function canSms(p){var d=plDigits(p);return d.length===9&&/^(45|50|51|53|57|60|66|69|72|73|78|79|88)/.test(d)}
  /* administrator może wyłączyć SMS-y klientów do salonu (salons.sms_off) */
  function smsOk(s){return !s.smsOff&&canSms(s.phone)}
  function smsHref(p,body){return "sms:+48"+plDigits(p)+(isIOS()?"&":"?")+"body="+encodeURIComponent(body)}
  /* treść SMS zawsze po polsku – czyta ją salon */
  function smsBody(s,x){
    var p=String(x.date).split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);
    var day=d.toLocaleDateString("pl-PL",{weekday:"long",day:"numeric",month:"long"});
    var what=isRange(x)?"wizyty: "+day+", godz. "+x.time+". Usługa: …":"terminu: "+(x.service===DEFAULT_SVC_NAME?"Usługi w salonie":x.service)+" ("+x.dur+" min), "+day+", godz. "+x.time+".";
    return "Dzień dobry, proszę o rezerwację "+what+" Termin z aplikacji Last Minute Radomsko. Proszę o potwierdzenie rezerwacji SMS-em. Dziękuję!";
  }
  function smsBodyGeneral(){return "Dzień dobry, proszę o umówienie wizyty. Usługa: … Proponowany termin: … Kontakt z aplikacji Last Minute Radomsko. Proszę o potwierdzenie terminu SMS-em. Dziękuję!"}

  /* ---------- narzędzia ---------- */
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function $(id){return document.getElementById(id)}
  function pad(n){return n<10?"0"+n:""+n}
  function toMin(t){var p=String(t).split(":");return parseInt(p[0],10)*60+parseInt(p[1],10)}
  function fromMin(m){return pad(Math.floor(m/60))+":"+pad(m%60)}
  function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
  function zl(n){return String(n).replace(".",LANG==="en"?".":",")+" "+tr("zł")}
  /* ceny: tryb "exact" (dokładna), "from" (od ... zł), "ask" (ustalana w salonie, opcjonalnie zniżka %) */
  /* usługa podstawowa: zawsze dostępna dla każdego salonu (nie jest zapisywana w bazie, nie można jej usunąć) */
  var DEFAULT_SVC={id:"default",name:"Usługi fryzjerskie",dur:30,price:null,pm:"ask"};
  function allSvc(s){return [DEFAULT_SVC].concat((s&&s.services)||[])}
  function modeOf(o){return (o&&(o.priceMode||o.pm))||"exact"}
  function pz(n,m){return (m==="from"?tr("od "):"")+zl(n)}
  function priceLabel(o){var m=modeOf(o);return m==="ask"?tr("cena w salonie"):pz(o.price,m)}
  function offPct(x){var m=modeOf(x);if(m==="ask")return x.promoPct||0;return(x.promo!=null&&x.price)?Math.round((1-x.promo/x.price)*100):0}
  function priceText(o){
    var m=modeOf(o);
    if(m==="ask")return tr("cena ustalana w salonie")+(o.promoPct?tr(", zniżka −{0}%",[o.promoPct]):"");
    return o.promo!=null?pz(o.promo,m)+tr(" zamiast ")+pz(o.price,m):pz(o.price,m);
  }
  function promoCheck(sv,raw){
    raw=String(raw==null?"":raw).trim();
    var m=modeOf(sv);
    if(!raw)return {promo:null,pct:null};
    var n=num(raw);
    if(m==="ask"){
      if(n==null||n<1||n>90||Math.floor(n)!==n)return {err:tr("Zniżka musi być liczbą całkowitą od 1 do 90 (%), np. 30.")};
      return {promo:null,pct:n};
    }
    if(n==null||n<=0)return {err:tr("Cena promocyjna musi być liczbą, np. 70.")};
    if(n>=sv.price)return {err:tr("Cena promocyjna powinna być niższa niż regularna ({0}).",[priceLabel(sv)])};
    return {promo:n,pct:null};
  }
  function num(v){if(v==null||v==="")return null;var n=parseFloat(String(v).replace(",","."));return isNaN(n)?null:n}
  function ymd(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
  function dateOf(off){var d=new Date();d.setDate(d.getDate()+off);return ymd(d)}
  function offsetOf(s){var p=String(s).split("-"),a=new Date(+p[0],+p[1]-1,+p[2]),n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((a-n)/864e5)}
  function dayDate(off){var d=new Date();d.setDate(d.getDate()+off);return d.toLocaleDateString(lc(),{weekday:"long",day:"numeric",month:"long"})}
  function todayIdx(){return (new Date().getDay()+6)%7}
  function km(a){return a<1?(Math.round(a*100)*10)+" m":(Math.round(a*10)/10).toString().replace(".",LANG==="en"?".":",")+" km"}
  function hav(la1,ln1,la2,ln2){
    var R=6371,r=Math.PI/180,a1=(la2-la1)*r,a2=(ln2-ln1)*r;
    var a=Math.sin(a1/2)*Math.sin(a1/2)+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin(a2/2)*Math.sin(a2/2);
    return 2*R*Math.asin(Math.sqrt(a));
  }
  function dist(lat,lng){return user?hav(user.lat,user.lng,lat,lng):null}
  /* położenie salonu z adresu (OpenStreetMap Nominatim); tylko okolice Radomska */
  async function geoQuery(q){
    var tm=null;
    try{
      var ctrl=new AbortController();tm=setTimeout(function(){ctrl.abort()},9000);
      var r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=pl&accept-language="+LANG+"&viewbox=18.85,51.45,20.05,50.70&q="+encodeURIComponent(q),{headers:{"Accept":"application/json"},signal:ctrl.signal});
      if(!r.ok)return null;
      var j=await r.json();if(!j||!j.length)return null;
      var lat=parseFloat(j[0].lat),lng=parseFloat(j[0].lon);
      if(isNaN(lat)||isNaN(lng))return null;
      if(hav(lat,lng,PLACES[0].lat,PLACES[0].lng)>40)return null;
      return {lat:lat,lng:lng};
    }catch(e){return null}
    finally{clearTimeout(tm)}
  }
  /* położenie salonu z adresu (OpenStreetMap Nominatim): Radomsko i okolice (do 40 km) */
  async function geocode(addr){
    var full=withCity(addr),g=await geoQuery(full);
    if(g)return g;
    var i=full.lastIndexOf(",");
    if(i>0){var town=full.slice(i+1).trim();g=town?await geoQuery(town):null;if(g){g.approx=true;return g}}
    return null;
  }
  function legacyGeo(s){return s.lat==null||s.lng==null||PLACES.some(function(p){return p.lat===s.lat&&p.lng===s.lng})}
  var geoTried=false;
  async function maybeGeo(){
    if(geoTried||!curId||!db||canWrite===false)return;
    var s=salons[curId];if(!s)return;
    geoTried=true;
    if(!(s.address||"").trim()||!legacyGeo(s))return;
    var g=await geocode(s.address);if(!g)return;
    try{
      await db.doc("salons/"+curId).update({lat:g.lat,lng:g.lng});
      salons[curId]=Object.assign({},salons[curId],{lat:g.lat,lng:g.lng});
      toast(tr("Ustaliliśmy położenie salonu na podstawie adresu."));
    }catch(e){}
  }
  /* v198: bez pytania przy wejściu – sami ustalamy położenie tylko wtedy, gdy zgoda była dana wcześniej; pytanie dopiero po dotknięciu „Pokaż odległość” */
  function locAuto(){
    locState="off";
    try{navigator.permissions.query({name:"geolocation"}).then(function(p){if(p.state==="granted"&&locState==="off"){locate();keepFocus(render)}}).catch(function(){})}catch(e){}
  }
  function locate(tap){
    if(!navigator.geolocation){locState="denied";return}
    locState="loading";
    try{navigator.geolocation.getCurrentPosition(
      function(p){user={lat:p.coords.latitude,lng:p.coords.longitude};locState="ok";keepFocus(render)},
      function(){locState="denied";keepFocus(render);if(tap)toast(tr("Zezwól na lokalizację, a pokażemy odległość do salonów."))},
      {timeout:10000,maximumAge:300000})}
    catch(e){locState="denied"}
  }
  var toastTimer;
  /* czas zależy od długości tekstu (6–12 s); dotknięcie zamyka komunikat wcześniej */
  function toast(t){var el=$("toast");t=String(t==null?"":t);el.textContent=t;el.classList.add("on");clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.classList.remove("on")},Math.max(6000,Math.min(12000,2500+t.length*85)))}
  if($("toast"))$("toast").addEventListener("click",function(){clearTimeout(toastTimer);this.classList.remove("on")});
  function errMsg(e){
    var c=e&&e.code;
    if(c==="name_taken")return tr("Salon o takiej nazwie już istnieje.");
    var em=String(e&&e.message||"");
    if(em.indexOf("bad_link")>=0)return tr("Ten szybki link już nie działa. Poproś o nowy.");
    if(em.indexOf("overlap")>=0)return tr("Ten czas nachodzi na inny termin. Wybierz inną godzinę.");
    if(em.indexOf("bad_date")>=0)return tr("Wybierz dzień z najbliższych 14 dni.");
    if(/\bpast\b/.test(em))return tr("Ta godzina już minęła. Wybierz późniejszą godzinę albo inny dzień.");
    if(/\blimit\b/.test(em))return tr("Dziś dodano już dużo terminów z tego linku. Spróbuj jutro albo zaloguj się.");
    if(em.indexOf("no_slot")>=0)return tr("Tego terminu już nie ma.");
    if(em.indexOf("too_many_slots")>=0)return tr("Masz już 300 przyszłych terminów – to maksimum. Usuń stare albo zajęte terminy.");
    if(em.indexOf("check constraint")>=0)return tr("Któreś pole jest za długie albo ma zły format. Skróć tekst i spróbuj ponownie.");
    if(c==="forbidden")return tr("Brak uprawnień. Zaloguj się ponownie jako ten salon.");
    if(c==="invalid_argument")return tr("Zapis odrzucony. Sprawdź, czy twoje konto ma prawo zapisu w tej aplikacji.");
    if(c==="quota_exceeded")return tr("Baza danych jest pełna. Usuń stare dane.");
    if(c==="resource_exhausted")return tr("Za dużo operacji naraz. Spróbuj za chwilę.");
    return tr("Nie udało się zapisać. Spróbuj ponownie.");
  }
  function needWrite(){if(canWrite===false){toast(tr("Twoje konto ma tylko podgląd, więc nie może zapisywać zmian."));return false}if(!db){toast(tr("Baza danych jest niedostępna."));return false}return true}
  function keepFocus(fn){
    var a=document.activeElement,id=a&&a.id,s=null,e=null;
    try{s=a.selectionStart;e=a.selectionEnd}catch(x){}
    fn();
    if(id){var n=$(id);if(n&&n!==document.activeElement){try{n.focus();if(s!=null)n.setSelectionRange(s,e)}catch(x){}}}
  }
  function slug(n){
    var m={"ą":"a","ć":"c","ę":"e","ł":"l","ń":"n","ó":"o","ś":"s","ź":"z","ż":"z"};
    var s=n.toLowerCase().replace(/[ąćęłńóśźż]/g,function(c){return m[c]}).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);
    return s||"salon";
  }
  function withCity(a){a=String(a||"").trim();if(!a)return "Radomsko";return(a.indexOf(",")>=0||/radomsko/i.test(a))?a:a+", Radomsko"}
  /* tylko linki http(s) – blokada „javascript:” i podobnych */
  function safeHref(u){u=String(u||"").trim();return /^https?:\/\/[^\s"'<>]+$/i.test(u)?u:""}
  function mapLink(a){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(withCity(a))}
  function toEmail(v){return v.indexOf("@")>=0?v:v+"@"+((window.FLM_CONFIG&&window.FLM_CONFIG.loginDomain)||"salony.invalid")}
  var LOGIN_RE=/^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/;
  function nameKey(n){return n.trim().toLowerCase().replace(/\s+/g," ")}
  function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(b){return ("0"+b.toString(16)).slice(-2)}).join("")}
  async function sha(s){return hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))}
  function newSalt(){var a=new Uint8Array(12);crypto.getRandomValues(a);return hex(a)}

  /* ---------- terminy ---------- */
  function slotOff(x){return offsetOf(x.date)}
  /* zakres wolnych godzin = termin bez usługi i bez ceny (service = ""), trwa do godziny końca */
  function isRange(x){return !x.service}
  function endOf(x){return fromMin(toMin(x.time)+x.dur)}
  function slotLabel(x){var w=x.vis||(visOf(x.id)||{}).name;if(w)return tr("wizyta: {0}",[w]);return x.service?svcName(x.service):tr("wolne godziny")}
  function isPast(x){var o=slotOff(x);return o<0||(o===0&&(isRange(x)?toMin(x.time)+x.dur:toMin(x.time))<=nowMin())}
  function minsUntil(x){return slotOff(x)*1440+toMin(x.time)-nowMin()}
  function eff(x){return x.promo!=null?x.promo:x.price}
  function allSlots(){return Object.keys(slots).map(function(k){return slots[k]})}
  function ownSlots(){var id=sid();return allSlots().filter(function(x){return x.salonId===id})}
  function sortSlots(a,b){return a.date<b.date?-1:a.date>b.date?1:toMin(a.time)-toMin(b.time)}
  function priceHtml(x){
    var m=modeOf(x);
    if(m==="ask")return '<span class="ask">'+tr("Cena ustalana w salonie")+'</span>';
    return x.promo!=null?'<s>'+pz(x.price,m)+'</s><b>'+pz(x.promo,m)+'</b>':'<b>'+pz(x.price,m)+'</b>';
  }
  function isTaken(x){return !!(x.taken||x.booked)}

  /* ---------- połączenie z bazą ---------- */
  async function init(){
    var hh=(location.hash||"").replace("#","");
    if(hh.indexOf("adm-")===0){mode="salon";pendingAdm=hh}
    else if(hh==="mine"||hh==="add"||hh==="kal"||hh==="rez"||hh==="szuk"){mode="salon";sview=hh;pendingS=hh}
    else if(hh==="kontakt"){pendingCt=true;pendingS="kontakt"}
    render();
    var userNs=null;
    try{if(window.claude&&window.claude.use)userNs=await window.claude.use("user")}catch(e){}
    try{if(userNs)canWrite=await userNs.can("data.write")}catch(e){}
    try{if(window.claude&&window.claude.use)db=await window.claude.use("db")}catch(e){db=null}
    if(!db){dbMissing=true;render();return}
    trackView();
    setTimeout(function(){if(!(ready.s&&ready.t)){loadSlow=true;renderBanner()}},10000);
    function onErr(e){loadErr=true;renderBanner()}
    if(window.FLM_AUTH){window.FLM_AUTH.current().then(function(u){if(u){restoreId=u.id;pruneOld(u.id);if(salons[u.id]&&!curId){curId=u.id;render()}
      /* konto z innego obszaru (np. administrator) nie ma swojego wiersza na liście tej strony – dociągamy je */
      else if(!curId&&CITY!=="radomsko")return db.collection("salons").doc(u.id).get().then(function(d){if(d.exists&&!curId&&restoreId===u.id){salons[u.id]=Object.assign({id:u.id},d.data());curId=u.id;afterData();render()}})}}).catch(function(){})}
    refreshMe();
    setTimeout(function(){annLoad(true)},2500);
    db.collection("salons").onSnapshot(onSalons,onErr);
    db.collection("slots").onSnapshot(onSlots,onErr);
    render();
  }
  var CITY=(window.FLM_CONFIG&&window.FLM_CONFIG.city)||"radomsko",FILMS=!(window.FLM_CONFIG&&window.FLM_CONFIG.films===false);
  function onSalons(snap){
    var m={};
    snap.docs.forEach(function(d){if(d.exists){var x=Object.assign({id:d.id},d.data());if((x.city||"radomsko")===CITY||d.id===curId||d.id===restoreId)m[d.id]=x}});
    if(curId&&!m[curId]&&salons[curId])m[curId]=salons[curId];
    salons=m;ready.s=true;
    if(restoreId&&salons[restoreId]&&!curId)curId=restoreId;
    afterData();
  }
  function onSlots(snap){
    var old=slots,m={};
    snap.docs.forEach(function(d){if(d.exists){m[d.id]=Object.assign({id:d.id},d.data())}});
    slots=m;ready.t=true;
    slotsFirst=false;afterData();
  }
  function afterData(){
    renderBanner();
    maybeGeo();
    checkAdmin();
    if(mode==="salon"&&!curId&&!qt)return;
    if(profOn()||mode==="salon"&&!acting()&&sview==="profil")return;
    keepFocus(render);
  }

  /* ---------- baner stanu ---------- */
  function renderBanner(){
    var h="";
    if(dbMissing){var st=window.FLM_STATUS,why=st==="no-config"?tr("Nie znaleziono pliku config.js. Wgraj go do repozytorium na GitHub razem z pozostałymi plikami."):st==="placeholder"?tr("W pliku config.js nie ma jeszcze klucza projektu Supabase. Wklej adres projektu (Project URL) i klucz (Publishable key) i wgraj plik ponownie."):st==="no-lib"?tr("Nie wczytała się biblioteka Supabase. Sprawdź, czy plik supabase.js jest wgrany do repozytorium na GitHub obok index.html, i sprawdź połączenie z internetem."):tr("Sprawdź połączenie z internetem i plik config.js.");h='<div class="note warn"><b>'+tr("Aplikacja nie jest połączona z bazą danych.")+'</b> '+esc(why)+'</div>'}
    else if(loadErr)h='<div class="note warn">'+tr("Nie udało się wczytać danych z bazy. Odśwież stronę.")+'</div>';
    else if(loadSlow&&!(ready.s&&ready.t))h='<div class="note warn">'+tr("Dane ładują się dłużej niż zwykle. Sprawdź połączenie z internetem.")+'</div>';
    else if(canWrite===false)h='<div class="note warn">'+tr("Twoje konto ma tylko podgląd: możesz przeglądać oferty, ale nie możesz zmieniać danych salonu.")+'</div>';
    $("banner").innerHTML=h;
  }

  /* ---------- szkielet ---------- */
  /* klient z umówioną wizytą: pasek nad nagłówkiem strony; dotknięcie prowadzi do „Moje rezerwacje” */
  function wizTop(){
    var el=$("wizTop"),h="",l=mode==="client"&&!dbMissing&&me.st==="client"&&cview!=="moje"?myActive().sort(function(a,b){return slotStartMs(a)-slotStartMs(b)}):[],b=l[0];
    if(b){var w=bkWhen(b);h='<button type="button" class="wiztop" id="wizBtn">'+ic(IC2_CAL)+'<span class="wizt"><small>'+(b.status==="pending"?tr("Czeka na potwierdzenie"):tr("Twoja wizyta"))+(l.length>1?' · '+tr("razem {0}",[l.length]):'')+'</small><b>'+esc(w.charAt(0).toUpperCase()+w.slice(1))+'</b><span>'+esc(b.salon_name||"")+(b.service?' · '+esc(svcName(b.service)):'')+'</span></span><i aria-hidden="true"></i></button>'}
    if(!el){if(!h)return;var x=$("hero");if(!x)return;el=document.createElement("div");el.id="wizTop";x.parentNode.insertBefore(el,x)}
    if(el.innerHTML!==h&&el._h!==h){el.innerHTML=h;el._h=h}
  }
  function render(){
    try{ntBell()}catch(e){}
    try{wizTop()}catch(e){}
    setNames();
    try{dolPaint()}catch(e){}
    $("modeC").setAttribute("aria-pressed",mode==="client");
    $("modeS").setAttribute("aria-pressed",mode==="salon");uTryb();
    var hero=$("hero");if(hero)hero.hidden=(mode==="salon"&&(!!curId||!!qt))||(mode==="client"&&cview==="moje")||pr()||uLog();
    paintHero();
    renderBanner();
    var kh=$("kotSalon");if(kh)kh.hidden=!(!pr()&&!uLog()&&mode==="salon"&&LANG==="pl"&&!kotUkryty()&&!isAdmin&&!qmode()&&!dbMissing);
    var ka=$("kotAdmin");if(ka)ka.hidden=!(mode==="salon"&&LANG==="pl"&&!kotUkryty()&&isAdmin&&!acting()&&!dbMissing);
    slAccSet("");
    if(dbMissing){$("app").innerHTML="";return}
    if(mode==="client")renderClient();else renderSalon();
    try{if(seenIO)seenIO.disconnect();if(mode==="client")setTimeout(seenObserve,0)}catch(e){}
    backSync();
  }
  /* ---------- układ uproszczony (v201) ----------
     Wybór w „Wygląd” → „Układ” (localStorage "flm_uklad" = "prosty", atrybut data-uklad na <html>). Domyślnie klasyczny.
     pr() = czy teraz rysujemy uproszczony: klient oraz zalogowany salon; administrator, szybki link i logowanie salonu zawsze klasycznie. */
  function upr(){return document.documentElement.getAttribute("data-uklad")==="prosty"}
  function pr(){return upr()&&!dbMissing&&(mode==="client"||!!(curId&&!isAdmin&&salons[curId]))}
  var qf={};
  /* v202: salon bez zalogowania w układzie uproszczonym (krótsza strona z logowaniem) */
  function uLog(){return upr()&&!dbMissing&&mode==="salon"&&!curId&&!qt}
  /* v202: ekran startowy salonu: „Start” w uproszczonym, Kalendarz w klasycznym */
  function sHome(){return upr()&&!isAdmin?"start":"kal"}
  /* v202: przełącznik „Jestem klientem / Jestem salonem” (w klasycznym zostają stare napisy) */
  var uTr=false;
  function uTryb(){
    var u=(pr()||uLog())&&!isAdmin;document.body.classList.toggle("ulog",uLog());if(!u&&!uTr)return;uTr=u;
    [["modeC","Jestem klientem"],["modeS","Jestem salonem"]].forEach(function(x){var b=$(x[0]),t=u?tr(x[1]):ST[x[0]][LANG];if(b&&b.textContent!==t)b.textContent=t});
  }
  /* v202: zalogowany salon po otwarciu aplikacji od razu widzi swój panel, a nie widok klienta. Nie dotyczy administratora,
     linków (#s/…, #fryzjer, #moje …) ani sytuacji, gdy ktoś zdążył już czegoś dotknąć. */
  var uByl=(location.hash||"").length>1;
  function uCzeka(){return upr()&&!uByl&&!!restoreId&&!!salons[restoreId]&&ntAdmDone!==restoreId&&!!window.FLM_ADMIN}
  function uDoSalonu(){if(uByl)return;uByl=true;if(!upr()||mode!=="client")return;if(curId&&!isAdmin&&salons[curId]){mode="salon";sview="start"}render()}
  document.addEventListener("pointerdown",function(){if(uByl)return;var c=uCzeka();uByl=true;if(c)setTimeout(render,0)},true);
  setTimeout(function(){if(uCzeka()){uByl=true;render()}},5000);
  window.FLM_UKLAD={get:function(){return upr()?"prosty":""},set:function(v){
    try{if(v)localStorage.setItem("flm_uklad","prosty");else localStorage.removeItem("flm_uklad")}catch(e){}
    if(v)document.documentElement.setAttribute("data-uklad","prosty");else document.documentElement.removeAttribute("data-uklad");
    qf={};if(!pr()&&cview==="wiecej")cview="find";addState.cal=false;rcal.all=false;if(!v&&sview==="start")sview="kal";
    guardLeave(function(){render();toast(v?tr("Włączony układ uproszczony. Zmienisz go w „Więcej” → „Wygląd i układ”."):tr("Włączony układ klasyczny."))})}};
  /* ulubione salony: tylko na tym telefonie */
  var ulub=[];try{ulub=JSON.parse(localStorage.getItem("flm_ulub")||"[]");if(!Array.isArray(ulub))ulub=[]}catch(e){ulub=[]}
  function isUl(id){return ulub.indexOf(id)>=0}
  var IC_HEART='<path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1z"/>';
  function ulBtn(s){return pr()?'<button type="button" class="ulb" data-ulub="'+esc(s.id)+'" aria-pressed="'+isUl(s.id)+'" aria-label="'+esc(tr("Ulubiony salon: {0}",[s.name]))+'">'+ic(IC_HEART)+'</button>':''}
  var IC_DOM='<path d="M3 11.500 12 4l9 7.500"/><path d="M5.500 9.500V20h13V9.500"/><path d="M10 20v-6h4v6"/>',IC_MENU='<path d="M4 7h16M4 12h16M4 17h16"/>',IC_PLUSO='<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',IC_PAL='<path d="M12 22a10 10 0 1 1 10-10c0 2.800-2.200 4-4 4h-2a2 2 0 0 0-1.500 3.300A1.600 1.600 0 0 1 12 22Z"/><path d="M7.500 11h.01M12 7h.01M16.500 11h.01"/>',IC_REP='<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/>';
  /* menu na dole i mały przycisk Minutka */
  function dolPaint(){
    var on=pr(),n=$("dolMenu");document.body.classList.toggle("dol",on);
    if(!on){if(n)n.remove();return}
    if(!n){n=document.createElement("nav");n.id="dolMenu";document.body.appendChild(n);n.addEventListener("click",function(e){if(e.target.closest("#kotFab")){if(window.KOTEK&&window.KOTEK.otworz)window.KOTEK.otworz(false);return}setTimeout(function(){try{window.scrollTo(0,0)}catch(e){}},0)})}
    var l,cur;
    if(mode==="client"){
      cur=cview==="help"?"wiecej":cview;var nb=unreadSum(myBk)||myActive().length;
      l=[["find",IC2_CLK,tr("Terminy"),0]].concat(mySlug?[]:[["all",IC2_STORE2,tr("Salony"),0]],[["moje",IC2_CAL,tr("Wizyty"),me.st==="client"?nb:0],["wiecej",IC_MENU,tr("Więcej"),ct.unread]]);
    }else{
      cur=sGrp();
      l=[["start",IC_DOM,tr("Start"),salPending().length+salReqNew()],["add",IC_PLUSO,tr("Dodaj"),0],["kal",IC2_CAL,tr("Kalendarz"),unreadSum(salBk)],["wiecej",IC_MENU,tr("Więcej"),ct.unread]];
    }
    if(LANG==="pl"&&!kotUkryty())l.splice(l.length-1,0,["kot"]);
    var h=l.map(function(x){if(x[0]==="kot")return '<button type="button" id="kotFab" aria-label="Zapytaj Minutka"><span><img src="minutek-stoi.webp" alt="" width="280" height="402"></span>Minutek</button>';return '<button type="button" '+(mode==="client"?'data-cview':'data-snav')+'="'+x[0]+'"'+(cur===x[0]?' aria-current="page"':'')+'><span>'+ic(x[1])+(x[3]?'<em class="badge">'+x[3]+'</em>':'')+'</span>'+x[2]+'</button>'}).join("");
    n.setAttribute("aria-label",tr("Menu główne"));n.style.gridTemplateColumns="repeat("+l.length+",minmax(0,1fr))";
    if(n._h!==h){n.innerHTML=h;n._h=h}
  }
  function mRow(at,i,t,st){return '<button class="mrow" type="button" '+at+'>'+ic(i)+'<span>'+t+(st?' <small>'+st+'</small>':'')+'</span><i aria-hidden="true">›</i></button>'}
  /* wiersze wspólne dla „Więcej” klienta i salonu */
  function uWiersze(){
    return mRow('data-lookopen="1"',IC_PAL,tr("Wygląd i układ"),upr()?tr("uproszczony"):tr("klasyczny"))+
      mRow('data-lang="'+(LANG==="pl"?"en":"pl")+'"',IC2_GLOBE,LANG==="pl"?"English":"Polski")+
      mRow('data-ntfopen="1"',IC2_BELL,tr("Powiadomienia"));
  }
  /* klient: ekran „Więcej” */
  function cWiecej(){
    var kto=me.st==="client"?'<div class="card pad uknt"><span class="uav" aria-hidden="true">'+esc(String(me.nick||"?").charAt(0).toUpperCase())+'</span><span><b>'+esc(me.nick)+'</b><small>'+tr("Konto klienta")+'</small></span><button class="btn ghost sm" type="button" id="cLogout">'+tr("Wyloguj")+'</button></div>':
      '<div class="card pad uknt"><span class="uav" aria-hidden="true">?</span><span><b>'+tr("Nie jesteś zalogowany.")+'</b><small>'+tr("Konto jest potrzebne tylko do rezerwacji.")+'</small></span><button class="btn sm" type="button" id="bkLoginOpen">'+(curId?tr("Zaloguj się jako klient"):tr("Zaloguj się"))+'</button></div>';
    var ws=curId&&salons[curId];
    return '<h2>'+tr("Więcej")+'</h2>'+kto+'<div class="card mrows kl">'+uWiersze()+mRow('data-cview="help"',IC2_CHAT,tr("Pomoc i kontakt")+(ct.unread?' <span class="badge">'+ct.unread+'</span>':''))+'</div>'+
      (ws?'':'<button type="button" class="usal" data-mode="salon">'+ic(IC2_STORE2)+'<span><b>'+tr("Prowadzisz salon?")+'</b><small>'+tr("Zaloguj się albo załóż darmowe konto")+'</small></span></button>')+addHomeHtml();
  }
  /* rodzaje usług w jednym rzędzie; dotknięcie wybranego pokazuje znów wszystkie */
  function uKat(){return '<nav class="ukat" aria-label="'+tr("Wybierz usługę")+'">'+GROUPS.map(function(g){var on=branch===g.k;return '<a href="#'+(on?"wszystkie":g.k)+'"'+(on?' aria-current="true"':'')+'>'+ic(catIc(g.k))+'<span>'+esc(catName(g.k))+'</span></a>'}).join("")+'</nav>'+(branch?'<p class="ulink"><a class="link" href="#wszystkie">← '+tr("Wszystkie usługi")+'</a></p>':'')}
  /* v202: „Kiedy?” – cztery duże przyciski; pasek 14 dni dopiero po „Inny dzień” */
  var uInny=false,uFil=false;
  function uKiedy(pasek){
    if(!pasek)return "";var inny=uInny||+dayF>1;
    return '<div class="ukiedy" role="group" aria-label="'+tr("Kiedy?")+'">'+[["all",tr("Wszystkie dni")],["0",tr("Dziś")],["1",tr("Jutro")]].map(function(x){return '<button type="button" data-cday="'+x[0]+'" aria-pressed="'+(!inny&&dayF===x[0])+'">'+x[1]+'</button>'}).join("")+'<button type="button" data-uinny="1" aria-pressed="'+inny+'">'+tr("Inny dzień")+'</button></div>'+(inny?'<div class="panel weekp"><div class="filters">'+pasek+'</div></div>':'');
  }
  function uFilBtn(){var n=["po16","reka","blisko","promo"].filter(function(k){return qf[k]}).length;return '<button type="button" class="btn ghost sm ufb" data-ufil="1" aria-expanded="'+(uFil||!!n)+'">'+ic(IC_FIL)+tr("Filtry")+(n?' ('+n+')':'')+'</button>'}
  var IC_FIL='<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>';
  function uFiltry(){return '<div class="ufil" role="group" aria-label="'+tr("Szybkie filtry")+'">'+[["po16",tr("Po 16")],["reka",tr("Od ręki")]].concat(mySlug?[]:[["blisko",tr("Najbliżej")]],[["promo",tr("Promocje")]]).map(function(f){return '<button type="button" data-qf="'+f[0]+'" aria-pressed="'+!!qf[f[0]]+'">'+f[1]+'</button>'}).join("")+'</div>'}
  function qfOn(){return !!(qf.po16||qf.reka||qf.promo)}
  function qfSlot(x){if(!pr())return true;if(qf.po16&&(isRange(x)?toMin(x.time)+x.dur<17*60:toMin(x.time)<16*60))return false;if(qf.promo&&!(x.promo!=null||x.promoPct))return false;return true}
  function qfWalk(w){if(!w||!pr())return w;if(qf.promo)return null;if(qf.po16&&toMin(w.h.to)<17*60)return null;return w}
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-ulub],[data-qf],[data-lookopen],[data-ntfopen],[data-qfclr],[data-visat],[data-rcalall],[data-calall],[data-uhour],[data-usvc],[data-urep],[data-uinny],[data-ufil],[data-cday],[data-cal],[data-udinny],[data-akind],[data-addmulti],[data-closeday]");if(!t)return;var d=t.dataset;
    /* te przyciski obsługuje główny kod – tu tylko zwijamy to, co było rozwinięte */
    if(d.cday){if(!t.closest(".weekgrid"))uInny=false;return}
    if(d.cal){if(t.closest(".udz"))addState.inny=false;return}
    if(d.akind||d.closeday||d.addmulti!=null){addState.adv=false;return}
    if(d.uinny){uInny=!(uInny||+dayF>1);dayF="all";render();return}
    if(d.ufil){if(uFil||qfOn()||qf.blisko){uFil=false;qf={}}else uFil=true;render();return}
    if(d.udinny){addState.inny=!(addState.inny||addState.day>1);if(!addState.inny&&addState.day>1){addState.day=0;addState.picked=false;addState.time="";addState.to=""}renderSalon();return}
    if(d.ulub){var i=ulub.indexOf(d.ulub);if(i>=0)ulub.splice(i,1);else ulub.push(d.ulub);try{localStorage.setItem("flm_ulub",JSON.stringify(ulub.slice(-100)))}catch(x){}var y=window.scrollY;render();try{window.scrollTo(0,y)}catch(x){}return}
    if(d.qf){qf[d.qf]=!qf[d.qf];if(d.qf==="blisko"&&qf.blisko&&!user)locate(true);render();return}
    if(d.qfclr){qf={};dayF="all";render();return}
    if(d.lookopen){try{window.scrollTo(0,0)}catch(x){}setTimeout(function(){var b=$("themeBtn"),p=$("lookPanel");if(b&&p&&p.hidden)b.click()},0);return}
    if(d.ntfopen){setTimeout(function(){var b=$("ntfBtn");if(b)b.click()},0);return}
    if(d.visat){visOpen(null,d.visat,+d.visdur||30);return}
    if(d.rcalall){rcal.all=!rcal.all;if(rcal.all)rcal.m=Math.max(-1,Math.min(5,monOf(rcal.d||dateOf(0))));render();return}
    if(d.calall){addState.cal=!addState.cal;addState.calM=null;if(!addState.cal&&addState.day>=NDAYS){addState.day=0;addState.picked=false}renderSalon();return}
    if(d.uhour){addState.touched=true;addState.time=d.uhour;var hh=hoursOn(salons[sid()],dateOf(addState.day)),en=hh?hh.b:1425;if(addState.kind==="range"&&toMin(addState.to)<=toMin(d.uhour))addState.to=fromMin(Math.max(toMin(d.uhour)+30,Math.min(en,toMin(d.uhour)+120,1425)));renderSalon();return}
    if(d.usvc){if(String(addState.svc)!==d.usvc)addState.promo="";addState.svc=d.usvc;renderSalon();return}
    if(d.urep){var o=uOst();if(!o)return;addState.adv=false;addState.kind=o.kind;addState.promo=o.promo||"";if(o.svc)addState.svc=o.svc;addState.time=o.time;addState.to=o.to||"";addState.touched=true;renderSalon();var f=$("addForm");if(f)f.scrollIntoView({block:"start"});return}
  });
  /* ostatnio opublikowany termin salonu (tylko na tym telefonie) */
  function uOst(){var o=null;try{o=JSON.parse(localStorage.getItem("flm_ost_"+sid())||"null")}catch(e){}if(!o||!o.time)return null;if(o.kind==="svc"&&!allSvc(salons[sid()]).some(function(x){return String(x.id)===String(o.svc)}))return null;return o}
  function uRepHtml(s){
    var o=pr()&&uOst();if(!o)return "";
    var v=o.kind==="svc"?allSvc(s).filter(function(x){return String(x.id)===String(o.svc)})[0]:null;
    return mRow('data-urep="1"',IC_REP,tr("Powtórz ostatni"),esc(v?svcName(v.name)+", "+o.time:tr("Wolne godziny")+" "+o.time+"–"+o.to));
  }
  /* 14 dni w dwóch rzędach zamiast miesiąca („Dodaj termin”) */
  function uDni(s){
    var mine={};ownSlots().forEach(function(x){if(!isTaken(x)&&!isPast(x))mine[x.date]=(mine[x.date]||0)+1});
    var h='<div class="cal"><div class="calgrid udni" role="group" aria-label="'+tr("Najbliższe 14 dni")+'">';
    for(var i=0;i<NDAYS;i++){var ds=dateOf(i),d=new Date();d.setDate(d.getDate()+i);var cl=closedOn(s,ds),hol=holidayName(ds),on=addState.multi?!!(addState.days||{})[ds]:i===addState.day;
      h+='<button type="button" class="cd win'+(on?' sel':'')+(cl?' closed':hol?' hol':'')+((d.getDay()+6)%7>=5?' we':'')+'" data-cal="'+ds+'" aria-pressed="'+on+'" aria-label="'+esc(dayDate(i)+(hol?", "+hol:"")+(cl?", "+tr("zamknięte"):""))+'"><span class="uw">'+esc(uWd(i,d))+'</span><span class="dn">'+d.getDate()+'</span>'+(mine[ds]&&!cl?'<span class="dc">'+mine[ds]+'</span>':'')+'</button>'}
    return h+'</div><p class="ulink"><button class="link" type="button" data-calall="1">'+tr("Cały kalendarz")+' ›</button></p></div>';
  }
  /* v202: „Którego dnia?” – Dziś, Jutro albo Inny dzień (dopiero wtedy 14 dni) */
  function uKtory(){
    var inny=addState.inny||addState.day>1;
    return '<p class="ukrok"><span>1</span>'+tr("Którego dnia?")+'</p><div class="udz" role="group" aria-label="'+tr("Którego dnia?")+'">'+[0,1].map(function(i){return '<button type="button" data-cal="'+dateOf(i)+'" aria-pressed="'+(!inny&&addState.day===i)+'">'+DAYS[i]+'</button>'}).join("")+'<button type="button" data-udinny="1" aria-pressed="'+!!inny+'">'+tr("Inny dzień")+'</button></div>';
  }
  /* v202: rzadziej używane rzeczy z „Dodaj termin” schowane pod jednym przyciskiem */
  function uMozl(s,close){
    return '<details class="card umore" id="umore"'+(addState.adv?' open':'')+'><summary>'+tr("Więcej możliwości")+'</summary><div class="mrows">'+(addState.day<NDAYS&&!closedOn(s,dateOf(addState.day))?uRepHtml(s):'')+
      (addState.kind==="range"?mRow('data-akind="svc"',IC_TAG,tr("Konkretna usługa"),noPrice(s)?tr("z godziną"):tr("z godziną i ceną, także promocja")):'')+
      mRow('data-addmulti="1"',IC2_CAL,tr("Kilka dni naraz"),tr("całe godziny otwarcia"))+
      (close?mRow('data-closeday="1"',IC2_LOCK,close,dayDate(addState.day)):'')+'</div>'+walkRow(s)+'</details>';
  }
  /* v203: statystyki zwinięte – w „Więcej” i na dole „Moje terminy” (tam prowadzi powiadomienie z podsumowaniem miesiąca) */
  var uStO=false;
  function uStat(){return '<details class="card umore" id="ustat"'+(uStO?' open':'')+'><summary>'+ic(IC_WYK)+'<span>'+tr("Statystyki")+'</span></summary><div class="ustb" id="statsBox"><p class="hint">…</p></div></details>'}
  var IC_WYK='<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>';
  var IC_TAG='<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.400"/>';
  document.addEventListener("toggle",function(e){if(e.target&&e.target.id==="umore")addState.adv=e.target.open;if(e.target&&e.target.id==="ustat"){uStO=e.target.open;if(uStO)loadStats()}},true);
  function uWd(i,d){return i===0?tr("Dziś"):(LANG==="en"?["Su","Mo","Tu","We","Th","Fr","Sa"]:["Nd","Pn","Wt","Śr","Cz","Pt","So"])[d.getDay()]}
  /* godziny do dotknięcia: pełne godziny otwarcia wybranego dnia */
  function uGodz(s){
    if(!pr())return "";var h=hoursOn(s,dateOf(addState.day))||{a:540,b:1080},o=[],n=addState.day===0?nowMin():-1;
    for(var m=Math.ceil(h.a/60)*60;m<=h.b-30&&o.length<16;m+=60)if(m>n)o.push(fromMin(m));
    return o.length?'<div class="ugodz" role="group" aria-label="'+tr("Godzina")+'">'+o.map(function(t){return '<button type="button" data-uhour="'+t+'" aria-pressed="'+(t===addState.time)+'">'+t+'</button>'}).join("")+'</div>':'';
  }
  /* salon: dzień z wizytami, wolnymi terminami i lukami, w które można wpisać wizytę */
  function uKalHtml(l,card){
    if(!rcal.d||rcal.d<dateOf(0)&&!rcal.all)rcal.d=dateOf(0);
    var s=salons[curId],ds=rcal.d,off=offsetOf(ds),cnt={},it=[],zaj=[];
    l.forEach(function(b){cnt[b.date]=(cnt[b.date]||0)+1});
    var h='<div class="udzien" role="group" aria-label="'+tr("Dzień")+'">';
    for(var i=0;i<NDAYS;i++){var q=dateOf(i),d=new Date();d.setDate(d.getDate()+i);h+='<button type="button" id="ud'+q+'" data-rcal="'+q+'" aria-pressed="'+(q===ds)+'" aria-label="'+esc(dayDate(i)+(cnt[q]?", "+tr("wizyty: {0}",[cnt[q]]):""))+'"'+(closedOn(s,q)?' class="zam"':'')+'><span>'+esc(uWd(i,d))+'</span><b>'+d.getDate()+'</b>'+(cnt[q]?'<em>'+cnt[q]+'</em>':'')+'</button>'}
    h+='</div><div class="uhead"><b>'+esc(dayDate(off))+'</b><button class="link" type="button" data-rcalall="1">'+tr("Cały miesiąc")+' ›</button></div>';
    l.filter(function(b){return b.date===ds}).forEach(function(b){var m=toMin(b.time);it.push([m,card(b)]);zaj.push([m,m+(+b.dur||30)])});
    ownSlots().forEach(function(x){if(x.date!==ds||isPast(x)||isTaken(x)&&(visOf(x.id)||slotBooking(x.id)))return;var m=toMin(x.time);it.push([m,'<div class="card pad uslot'+(isTaken(x)?'':' wol')+'">'+slotRow(x)+'</div>']);zaj.push([m,m+x.dur])});
    var hr=closedOn(s,ds)?null:hoursOn(s,ds);
    if(hr&&off>=0){
      var od=Math.ceil((off===0?Math.max(hr.a,nowMin()+5):hr.a)/15)*15;zaj.sort(function(a,b){return a[0]-b[0]});
      var luka=function(a,b){if(b-a>=30)it.push([a,'<button type="button" class="uluka" data-visat="'+fromMin(a)+'" data-visdur="'+Math.min(60,b-a)+'">'+ic(IC_PLUSO)+'<span><b>'+fromMin(a)+'–'+fromMin(b)+'</b> '+tr("wolne, dodaj wizytę")+'</span></button>'])};
      zaj.forEach(function(z){if(z[1]<=od)return;luka(od,Math.min(z[0],hr.b));od=Math.max(od,Math.ceil(z[1]/15)*15)});luka(od,hr.b);
    }
    it.sort(function(a,b){return a[0]-b[0]});
    return h+(it.length?'<div class="list ulista">'+it.map(function(x){return x[1]}).join("")+'</div>':'<p class="empty kpust">'+(closedOn(s,ds)?tr("Tego dnia salon jest zamknięty."):tr("Tego dnia nie masz wizyt."))+'</p>');
  }
  /* ---------- przycisk „Wstecz” telefonu (v198) ----------
     Zamyka okno, potem wraca do głównej zakładki, a dopiero na końcu wychodzi z aplikacji. Na każde otwarte okno lub zakładkę
     dokładamy wpis w historii przeglądarki ({flm:poziom}); gdy okno zamknięto przyciskiem, wpis jest zdejmowany po cichu. */
  var bkPrev=0,bkHref="",bkSkip=false,bkTm=null,bkStart=mode;
  function bkLvl(){var s=history.state;return s&&s.flm>0?s.flm:0}
  /* lista tego, co „Wstecz” może po kolei zamknąć (pierwsze = na wierzchu) */
  function backActs(){
    var o=[],lp=$("lookPanel"),el;
    if((el=document.querySelector(".intro:not(.out)"))){o.push(function(){el.click()});return o}
    if(lp&&!lp.hidden)o.push(function(){document.body.click()});
    if(lb)o.push(closeLb);
    var sh=[].slice.call(document.querySelectorAll(".bksheet")).reverse(),stop=false;
    sh.forEach(function(x){
      if(stop)return;
      var b=x.id==="ntfAsk"?x.querySelector('.btn[data-ntask="no"]'):x.id==="wzSheet"?x.querySelector('[data-wz="back"]')||x.querySelector('[data-wz="close"]'):x.querySelector(".bkx");
      if(b)o.push(function(){b.click()});else stop=true; /* okno bez zamykania (zasady, hasło tymczasowe) */
    });
    if(stop)return [];
    if(mode==="client"){if(pr()&&cview==="help")o.push(function(){cview="wiecej";render()});if(cview!=="find")o.push(function(){cview="find";render()})}
    else if(!curId){
      if(slOpen&&!slHash)o.push(function(){slOpen=false;renderLogin()});
      if(!qt&&bkStart==="client")o.push(function(){mode="client";render()});
    }else if(acting())o.push(function(){guardLeave(function(){actFor=null;editState=null;sview="adm-ok";render()})});
    else if(isAdmin){
      if(sview==="adm-msg"&&adm.sel)o.push(function(){adm.sel=null;adm.msgs=null;micStop();admLoadList(true);render()});
      if(sview!=="adm-pend")o.push(function(){sview="adm-pend";editState=null;render()});
    }else{
      if(editState)o.push(function(){editState=null;render()});
      var g=sGrp();
      if(g!==sview)o.push(function(){guardLeave(function(){micStop();sview=g;editState=null;render()})});
      if(g!==sHome())o.push(function(){guardLeave(function(){micStop();sview=sHome();editState=null;render()})});
    }
    return o;
  }
  function backSync(){clearTimeout(bkTm);bkTm=setTimeout(backSyncNow,150)}
  function backSyncNow(){
    if(bkSkip||document.querySelector("dialog[open]")||window.KOTEK&&window.KOTEK.otwarty&&window.KOTEK.otwarty())return;
    var want=Math.min(3,backActs().length),l=bkLvl();
    try{
      if(want>l){while(l<want){l++;history.pushState({flm:l},"")}bkPrev=l;bkHref=location.href}
      else if(want<l){bkSkip=true;bkHref=location.href;setTimeout(function(){bkSkip=false},1000);history.go(want-l)}
      else{bkPrev=l;bkHref=location.href}
    }catch(e){bkSkip=false}
  }
  window.addEventListener("popstate",function(){
    var l=bkLvl(),same=location.href===bkHref,down=l<bkPrev;
    if(bkSkip){bkSkip=false;bkPrev=l;/* adres zmieniony w międzyczasie (logo, wyjście z linku) zostaje */if(!same)try{history.replaceState(history.state,"",bkHref)}catch(e){}backSync();return}
    bkPrev=l;bkHref=location.href;
    if(same&&down){var f=backActs()[0];if(f)f()}
    /* powrót ze strony branży (#fryzjer) na stronę główną */
    else if(!same&&branch&&!/^#./.test(location.hash)&&mode==="client"){branch="";cview="find";dayF="all";catF="all";render();try{window.scrollTo(0,0)}catch(e){}}
    backSync();
  });
  document.addEventListener("click",function(){backSync()},true);
  try{new MutationObserver(backSync).observe(document.body,{childList:true})}catch(e){}
  function loadingHtml(){return '<p class="empty">'+tr("Wczytuję dane…")+'</p>'}

  /* ================= KLIENT ================= */
  /* --- własny link salonu: #s/nazwa-salonu pokazuje tylko ten salon (zapamiętane na telefonie) --- */
  var mySlug="";try{mySlug=localStorage.getItem("flm_my_salon")||""}catch(e){}
  function setMySlug(v){mySlug=v||"";try{if(mySlug)localStorage.setItem("flm_my_salon",mySlug);else localStorage.removeItem("flm_my_salon")}catch(e){}}
  function mySalon(){if(!mySlug)return null;for(var k in salons){var x=salons[k];if(x&&x.slug===mySlug&&x.approved!==false)return x}return null}
  /* czy salon ma być widoczny dla klienta: z linku tylko ten jeden salon, na wspólnej liście bez ukrytych */
  /* strona branży: #fryzjer, #masaz … pokazuje tylko salony tej branży; "" = strona ogólna */
  var branch="";
  function pubOk(s){if(!s||s.approved===false)return false;if(mySlug)return s.slug===mySlug;if(s.hidden)return false;return !branch||inGrp(s,branch)}
  function readSalonHash(){
    var h=location.hash||"",m=/^#s\/([a-z0-9-]{1,60})$/.exec(h),mq=/^#t\/([a-f0-9]{64})$/.exec(h);
    if(mq){qSet(mq[1]);mode="salon";return true}
    if(m){setMySlug(m[1]);branch="";mode="client";cview="find";dayF="all";return true}
    if(h==="#wszystkie"){setMySlug("");branch="";mode="client";if(cview==="help"||cview==="wiecej")cview="find";return true}
    if(h==="#moje"){mode="client";cview="moje";return true}
    var b=grpOf(h.replace("#",""));
    if(b){setMySlug("");branch=b;mode="client";if(cview==="help"||cview==="wiecej")cview="find";dayF="all";catF="all";return true}
    return false
  }
  readSalonHash();
  window.addEventListener("hashchange",function(){var was=branch;if(readSalonHash()){render();if(was!==branch)try{window.scrollTo(0,0)}catch(e){}}});
  /* nagłówek, nazwa w logo i zdjęcie zależne od strony: ogólna / branża / jeden salon */
  var markFry=null,artKey=null;
  function paintHero(){
    var s=(mode==="client"&&mySlug)?mySalon():null,b=s?catsOf(s)[0]:(mode==="client"?branch:"");
    /* link salonu, dane jeszcze się wczytują: branża zapamiętana z poprzedniej wizyty albo puste tło (bez migania obcym zdjęciem) */
    var wait=mode==="client"&&mySlug&&!s&&!ready.s;
    if(s){try{localStorage.setItem("flm_my_salon_cat",mySlug+"|"+(b||""))}catch(e){}}
    else if(wait){try{var mc=(localStorage.getItem("flm_my_salon_cat")||"").split("|");if(mc[0]===mySlug&&mc[1])b=mc[1]}catch(e){}}
    var h=document.querySelector("#hero .big"),p=document.querySelector("#hero .small"),bw=document.querySelector('[data-i="brand"]'),tw=document.querySelector('[data-i="town"]'),mk=$("brandMark");
    if(h&&p){
      if(s){h.innerHTML=esc(tr("Wolne terminy"))+'<br><span class="hl">'+esc(s.name)+'</span>';p.textContent=tr("Zadzwoń do salonu i umów wizytę. Płacisz na miejscu.")}
      else if(b){h.innerHTML=esc(tr("Wolne terminy"))+'<br><span class="hl">'+esc(catName(b))+'</span>';p.textContent=tr(CAT_TAG[b]||CAT_TAG.inne)}
      else{h.innerHTML=ST.big[LANG];p.innerHTML=ST.small[LANG]}
    }
    var bk=b&&b!=="inne"?b:"";
    if(bw)bw.innerHTML=bk?esc(catName(bk))+' <br>Last Minute':ST.brand[LANG];
    if(tw)tw.innerHTML=bk?esc(tr("Radomsko i okolice")):ST.town[LANG];
    if(mk){if(markFry===null)markFry='<circle cx="20" cy="44" r="7"/><circle cx="44" cy="44" r="7"/><path d="M25 39 47 13M39 39 17 13"/>';mk.innerHTML=bk==="fryzjer"?markFry:'<g transform="translate(11 11) scale(1.75)" stroke-width="2.4">'+catIc(bk||"ogolne")+'</g>'}
    document.title=s?s.name+" – "+brandName(bk):bk?brandName(bk)+" Radomsko – "+tr("wolne terminy"):ST.title[LANG];
    var ak=bk||(wait?"wait":"ogolne");
    if(ak!==artKey){artKey=ak;window.FLM_HERO=ak;if(window.FLM_STYLE&&window.FLM_STYLE.refresh)window.FLM_STYLE.refresh()}
  }
  /* karta przymierzalni makijażu i paznokci (osobna strona /przymierz/) */
  function tryonHtml(b){
    var f=b==="fryzjer";
    return '<a class="tryon" href="przymierz/'+(f?'#wlosy':'')+'"><span class="tryic" aria-hidden="true">'+(f?'💇🧔':'💄💅')+'</span><span class="tryt"><b>'+esc(tr(f?"Przymierz kolor włosów i brodę":"Przymierz makijaż i paznokcie"))+'</b><small>'+esc(tr(f?"Sprawdź nowy kolor włosów, brodę albo wąsy w kamerze telefonu":"Sprawdź kolor szminki i lakieru w kamerze telefonu"))+'</small></span><span class="tryarr" aria-hidden="true">→</span></a>';
  }
  /* kafelek z reklamą (Kasia i Ania) na stronie głównej: film odtwarza się dopiero po dotknięciu */
  /* maskotka: kotek Minutek na stronie głównej (style: .minutek w style.css) */
  /* asystent ukryty na tym telefonie (Wygląd → Asystent Minutek) */
  function kotUkryty(){try{return localStorage.getItem("flm_kot_ukryj")==="1"}catch(e){return false}}
  function minutekHtml(){
    if(kotUkryty())return "";
    if(LANG==="pl")return '<div class="kotbox"><kotek-asystent></kotek-asystent></div>';
    return '<div class="powitanie"><button class="minutek" type="button" aria-label="'+esc(tr("Kotek Minutek – dotknij, podskoczy"))+'" onclick="var m=this;m.classList.remove(\'hop\');void m.offsetWidth;m.classList.add(\'hop\')"><picture><source media="(prefers-reduced-motion: reduce)" srcset="minutek-stoi.webp"><img src="minutek.webp" alt="" width="280" height="402"></picture></button><p class="dymek">'+esc(tr("Cześć, tu Minutek!"))+'<br>'+esc(tr("Włącz dzwonek 🔔, a dam Ci znać o wolnym terminie."))+'</p></div>';
  }
  function adTileHtml(){
    if(mySlug||mode!=="client")return "";
    if(!FILMS)return "";
    return '<div class="adtile"><button type="button" class="adbtn" data-adfilm="1"><img src="film-szukam-terminu-reklama.jpg" alt="" width="72" height="128" loading="lazy"><span class="adt"><b>'+esc(tr("Kasia znalazła termin jednym dotknięciem"))+'</b><small>'+esc(tr("Zobacz, jak działa „Szukam terminu”"))+' · 36 s</small></span><span class="adplay" aria-hidden="true">▶</span></button></div>';
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("[data-adfilm]");if(!b)return;
    var v=document.createElement("video");v.src="film-szukam-terminu-reklama.mp4";v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.poster="film-szukam-terminu-reklama.jpg";v.className="promovid";v.setAttribute("aria-label",tr("Film: jak działa „Szukam terminu”"));
    b.replaceWith(v);v.addEventListener("ended",function(){if(v.isConnected)v.replaceWith(b)});var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
  });
  /* kafelki branż na stronie głównej */
  function branchTilesHtml(){
    var cnt={};GROUPS.forEach(function(g){cnt[g.k]=0});
    allSlots().forEach(function(x){var s=salons[x.salonId];if(!s||s.approved===false||s.hidden||isTaken(x)||isPast(x)||closedOn(s,x.date))return;var o=slotOff(x);if(o<0||o>=NDAYS)return;GROUPS.forEach(function(g){if(inGrp(s,g.k))cnt[g.k]++})});
    return '<nav class="btiles" aria-label="'+tr("Wybierz usługę")+'">'+GROUPS.map(function(g){var n=cnt[g.k];
      return '<a class="btile'+(n?' has':'')+'" href="#'+g.k+'"><span class="bic">'+ic(catIc(g.k))+'</span><span class="bt"><b>'+esc(catName(g.k))+'</b>'+(g.c.length>1?'<span class="bsub">'+esc(g.c.map(catName).join(" · "))+'</span>':'')+(n?'<small>'+n+" "+freeWord(n)+'</small>':'')+'</span></a>'}).join("")+'</nav>';
  }
  /* --- pomoc: rozwijane pytania, bez zagracania głównych widoków --- */
  var HELP_C=[["Jak znaleźć wolny termin?","Na liście są salony z wolnymi terminami na najbliższe 14 dni, od najbliższych. Pasek z dniami zawęża listę do jednego dnia. „Pokaż odległość do salonów” dopisuje odległość od Ciebie (lokalizacja nie jest nigdzie zapisywana)."],["Jak się umówić?","Jeśli salon ma włączone rezerwacje, przy terminie dotknij „Zarezerwuj” (zobacz „Rezerwacja w aplikacji”). Możesz też zadzwonić albo wysłać SMS – bez konta. Aplikacja nic nie kosztuje, a za wizytę płacisz w salonie."],["Rezerwacja w aplikacji","Jeśli salon ma włączone rezerwacje, przy terminie jest przycisk „Zarezerwuj”. Przy „Wolnych godzinach” wybierasz usługę z cennika salonu i godzinę rozpoczęcia. Zakładasz konto z pseudonimem i hasłem (bez telefonu i e-maila) i wysyłasz prośbę. Salon odpowiada zwykle w 30 minut (prośby z wieczoru – rano); status widzisz w „Moje rezerwacje”, a po włączeniu powiadomień dostajesz informację na telefon. Naraz możesz mieć najwyżej 2 rezerwacje w jednej branży (np. u fryzjera), 4 łącznie, i w każdej chwili je odwołać."],["Wiadomości do salonu","Przy każdej rezerwacji w „Moje rezerwacje” jest przycisk „Wiadomości” – możesz zapytać salon np. o usługę albo uprzedzić o spóźnieniu. Potwierdzoną wizytę możesz przełożyć: dotknij „Zmień termin”, wybierz dzień i godzinę, a salon dostanie prośbę. Gdy ją przyjmie, przyjdzie wiadomość z nowym terminem. Piszesz tylko tekst (do 500 znaków), salon widzi Twój pseudonim. Rozmowa działa do 24 godzin po wizycie, a potem znika razem z rezerwacją (30 dni po wizycie)."],["Przypomnienie i kalendarz","Gdy salon potwierdzi Twoją rezerwację, możesz dostać przypomnienie o wizycie na telefon. Pod dzwonkiem u góry ekranu wybierz: Wyłączone, Raz (rano w dniu wizyty, a przy wizytach przed 11:00 – wieczorem dzień wcześniej) albo Dwa razy (wieczorem dzień przed i około 2 godziny przed wizytą). Przypomnienia przychodzą, gdy powiadomienia są włączone (na iPhonie – w aplikacji dodanej do ekranu głównego). Przy potwierdzonej wizycie jest też przycisk „Dodaj do kalendarza”: wybierz „Kalendarz Google” albo „Apple / Outlook”. Wizyta zapisze się z adresem i telefonem salonu."],["Strony usług","Na stronie głównej wybierz kafelek, np. „Masaż” – zobaczysz tylko gabinety masażu i ich wolne terminy. Każda usługa ma swój adres, np. radomskolastminute.pl/#masaz. „← Wszystkie usługi” wraca do strony głównej."],["Wszystkie salony","Zakładka „Wszystkie salony” pokazuje wszystkie salony z adresem, godzinami otwarcia, cennikiem i telefonem – także te, które akurat nie mają wolnych terminów."],["Kod QR salonu","Po zeskanowaniu kodu salonu widzisz tylko ten salon, a telefon to zapamiętuje. Żeby wrócić do wszystkich salonów, zeskanuj ogólny kod aplikacji albo otwórz radomskolastminute.pl/#wszystkie."],["Powiadomienia – jak to działa","Aplikacja pyta raz, czy włączyć powiadomienia – jedna zgoda włącza wszystkie: nowe wolne terminy, odpowiedzi salonu na rezerwację, wiadomości, propozycje na „Szukam terminu” i przypomnienia o wizycie. Ustawienia są pod dzwonkiem u góry ekranu: możesz tam wyłączyć wybrane powiadomienia, wybrać usługi (albo tylko swój salon) lub wyłączyć wszystko. Kilka nowych terminów łączymy w jedno powiadomienie, z jednego salonu wysyłamy najwyżej jedno na godzinę, przy wszystkich salonach najwyżej trzy dziennie, a między 21:00 a 8:00 nie wysyłamy nic."],["Powiadomienia na iPhonie","Na iPhonie powiadomienia działają tylko w aplikacji dodanej do ekranu głównego: w Safari dotknij „Udostępnij”, potem „Do ekranu początkowego”, otwórz aplikację z nowej ikony i dotknij dzwonka u góry."],["Powiadomienia są zablokowane","Jeśli przeglądarka zablokowała powiadomienia, dotknij ikony obok adresu strony, wybierz „Uprawnienia” albo „Ustawienia witryny”, potem „Powiadomienia” → „Zezwalaj” i odśwież stronę."],["Aplikacja na ekranie głównym","Na telefonie dotknij przycisku „Dodaj do ekranu głównego” u góry strony. Możesz też zrobić to ręcznie – Android: w Chrome dotknij menu ⋮ i wybierz „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”. iPhone: Safari → „Udostępnij” → „Do ekranu początkowego”."],["Układ: klasyczny i uproszczony","Klasyczny to dotychczasowy wygląd, a wybór układu jest w „Wygląd” (paleta u góry). Uproszczony ma duże przyciski i menu na dole: Terminy, Salony, Wizyty, Więcej. Wybierasz usługę i dzień („Dziś”, „Jutro” albo „Inny dzień”), a „Filtry” rozwijają: „Po 16”, „Od ręki”, „Najbliżej”, „Promocje”. Serduszko daje salon na górę zakładki „Salony”. Do układu klasycznego wrócisz w „Więcej” → „Wygląd i układ”. Dane są te same, a wybór i ulubione salony zapisują się na tym telefonie."],["Wygląd, zdjęcia i filmy","Przycisk „Wygląd” u góry zmienia tryb jasny lub ciemny, kolor, styl oraz zdjęcie albo film w nagłówku – osobno dla strony głównej i każdej usługi. Przy pierwszym wejściu na stronę usługi (np. z kodu QR) pokazuje się krótki film powitalny; możesz go pominąć przyciskiem „Pomiń” albo dotykając ekranu. Każdy film wyświetla się na telefonie tylko raz. Gdy w telefonie włączone jest oszczędzanie danych lub ograniczenie ruchu, zamiast filmu widać zdjęcie."],["Brakuje salonu?","Na dole listy wolnych terminów kliknij „Zgłoś nam salon” i podaj jego nazwę – nie podajesz swoich danych."],["Nie pamiętam hasła","Napisz do nas e-mailem (adres jest niżej, w części „Kontakt z administratorem”). Podaj swój pseudonim oraz salon i dzień ostatniej rezerwacji – po tym rozpoznamy, że to Twoje konto, i nadamy hasło tymczasowe. Po zalogowaniu ustawisz własne. Znane hasło zmienisz sam: „Zmień hasło” obok „Wyloguj” w „Moje rezerwacje”."],["Szukam terminu","Gdy nie widzisz pasującego terminu, dotknij „Szukam terminu” i napisz, czego potrzebujesz, np. „strzyżenie męskie”. Wybierz „Pilne” (dziś lub jutro, o dowolnej porze), „Konkretny dzień” (dzień i pora) albo „Elastycznie” (w ciągu 3 dni, tygodnia lub 2 tygodni, wybrane dni tygodnia i pory). Salony z tej branży dostaną powiadomienie i mogą zaproponować godzinę – zobaczysz ją w „Moje rezerwacje” (z powiadomieniem na telefon, jeśli je włączysz). Pasuje? Dotknij „Przyjmuję” – salon dostanie powiadomienie, a inne salony przestaną widzieć prośbę. Jeśli salon przyjmuje rezerwacje w aplikacji, wizyta od razu pojawi się w „Moje rezerwacje” – z czatem, przypomnieniem i możliwością odwołania (obowiązuje ten sam limit co przy zwykłych rezerwacjach: 2 w jednej branży, 4 łącznie). Możesz też po prostu zadzwonić. Potrzebne jest konto (pseudonim i hasło); salony widzą tylko pseudonim. Naraz możesz mieć 2 prośby w jednej branży (4 łącznie); każda wygasa po ostatnim dniu zakresu. Przy przycisku jest też krótki film „Zobacz, jak to działa”."],["Przymierzalnia", "Na stronach „Fryzjer” i „Uroda”, na dole listy, jest kafelek przymierzalni. W kamerze telefonu sprawdzisz kolor szminki, cieni, różu i lakieru do paznokci, a u fryzjera – kolor włosów, brodę i wąsy. Możesz też wybrać zdjęcie z galerii; obraz sam kadruje się do twarzy albo dłoni. To podgląd poglądowy: prawdziwy kolor zależy od kosmetyku, światła i cery. Obraz jest przetwarzany tylko na Twoim telefonie – nie wysyłamy go ani nie zapisujemy. Przy pierwszym użyciu telefon pobiera program rozpoznający twarz i dłonie (ok. 15–30 MB), dlatego najlepiej użyć Wi-Fi."],["Gdy nie ma wolnych terminów", "Jeśli w danej chwili żaden salon nie ma wolnego terminu, pod przyciskiem „Szukam terminu” zobaczysz listę salonów z godzinami otwarcia i przyciskiem „Zadzwoń”: najpierw te otwarte teraz, potem te, które otwierają się najwcześniej. Wystarczy zapytać, czy znajdą dla Ciebie miejsce."],["Minutek, asystent","Dotknij mikrofonu i powiedz, czego szukasz, np. „fryzjer jutro po 15”. Przed wysłaniem prośby, rezerwacji albo wiadomości Minutek zapyta o zgodę. To, co piszesz, rozpoznaje Twój telefon, a głos zamienia na tekst przeglądarka, np. przez serwery Google lub Apple. Jeśli w aplikacji włączona jest pomoc AI (Google Gemini), Minutek najpierw zapyta Cię o zgodę: trafią tam Twoje zdanie i dwa poprzednie, bez numerów telefonu i adresów e-mail. Odpowiedzi AI mogą być błędne. Nie chcesz asystenta? Powiedz „ukryj asystenta” albo wybierz „Ukryj” w „Wyglądzie” (paleta u góry)."]];
  var HELP_S=[["Logowanie i konto","Logujesz się loginem i hasłem podanymi przy rejestracji. Po założeniu konta aplikacja prowadzi krok po kroku przez profil: telefon i adres są wymagane, a godziny, usługi i zdjęcia możesz uzupełnić później. Nowy salon pojawia się u klientów dopiero po zatwierdzeniu przez administratora. Jeśli zapomnisz hasła, napisz do nas e-mailem (adres jest niżej, w części „Kontakt z administratorem”) i podaj nazwę salonu oraz login, jeśli go pamiętasz. Oddzwonimy na numer z profilu salonu i nadamy hasło tymczasowe. Znane hasło zmienisz w „Więcej” → „Zmień hasło”."],["Dodawanie wolnego terminu","Zakładka „Dodaj termin”: wybierz dzień, godzinę i czas trwania, wpisz usługę i cenę (dokładną, „od” albo do ustalenia w salonie), opcjonalnie promocję. Termin od razu widzą klienci. Przełącznik „Kilka dni” publikuje naraz wolne godziny w wielu dniach: dotknij dni w kalendarzu, a będą wolne w godzinach otwarcia salonu."],["Gdy termin zostanie zajęty","W „Kalendarzu” wybierz dzień i oznacz termin od razu jako „Zajęty” albo dotknij „Dodaj wizytę” i wpisz imię klienta. To najważniejsza zasada: klienci ufają aplikacji, gdy wolne terminy są aktualne. Minione terminy usuwają się same."],["Profil salonu","W „Więcej” → „Profil salonu” uzupełnij dane, godziny otwarcia, cennik, logo i zdjęcia – to widzą klienci. Dotknij części, żeby ją rozwinąć."],["Kalendarz i wizyty z telefonu", "Zakładka „Kalendarz” pokazuje wizyty z aplikacji i te umówione telefonicznie. Gdy klient zadzwoni, dotknij „Dodaj wizytę” albo powiedz Minutkowi: „zapisz panią Kasię jutro o 17 na strzyżenie”. Wpisujesz samo imię, bez numeru telefonu. Widzisz je tylko Ty, a wpis znika 30 dni po wizycie. Zajęta godzina znika z wolnych terminów. Klient z telefonu nie dostaje powiadomień, więc o zmianie powiedz mu sam."],["Układ: klasyczny i uproszczony","W „Więcej” → „Wygląd i układ” wybierasz „Klasyczny” albo „Uproszczony”. Uproszczony po otwarciu od razu pokazuje panel salonu, a na „Start” ma cztery duże przyciski: Dodaj wolny termin, Kalendarz wizyt, Moje wolne terminy, Klienci szukają. Przyciski „Jestem klientem” i „Jestem salonem” u góry przełączają widok. W „Dodaj” wybierasz dzień i godziny, a „Więcej możliwości” rozwija: powtórzenie ostatniego terminu, konkretną usługę z ceną, kilka dni naraz, dzień zamknięty i przyjmowanie od ręki. W kalendarzu dotknięcie luki otwiera „Dodaj wizytę” z wpisaną godziną. Dane są te same, wybór dotyczy tylko tego telefonu."],["Rezerwacje w aplikacji","W „Więcej” → „Rezerwacje w aplikacji” włączasz przyjmowanie rezerwacji. Prośby do potwierdzenia widzisz na górze „Kalendarza”. Klient wysyła prośbę (widzisz tylko jego pseudonim), a termin od razu znika z listy. Przy „Wolnych godzinach” klient wybiera usługę z Twojego cennika i godzinę – zajęty jest tylko ten kawałek, reszta zostaje wolna, a po odrzuceniu lub odwołaniu czas wraca do okienka. Potwierdź albo odrzuć ją w ciągu 30 minut – inaczej wygaśnie i termin wróci na listę (prośby z wieczoru i nocy czekają do rana). Powiadomienia o nowych prośbach przychodzą na telefon, gdy powiadomienia są włączone (dzwonek u góry ekranu). Inny dzień lub godzinę ustawisz przyciskiem „Zmień termin”, a klient dostanie wiadomość. Gdy odwołasz wizytę albo zwolnisz lub usuniesz zarezerwowany termin, klient dostanie powiadomienie. Klient może mieć naraz najwyżej 2 rezerwacje w jednej branży (4 łącznie) – dotyczy to także wizyt z „Klienci szukają”."],["Wiadomości i blokowanie","Przy każdej rezerwacji w części „Rezerwacje i historia” (Kalendarz) jest przycisk „Wiadomości” – rozmawiasz z klientem bez wymiany numerów telefonu. Nowe wiadomości przychodzą jako powiadomienia (gdy powiadomienia są włączone). W oknie rozmowy możesz zablokować klienta: nie zarezerwuje już u Ciebie terminu ani nie napisze, a jego oczekujące prośby zostaną odrzucone. Odblokować możesz w tym samym miejscu."],["Dyktowanie odpowiedzi","W oknie wiadomości z klientem jest ikonka mikrofonu. Dotknij jej i mów – tekst wpisze się sam. Dotknij jeszcze raz, żeby skończyć, popraw tekst, jeśli trzeba, i dotknij „Wyślij”. Za pierwszym razem przeglądarka zapyta o dostęp do mikrofonu. Dyktowanie działa w Chrome, Edge i Safari; w Firefoksie ikonki nie ma."],["Strona Twojej branży","Każda usługa ma w aplikacji swoją stronę, np. radomskolastminute.pl/#masaz – klienci widzą tam tylko salony tej branży. Twój salon pojawia się na stronach usług zaznaczonych w „Więcej” → „Profil salonu” → „Dane salonu”."],["Twój link i kod QR","W „Więcej” → „Profil salonu” → „Kod QR i link” znajdziesz swój link, kod QR i etykietę do druku (białą albo fioletową, PDF 4 na A4 lub obrazek PNG). Klient, który z nich wejdzie, przy pierwszym wejściu zobaczy krótki film Twojej branży, a potem tylko Twój salon – telefon to zapamiętuje."],["Tylko dla moich klientów","Na Twoją prośbę administrator może włączyć opcję ukrycia salonu ze wspólnej listy. Wtedy widzą go tylko osoby z Twoim linkiem lub kodem QR."],["Powiadomienia dla klientów","Klienci mogą włączyć powiadomienia o Twoich nowych terminach. Gdy dodasz wolny termin, dostaną powiadomienie w ciągu około minuty (między 8:00 a 21:00). Dlatego dodawaj terminy od razu, gdy się zwolnią."],["Przypomnienia dla Ciebie","Gdy powiadomienia są włączone (dzwonek u góry ekranu), a przez 3 dni nie zmienisz terminów, przypomnimy Ci o tym na telefonie (najwyżej raz na 3 dni)."],["Statystyki","W „Kalendarzu” → „Lista wszystkich terminów” widzisz, ile razy klienci zobaczyli Twój salon i ile razy kliknęli „Zadzwoń” albo „SMS” – dziś, w 7 i w 30 dni. W układzie uproszczonym: „Więcej” → „Statystyki”. Pierwszego dnia miesiąca dostajesz powiadomienie z podsumowaniem poprzedniego miesiąca."],["Klienci szukają terminu","W zakładce „Klienci szukają” widzisz prośby klientów z Twojej branży, np. „hybryda, jutro rano”. Pilne prośby są na górze (filtr „Pilne”), prośby poza Twoimi godzinami otwarcia – na dole (o nich nie dostajesz powiadomień). Jeśli masz wolne miejsce, wybierz dzień i godzinę z zakresu klienta i dotknij „Wyślij propozycję” – klient dostanie powiadomienie i może ją przyjąć w aplikacji („Przyjmuję”) albo zadzwonić. Gdy przyjmie, dostaniesz powiadomienie. Jeśli masz włączone rezerwacje w aplikacji, wizyta od razu trafia do „Kalendarza” jako potwierdzona – z czatem i możliwością odwołania. Jeśli nie, klient zadzwoni, a prośba zostanie na liście z dopiskiem „przyjęta”. Widzisz tylko pseudonim klienta. O nowych prośbach powiadamiamy, gdy powiadomienia są włączone (8:00–21:00)."],["Minutek, asystent","Dotknij mikrofonu i powiedz krótko, co zrobić, np. „opublikuj jutro o 15 strzyżenie”. Przed każdą zmianą Minutek zapyta o zgodę. To, co piszesz, rozpoznaje Twój telefon, a głos zamienia na tekst przeglądarka, np. przez serwery Google lub Apple. Minutek może korzystać z AI (Google Gemini), jeśli się na to zgodzisz: trafią tam Twoje zdanie i dwa poprzednie, nazwy usług z cennika i ustawienia salonu, np. czy rezerwacje są włączone, bez numerów telefonu i adresów e-mail. Nie podawaj w zdaniach danych klientów. Zgoda jest zapamiętana na tym telefonie, a wyłączysz ją słowami „wyłącz AI”. Odpowiedzi AI mogą być błędne. Nie chcesz asystenta? Powiedz „ukryj asystenta” albo wybierz „Ukryj” w „Wyglądzie” (paleta u góry)."]];
  function helpHtml(list,title,extra){
    return '<section class="help"><h2>'+esc(title)+'</h2>'+list.map(function(x){return '<details><summary>'+esc(tr(x[0]))+'</summary><p>'+esc(tr(x[1]))+'</p></details>'}).join("")+(extra||'')+'</section>';
  }
  /* ---------- REZERWACJE ONLINE ----------
     klient: konto z pseudonimem i hasłem (bez telefonu i e-maila), prośba o rezerwację, "Moje rezerwacje";
     salon: zakładka "Rezerwacje" (włączanie, potwierdzanie, odrzucanie, odwoływanie). */
  var me={st:"unknown",nick:""},myBk=null,myBkT=0,myBkBusy=false,salBk=null,salVis=[],salBkT=0,salBkBusy=false,salBkErr=false,acPush="unknown",acRem="unknown",acRemBusy=false;
  var bk={open:false,slot:null,step:"",mode:"register",err:"",busy:false};
  var IC_CAL='<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>';
  var NICK_RE=/^[A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż._-]{3,20}$/;
  function slotStartMs(x){var p=String(x.date).split("-"),t=String(x.time).split(":");return new Date(+p[0],+p[1]-1,+p[2],+t[0],+t[1]).getTime()}
  function canBook(s,x){
    if(!window.FLM_BOOK||!s||!s.booking||isTaken(x))return false;
    if(isRange(x))return rangeChoices(s,x).length>0;
    return slotStartMs(x)-Date.now()>20*60000;
  }
  /* "wolne godziny": klient wybiera usługę z cennika salonu (stomatolog: tylko godzinę) i godzinę rozpoczęcia co 15 min */
  function rangeSvcs(s){return noPrice(s)?[DEFAULT_SVC]:allSvc(s).filter(function(v){var d=+v.dur;return d>=5&&d<=480})}
  function rangeStarts(x,dur){
    var rs=toMin(x.time),re=rs+(+x.dur||0),out=[];
    for(var t=rs;t+dur<=re&&t<24*60;t+=15){var tt=fromMin(t);if(slotStartMs({date:x.date,time:tt})-Date.now()>20*60000)out.push(tt)}
    return out;
  }
  function rangeChoices(s,x){return rangeSvcs(s).filter(function(v){return rangeStarts(x,+v.dur).length>0})}
  function bkDayOff(d){var p=String(d).split("-"),a=new Date(+p[0],+p[1]-1,+p[2]),n=new Date();n.setHours(0,0,0,0);return Math.round((a-n)/864e5)}
  function bkWhen(b){var o=bkDayOff(b.date),p=String(b.date).split("-");
    var d=o===0?tr("dziś"):o===1?tr("jutro"):new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(lc(),{weekday:"short",day:"numeric",month:"numeric"});
    return d+" "+b.time}
  function hhmm(ts){var d=new Date(ts);return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
  function bkPill(b){
    var m={pending:["wait",tr("Czeka na potwierdzenie")],confirmed:["ok",tr("Potwierdzona")],rejected:["no",tr("Odrzucona przez salon")],expired:["no",tr("Salon nie potwierdził na czas")],cancelled_client:["no",tr("Odwołana przez Ciebie")],cancelled_salon:["no",tr("Odwołana przez salon")]}[b.status]||["no",b.status];
    if(mode==="salon"&&b.status==="cancelled_client")m=["no",tr("Odwołana przez klienta")];
    return '<span class="bst '+m[0]+'">'+esc(m[1])+'</span>';
  }
  async function refreshMe(){
    if(!window.FLM_BOOK||!window.FLM_AUTH){me={st:"none",nick:""};return}
    var was=me.st+me.nick;
    try{
      var u=await window.FLM_AUTH.current();
      if(!u)me={st:"none",nick:""};
      else if(salons[u.id]||curId===u.id)me={st:"salon",nick:""};
      else{var m=await window.FLM_BOOK.me();me=m?{st:"client",nick:m.nick}:{st:"other",nick:""}}
    }catch(e){if(me.st==="unknown")me={st:"none",nick:""}}
    if(me.st==="client"){refreshAcPush();if(!myBk)loadMyBk();ctUnreadCheck(was!==me.st+me.nick)}
    if(was!==me.st+me.nick&&mode==="client")keepFocus(render);
  }
  async function loadMyBk(force){
    if(me.st!=="client"||myBkBusy||!window.FLM_BOOK)return;
    if(!force&&myBk&&Date.now()-myBkT<15000)return;
    myBkBusy=true;
    try{myBk=(await window.FLM_BOOK.mine())||[];myBkT=Date.now()}catch(e){if(!myBk)myBk=[];myBkT=Date.now()}
    myBkBusy=false;wizTop();
    if(mode==="client"&&(cview==="moje"||unreadSum(myBk)))keepFocus(render);
  }
  /* wizyty zapisane przez salon po telefonie klienta (tabela salon_visits): widzi je tylko ten salon */
  async function loadVis(){
    if(!curId||isAdmin||!window.FLM_BOOK||!window.FLM_BOOK.visits)return;var id=curId;
    try{var l=await window.FLM_BOOK.visits();if(id!==curId)return;salVis=l||[];salVis.forEach(function(v){(v.slots||[]).forEach(function(i){if(slots[i]&&!slots[i].taken)slots[i]=Object.assign({},slots[i],{taken:true})})})}catch(e){}
  }
  function visOf(slotId){return salVis.filter(function(v){return (v.slots||[]).indexOf(slotId)>=0})[0]||null}
  /* wszystko, co zajmuje czas salonu: terminy z listy i wizyty z telefonu */
  function ownBusy(){
    return ownSlots().concat(sid()===curId?salVis.map(function(v){return {id:"v"+v.id,salonId:curId,date:v.date,time:v.time,dur:+v.dur,service:"",taken:true,vis:v.name}}):[]);
  }
  async function loadSalBk(force){
    if(!curId||isAdmin||salBkBusy||!window.FLM_BOOK)return;
    if(!force&&salBk&&Date.now()-salBkT<30000)return;
    salBkBusy=true;
    try{salBk=(await window.FLM_BOOK.salonList())||[];salBkErr=false}catch(e){if(!salBk)salBk=[];salBkErr=true}
    await loadVis();
    salBkT=Date.now();salBkBusy=false;
    if(mode==="salon"&&curId&&(sview==="rez"||sview==="kal"||sview==="start"||sview==="mine"||sview==="add"||sview==="szuk"))keepFocus(render);
  }
  function bkTick(){
    if(document.hidden)return;
    wizTop();
    if(mode==="client"&&me.st==="client"&&(cview==="moje"||Date.now()-myBkT>60000))loadMyBk(true);
    if(mode==="salon"&&curId&&!isAdmin){loadSalBk(true);loadSalReq(true)}
    if(mode==="client"&&me.st==="client"&&cview==="moje")loadMyReq(true);
    ctUnreadCheck();
    if(mode==="salon"&&curId&&!isAdmin&&sview==="kontakt")ctLoad();
    if(isAdmin&&mode==="salon"){admLoadList(true);if(sview==="adm-msg"&&adm.sel)admLoadThread()}
  }
  function myActive(){return (myBk||[]).filter(function(b){return (b.status==="pending"||b.status==="confirmed")&&slotStartMs(b)>Date.now()})}
  function salPending(){return (salBk||[]).filter(function(b){return b.status==="pending"})}
  function slotBooking(id){var f=(salBk||[]).filter(function(b){return b.slot_id===id&&(b.status==="pending"||b.status==="confirmed")});return f[0]||null}
  /* powiadomienia o rezerwacjach dla zalogowanego klienta */
  /* powiadomienia o rezerwacjach włączają się same (ntfSync); tu tylko odświeżenie */
  function refreshAcPush(){ntfSync()}
  /* po wysłaniu prośby o rezerwację: krótka zachęta, gdy powiadomienia są wyłączone (bez osobnego okienka) */
  function acPushHtml(){
    var pm=ntPerm(),p=ntGet();
    if(pm==="granted"&&p.on&&p.c&&p.c.acct!==false)return "";
    if(pm==="ios")return '<p class="hint">'+tr("Na iPhonie powiadomienia działają po dodaniu aplikacji do ekranu początkowego.")+'</p>';
    if(pm!=="default"&&pm!=="granted")return "";
    return '<div class="note" style="display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between"><span>'+tr("Chcesz wiedzieć od razu, gdy salon odpowie?")+'</span><button class="btn sm" type="button" data-ntf="on">'+ic(IC_BELL)+tr("Włącz powiadomienia")+'</button></div>';
  }
  /* przypomnienia o wizycie: klient wybiera wyłączone / raz / dwa razy (zapis w bazie, wysyła je funkcja "powiadomienia-klientow") */
  function acRemHint(m){
    var t=m==="off"?tr("Nie wyślemy przypomnień przed wizytą. Powiadomienia o potwierdzeniu i odwołaniu rezerwacji działają jak dotąd."):
      m==="twice"?tr("Dwa przypomnienia: wieczorem dzień przed wizytą (19:00) i około 2 godziny przed wizytą."):
      tr("Jedno przypomnienie: rano w dniu wizyty (8:00), a przy wizytach przed 11:00 wieczorem dzień wcześniej (19:00). Przy rezerwacji na ostatnią chwilę: 2 godziny przed wizytą.");
    return t+(m==="off"?"":" "+tr("Dotyczy potwierdzonych rezerwacji."));
  }
  function acRemHtml(){
    if(acRem==="unknown"){acRemLoad();return '<div id="acPush"></div>'}
    if(acRem==="na")return '<div id="acPush"></div>';
    var o=[["off",tr("Wyłączone")],["once",tr("Raz")],["twice",tr("Dwa razy")]];
    return '<div class="note" id="acPush"><div class="field" style="margin:0"><label class="f" for="acRem">'+tr("Przypomnienia o wizycie")+'</label><select id="acRem">'+
      o.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===acRem?' selected':'')+'>'+x[1]+'</option>'}).join("")+'</select></div>'+
      '<p class="hint" id="acRemHint" style="margin:8px 0 0">'+acRemHint(acRem)+'</p></div>';
  }
  async function acRemLoad(){
    if(acRemBusy)return;acRemBusy=true;
    try{var m=await window.FLM_BOOK.remindGet();acRem=(m==="off"||m==="once"||m==="twice")?m:"na"}catch(e){acRem="na"}
    acRemBusy=false;
    if(nt.open)ntPaint();
  }
  async function acRemSet(v){
    if(v!=="off"&&v!=="once"&&v!=="twice")return;
    var prev=acRem;
    try{await window.FLM_BOOK.remindSet(v);acRem=v;var h=$("acRemHint");if(h)h.textContent=acRemHint(v);toast(tr("Zapisano ustawienie przypomnień."))}
    catch(e){acRem=prev;var sel=$("acRem");if(sel)sel.value=prev;toast(tr("Nie udało się zapisać. Spróbuj ponownie."))}
  }
  document.addEventListener("change",function(e){var t=e.target;if(t&&t.id==="acRem")acRemSet(t.value)});
  /* dawne i odwołane rezerwacje (salon i klient): zwinięte, widoczne po dotknięciu „Historia”; nieprzeczytane wiadomości widać na przycisku */
  var histOn=false;
  function histHtml(l,card){
    var n=unreadSum(l);
    return '<button class="histb" type="button" id="histBtn" aria-expanded="'+histOn+'"><span>'+tr("Historia")+' ('+l.length+')'+(n?' <span class="badge">'+n+'</span>':'')+'</span><i aria-hidden="true"></i></button>'+(histOn?'<div class="list">'+l.map(card).join("")+'</div>':'');
  }
  /* --- klient: "Moje rezerwacje" --- */
  function mojeHtml(){
    if(me.st!=="client")return '<div class="emptycard"><p>'+tr("Zaloguj się, żeby zobaczyć swoje rezerwacje.")+'</p><div class="btn-row" style="justify-content:center"><button class="btn" type="button" id="bkLoginOpen">'+tr("Zaloguj się")+'</button></div></div>';
    loadMyBk();
    var h='<div class="who"><span>'+tr("Zalogowano jako")+' <b>'+esc(me.nick)+'</b></span><span class="whob">'+pwLinkHtml()+'<button class="btn ghost sm" type="button" id="cLogout">'+tr("Wyloguj")+'</button></span></div>'+myReqHtml()+'<h2>'+tr("Moje rezerwacje")+'</h2>';
    if(myBk===null)return h+loadingHtml();
    var act=myActive(),old=myBk.filter(function(b){return act.indexOf(b)<0});
    if(!myBk.length)return h+'<p class="empty">'+tr("Nie masz jeszcze rezerwacji. Wybierz termin z przyciskiem „Zarezerwuj”.")+'</p>';
    h+=act.length?'<div class="list">'+act.map(bkCard).join("")+'</div>':'<p class="empty">'+tr("Brak nadchodzących wizyt.")+'</p>';
    if(old.length)h+=histHtml(old,bkCard);
    return h+'<p class="hint">'+tr("Rezerwacje usuwamy automatycznie 30 dni po terminie wizyty.")+'</p>';
  }
  function bkCard(b){
    var fut=slotStartMs(b)>Date.now(),canC=fut&&(b.status==="pending"||b.status==="confirmed");
    return '<div class="card pad bkc'+(canC?'':' dim')+'"><div class="bkh"><b>'+esc(b.salon_name)+'</b>'+bkPill(b)+'</div><div>'+esc(bkWhen(b))+(b.service?' · '+esc(svcName(b.service)):'')+(b.dur?' <span class="meta">'+b.dur+' min</span>':'')+'</div>'+
      (b.status==="pending"&&fut?'<div class="meta">'+tr("Salon odpowie najpóźniej o {0}.",[hhmm(b.expires_at)])+'</div>':'')+(fut?mvReqInfo(b):'')+
      /* rząd 1: Wiadomości, Zadzwoń do salonu; rząd 2: Dodaj do kalendarza (zielony, z lewej) i Odwołaj (czerwony, z prawej); pod spodem wybór kalendarza */
      (b.salon_phone&&fut||chatBtn(b)?'<div class="btn-row" style="margin-top:8px">'+(fut&&b.status==="confirmed"&&b.chat_open?'<button class="btn ghost sm" type="button" data-mvask="'+esc(b.id)+'">'+ic(IC_CAL)+tr("Zmień termin")+'</button>':'')+chatBtn(b)+(b.salon_phone&&fut?'<a class="btn ghost sm" href="'+esc(telHref(b.salon_phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń do salonu")+'</a>':'')+'</div>':'')+
      (canC||bkCalOk(b,fut)?'<div class="btn-row" style="margin-top:8px">'+bkCalBtn(b,fut)+(canC?'<button class="btn sm bk-red" type="button" style="margin-left:auto" data-bkcancel="'+esc(b.id)+'">'+tr("Odwołaj")+'</button>':'')+'</div>':'')+
      bkCalHtml(b,fut)+'</div>';
  }
  /* --- „Dodaj do kalendarza” (potwierdzona, przyszła wizyta): plik .ics (iPhone, Outlook, komputer) albo Kalendarz Google --- */
  var calOpen="";
  function bkCalOk(b,fut){return mode==="client"&&fut&&b.status==="confirmed"}
  function bkCalBtn(b,fut){return bkCalOk(b,fut)?'<button class="btn sm bk-green" type="button" data-calopen="'+esc(b.id)+'" aria-expanded="'+(calOpen===b.id)+'">'+ic(IC_CAL)+tr("Dodaj do kalendarza")+'</button>':''}
  function bkCalHtml(b,fut){
    if(!bkCalOk(b,fut)||calOpen!==b.id)return "";
    return '<div class="btn-row" style="margin-top:6px"><a class="btn ghost sm" target="_blank" rel="noopener" href="'+esc(calGoogle(b))+'">'+tr("Kalendarz Google")+'</a><button class="btn ghost sm" type="button" data-calics="'+esc(b.id)+'">'+tr("Apple / Outlook")+'</button></div>';
  }
  /* delikatne kolory przycisków w „Moje rezerwacje”: Odwołaj – czerwony, Dodaj do kalendarza – zielony (jasny i ciemny motyw) */
  (function(){try{var st=document.createElement("style");st.textContent=
    ".btn.bk-red{background:#fdeeed;color:#b42318;border-color:#f3b8b2}.btn.bk-red:hover{background:#fbdedb;border-color:#b42318}"+
    ".btn.bk-green{background:#eaf7ef;color:#1d7a3e;border-color:#acdcbc}.btn.bk-green:hover{background:#d9f0e2;border-color:#1d7a3e}"+
    "[data-theme=dark] .btn.bk-red{background:rgba(240,90,80,.15);color:#ffa39b;border-color:rgba(240,90,80,.45)}"+
    "[data-theme=dark] .btn.bk-green{background:rgba(70,190,115,.15);color:#8fe3ae;border-color:rgba(70,190,115,.45)}";
    document.head.appendChild(st)}catch(e){}})();
  function calSalon(b){for(var k in salons){var s=salons[k];if(s&&s.name===b.salon_name)return s}return null}
  function calInfo(b){
    var t0=slotStartMs(b),s=calSalon(b);
    return {st:new Date(t0),en:new Date(t0+((+b.dur)||30)*60000),title:b.salon_name+(b.service?" – "+svcName(b.service):""),loc:s&&s.address?String(s.address):"",
      desc:tr("Wizyta zarezerwowana w aplikacji Last Minute Radomsko.")+(b.salon_phone?"\n"+tr("Telefon do salonu: {0}",[b.salon_phone]):"")+"\n"+tr("Odwołanie: aplikacja → Moje rezerwacje")+"\nhttps://radomskolastminute.pl/#moje"};
  }
  function icsUtc(d){return d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"")}
  function icsEsc(t){return String(t||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
  function icsFold(l){var out="",n=0;for(var i=0;i<l.length;i++){var ch=l.charAt(i),c=l.charCodeAt(i),bl=c<128?1:c<2048?2:3;if(c>=0xD800&&c<0xDC00&&i+1<l.length){ch+=l.charAt(++i);bl=4}if(n+bl>74){out+="\r\n ";n=1}out+=ch;n+=bl}return out}
  function calIcs(b){
    var c=calInfo(b),L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Last Minute Radomsko//PL","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT",
      "UID:"+b.id+"@radomskolastminute.pl","DTSTAMP:"+icsUtc(new Date()),"DTSTART:"+icsUtc(c.st),"DTEND:"+icsUtc(c.en),"SUMMARY:"+icsEsc(c.title)];
    if(c.loc)L.push("LOCATION:"+icsEsc(c.loc));
    L.push("DESCRIPTION:"+icsEsc(c.desc),"URL:https://radomskolastminute.pl/#moje","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(c.title),"TRIGGER:-PT1H","END:VALARM","END:VEVENT","END:VCALENDAR");
    return L.map(icsFold).join("\r\n")+"\r\n";
  }
  function calGoogle(b){
    var c=calInfo(b);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(c.title)+"&dates="+icsUtc(c.st)+"/"+icsUtc(c.en)+
      "&details="+encodeURIComponent(c.desc)+(c.loc?"&location="+encodeURIComponent(c.loc):"")+"&ctz=Europe%2FWarsaw";
  }
  function calDl(id){
    var b=(myBk||[]).filter(function(x){return String(x.id)===String(id)})[0];if(!b)return;
    try{
      var ics=calIcs(b),nm="wizyta-"+String(b.date)+"-"+String(b.time).replace(":","")+".ics";
      /* iPhone/iPad: plik otwierany bezpośrednio pokazuje okno „Dodaj do Kalendarza” */
      if(isIOS())location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics);
      else saveBlob(new Blob([ics],{type:"text/calendar;charset=utf-8"}),nm);
    }catch(e){toast(tr("Nie udało się przygotować pliku kalendarza."))}
  }
  /* --- okno rezerwacji --- */
  function bkOpen(slotId){
    bk={open:true,slot:slotId,svc:"",time:"",step:me.st==="client"?"confirm":(me.st==="salon"||me.st==="other"||curId)?"salon":"auth",mode:"register",err:"",busy:false};
    paintBk();
  }
  function bkClose(){bk.open=false;var el=$("bkSheet");if(el)el.remove();document.body.classList.remove("bk-open")}
  function paintBk(){
    var el=$("bkSheet");
    if(!el){el=document.createElement("div");el.id="bkSheet";el.className="bksheet";document.body.appendChild(el);document.body.classList.add("bk-open")}
    var x=bk.slot&&slots[bk.slot],s=x&&salons[x.salonId],head="",body="",reg=bk.mode==="register";
    var rng=!!(x&&isRange(x));
    if(x&&s&&bk.step!=="done")head=rng?'<div class="bksum"><b>'+esc(s.name)+'</b><div>'+esc(bkWhen(x))+'–'+endOf(x)+' · '+tr("Wolne godziny")+'</div></div>':
      '<div class="bksum"><b>'+esc(s.name)+'</b><div>'+esc(bkWhen(x))+' · '+esc(svcName(x.service))+(x.dur?' <span class="meta">'+x.dur+' min</span>':'')+'</div>'+(noPrice(s)?'':'<div class="price">'+priceHtml(x)+'</div>')+'</div>';
    var pick="";
    if(rng&&s&&bk.step==="confirm"){
      var ch=rangeChoices(s,x);
      if(!ch.length)pick='<p class="note warn">'+tr("W tym okienku nie ma już wolnego czasu na rezerwację.")+'</p>';
      else{
        if(!ch.some(function(v){return String(v.id)===String(bk.svc)}))bk.svc=String(ch[0].id);
        var sv=ch.filter(function(v){return String(v.id)===String(bk.svc)})[0],st=rangeStarts(x,+sv.dur);
        if(st.indexOf(bk.time)<0)bk.time=st[0];
        pick=(noPrice(s)?'<p class="sub">'+tr("Usługę ustalisz z gabinetem. Rezerwujesz do 30 minut.")+'</p>':
          '<div class="field"><label class="f" for="bkSvc">'+tr("Usługa")+'</label><select id="bkSvc">'+ch.map(function(v){return '<option value="'+esc(String(v.id))+'"'+(String(v.id)===String(bk.svc)?' selected':'')+'>'+esc(svcName(v.name))+' · '+v.dur+' min · '+esc(priceLabel(v))+'</option>'}).join("")+'</select></div>')+
          '<div class="field"><label class="f" for="bkTime">'+tr("Godzina rozpoczęcia")+'</label><select id="bkTime">'+st.map(function(t){return '<option value="'+t+'"'+(t===bk.time?' selected':'')+'>'+t+'–'+fromMin(toMin(t)+(+sv.dur))+'</option>'}).join("")+'</select></div>';
      }
    }
    var err='<p class="err" id="bkErr"'+(bk.err?'':' hidden')+'>'+esc(bk.err)+'</p>';
    if(bk.step==="salon")body='<p>'+tr("W tej przeglądarce zalogowany jest salon. Żeby wejść jako klient, wyloguj salon. Profil i terminy salonu zostaną bez zmian.")+'</p><div class="btn-row"><button class="btn" type="button" id="bkSalonOut">'+tr("Wyloguj salon i wejdź jako klient")+'</button><button class="btn ghost" type="button" data-bkclose="1">'+tr("Zamknij")+'</button></div>';
    else if(bk.step==="auth")body='<p class="sub">'+(reg?tr("Załóż konto klienta – wystarczy pseudonim i hasło. Nie podajesz telefonu ani e-maila."):tr("Zaloguj się pseudonimem i hasłem."))+'</p><form id="bkAuth" novalidate>'+
      '<div class="field"><label class="f" for="bkNick">'+tr("Pseudonim")+'</label><input id="bkNick" maxlength="20" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"></div>'+
      '<div class="field"><label class="f" for="bkPass">'+tr("Hasło")+'</label><span class="pw"><input id="bkPass" type="password" autocomplete="'+(reg?"new-password":"current-password")+'"><button type="button" class="pwb" data-pw="bkPass" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>'+
      (reg?'<div class="field"><label class="f" for="bkPass2">'+tr("Powtórz hasło")+'</label><span class="pw"><input id="bkPass2" type="password" autocomplete="new-password"><button type="button" class="pwb" data-pw="bkPass2" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>'+
        (termsOk()?'<p class="hint">'+tr("Zakładając konto, akceptujesz zasady korzystania i informację o prywatności (na dole strony).")+'</p>':'<label class="chk" for="bkTerms" style="margin:2px 0 6px"><input type="checkbox" id="bkTerms"> '+tr("Akceptuję zasady korzystania i informację o prywatności (na dole strony).")+'</label>'):'')+
      err+'<div class="btn-row"><button class="btn" type="submit" id="bkAuthBtn">'+(bk.slot?(reg?tr("Załóż konto i dalej"):tr("Zaloguj i dalej")):(reg?tr("Załóż konto"):tr("Zaloguj")))+'</button><button class="link" type="button" id="bkSwitch">'+(reg?tr("Mam już konto"):tr("Załóż konto"))+'</button></div></form>'+
      (reg?'':forgotHtml("client"))+(reg?'<p class="hint">'+tr("Pseudonim: 3–20 znaków (litery, cyfry, . _ -), musi być wolny. Hasło: min. 6 znaków. Zapamiętaj je – gdy je zapomnisz, napisz do nas, a nadamy nowe.")+'</p>':'');
    else if(bk.step==="confirm")body=pick+'<p class="sub">'+tr("Salon potwierdzi rezerwację w ciągu 30 minut (prośby z wieczoru i nocy – rano). Do tego czasu termin czeka na Ciebie.")+'</p>'+err+
      '<div class="btn-row"><button class="btn" type="button" id="bkSend"'+(bk.busy||(rng&&!bk.time)?' disabled':'')+'>'+ic(IC_CAL)+tr("Wyślij prośbę o rezerwację")+'</button><button class="btn ghost" type="button" data-bkclose="1">'+tr("Anuluj")+'</button></div>'+
      '<p class="hint">'+tr("Rezerwujesz jako")+' <b>'+esc(me.nick)+'</b> · <button class="link" type="button" id="cLogout">'+tr("Wyloguj")+'</button></p>';
    else if(bk.step==="done")body='<p><b>'+tr("Prośba wysłana.")+'</b> '+tr("Salon odpowie najpóźniej w 30 minut (wieczorem i w nocy – rano). Status zobaczysz w „Moje rezerwacje”.")+'</p>'+acPushHtml()+
      '<div class="btn-row"><button class="btn" type="button" id="bkGoMine">'+tr("Moje rezerwacje")+'</button><button class="btn ghost" type="button" data-bkclose="1">'+tr("Zamknij")+'</button></div>';
    el.innerHTML='<div class="bkback" data-bkclose="1"></div><div class="bkbox card pad" role="dialog" aria-modal="true" aria-labelledby="bkTitle">'+
      '<div class="bktop"><h2 id="bkTitle">'+(bk.step==="done"?tr("Gotowe"):(bk.step==="auth"||bk.step==="salon")&&!bk.slot?tr("Konto klienta"):tr("Rezerwacja"))+'</h2><button class="bkx" type="button" data-bkclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+head+body+'</div>';
    var f=el.querySelector("#bkNick")||el.querySelector("#bkSend")||el.querySelector("#bkGoMine");if(f)try{f.focus()}catch(e){}
  }
  /* --- ochrona „nie jestem robotem” (Cloudflare Turnstile) i limit zakładania kont na urządzeniu --- */
  var CAP={wid:null,ready:null,pend:null};
  function capKey(){var c=window.FLM_CONFIG||{};return String(c.turnstileSiteKey||"").trim()}
  function capLoad(){
    if(CAP.ready)return CAP.ready;
    CAP.ready=new Promise(function(res,rej){
      if(window.turnstile)return res();
      window.flmCapLoaded=function(){res()};
      var sc=document.createElement("script");sc.async=true;
      sc.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=flmCapLoaded";
      sc.onerror=function(){CAP.ready=null;var e=new Error("captcha_load");e.code="captcha";rej(e)};
      document.head.appendChild(sc);
    });
    return CAP.ready;
  }
  function capHost(){
    var h=$("capHost");
    if(!h){h=document.createElement("div");h.id="capHost";h.className="caphost";h.hidden=true;h.setAttribute("role","dialog");h.setAttribute("aria-modal","true");
      h.innerHTML='<p id="capTxt"></p><div id="capBox"></div><button type="button" class="link" id="capX"></button>';document.body.appendChild(h);
      $("capX").addEventListener("click",function(){if(CAP.pend){var e=new Error("captcha_cancel");e.code="captcha";CAP.pend(null,e)}});}
    $("capTxt").textContent=tr("Potwierdź, że nie jesteś robotem");$("capX").textContent=tr("Anuluj");
    return h;
  }
  /* zwraca jednorazowy token (null = ochrona wyłączona w config.js) */
  /* token „nie jestem robotem” pobierany z wyprzedzeniem – gdy ktoś zaczyna wpisywać login,
     sprawdzenie dzieje się w tle i samo logowanie jest szybsze */
  var capPre=null;
  function capPrefetch(){if(!capKey()||capPre||CAP.pend)return;capPre={ts:Date.now(),p:capFetch().catch(function(){capPre=null;return null})}}
  async function capToken(){
    if(!capKey())return null;
    if(capPre){var pr=capPre;capPre=null;if(Date.now()-pr.ts<240000){var t=await pr.p;if(t)return t}}
    return capFetch();
  }
  document.addEventListener("focusin",function(e){var id=e.target&&e.target.id;if(id==="le"||id==="lp"||id==="ln"||id==="bkNick"||id==="bkPass")capPrefetch()});
  /* przycisk w trakcie logowania: kółko, opis etapu i licznik sekund */
  function busyBtn(b,label){
    if(!b)return {step:function(){},done:function(){}};
    var orig=b.innerHTML,t0=Date.now(),cur=label,st=document.createElement("p");st.className="busyline";st.setAttribute("role","status");
    b.disabled=true;b.classList.add("busy");b.parentNode.parentNode.insertBefore(st,b.parentNode.nextSibling);
    function paint(){var sec=Math.floor((Date.now()-t0)/1000);b.innerHTML='<span class="spin" aria-hidden="true"></span>'+esc(cur);st.textContent=sec>=1?tr("Trwa: {0} s",[sec])+(sec>=8?" – "+tr("to normalne przy słabszym internecie, nie zamykaj aplikacji."):""):""}
    paint();var iv=setInterval(paint,500);
    return {step:function(l){cur=l;paint()},done:function(){clearInterval(iv);try{st.remove()}catch(e){}if(document.body.contains(b)){b.classList.remove("busy");b.innerHTML=orig;b.disabled=false}}};
  }
  async function capFetch(){
    if(!capKey())return null;
    await capLoad();
    var h=capHost();
    return new Promise(function(res,rej){
      var done=false,to=setTimeout(function(){var e=new Error("captcha_timeout");e.code="captcha";fin(null,e)},90000);
      function fin(t,e){if(done)return;done=true;clearTimeout(to);h.hidden=true;CAP.pend=null;if(e)rej(e);else res(t)}
      CAP.pend=fin;
      try{
        if(CAP.wid===null)CAP.wid=window.turnstile.render("#capBox",{sitekey:capKey(),execution:"execute",appearance:"interaction-only",language:LANG==="en"?"en":"pl",
          callback:function(t){if(CAP.pend)CAP.pend(t)},
          "error-callback":function(){if(CAP.pend){var e=new Error("captcha_failed");e.code="captcha";CAP.pend(null,e)}return true},
          "before-interactive-callback":function(){h.hidden=false},
          "after-interactive-callback":function(){h.hidden=true}});
        else window.turnstile.reset(CAP.wid);
        window.turnstile.execute(CAP.wid);
      }catch(e){var e2=new Error("captcha_failed");e2.code="captcha";fin(null,e2)}
    });
  }
  function isCapErr(e){var m=String(e&&e.message||"").toLowerCase();return (e&&e.code==="captcha")||m.indexOf("captcha")>=0}
  /* najwyżej 3 nowe konta klienta na godzinę z jednego urządzenia (dodatkowo limit sieci w bazie) */
  function devSignups(){var a=[];try{a=JSON.parse(localStorage.getItem("flm_signups")||"[]")||[]}catch(e){}var now=Date.now();return a.filter(function(t){return now-t<864e5})}
  function devLimited(){var now=Date.now();return devSignups().filter(function(t){return now-t<36e5}).length>=3}
  function devSignupAdd(){var a=devSignups();a.push(Date.now());try{localStorage.setItem("flm_signups",JSON.stringify(a))}catch(e){}}
  function bkShowErr(m){var e=$("bkErr");if(e){e.textContent=m;e.hidden=false}var b=$("bkAuthBtn");if(b)b.disabled=false}
  function bkAuthMsg(e){
    var c=e&&e.code,m=String(e&&e.message||"").toLowerCase();
    if(c==="nick_limit"||c==="dev_limit")return tr("Z tego urządzenia lub sieci założono ostatnio kilka kont. Spróbuj ponownie za godzinę albo zaloguj się na istniejące konto.");
    if(isCapErr(e))return tr("Nie udało się potwierdzić, że nie jesteś robotem. Spróbuj ponownie.");
    if(c==="nick_taken")return tr("Ten pseudonim jest zajęty, wybierz inny.");
    if(c==="nick_reserved")return tr("Tego pseudonimu nie można użyć. Wybierz inny.");
    if(c==="nick_invalid")return tr("Pseudonim: 3–20 znaków – litery, cyfry oraz . _ - (bez spacji).");
    if(c==="confirm"||m.indexOf("not confirmed")>=0)return tr("Konto wymaga potwierdzenia, a aplikacja nie wysyła e-maili. Administrator musi wyłączyć opcję Confirm email w Supabase.");
    if(m.indexOf("invalid login")>=0)return tr("Nieprawidłowy pseudonim lub hasło.");
    if(m.indexOf("rate limit")>=0||m.indexOf("too many")>=0)return tr("Za dużo prób. Spróbuj ponownie za kilka minut.");
    if(m.indexOf("password")>=0)return tr("Hasło jest za słabe. Użyj co najmniej 6 znaków.");
    if(m.indexOf("fetch")>=0||m.indexOf("network")>=0)return tr("Brak połączenia z internetem. Spróbuj ponownie.");
    return tr("Nie udało się. Spróbuj ponownie.");
  }
  async function bkAuthSubmit(){
    var reg=bk.mode==="register",n=($("bkNick").value||"").trim(),p=$("bkPass").value||"";
    if(!NICK_RE.test(n))return bkShowErr(tr("Pseudonim: 3–20 znaków – litery, cyfry oraz . _ - (bez spacji)."));
    if(p.length<6)return bkShowErr(tr("Hasło musi mieć co najmniej 6 znaków."));
    if(reg&&p!==$("bkPass2").value)return bkShowErr(tr("Hasła nie są takie same."));
    if(reg&&$("bkTerms")&&!$("bkTerms").checked)return bkShowErr(tr("Zaznacz akceptację zasad korzystania."));
    var bz=busyBtn($("bkAuthBtn"),capKey()?tr("Sprawdzam zabezpieczenie…"):(reg?tr("Zakładam konto…"):tr("Loguję…")));
    try{
      if(reg&&devLimited()){var dl=new Error("dev_limit");dl.code="dev_limit";throw dl}
      var tok=await capToken();bz.step(reg?tr("Zakładam konto…"):tr("Loguję…"));
      var u=reg?await window.FLM_BOOK.register(n,p,tok):await window.FLM_BOOK.login(n,p,tok);
      if(reg)devSignupAdd();
      me={st:"client",nick:u.nick};myBk=null;myBkT=0;acPush="unknown",acRem="unknown";refreshAcPush();
      toast(reg?tr("Konto założone. Witaj, {0}!",[u.nick]):tr("Zalogowano jako {0}.",[u.nick]));
      if(bk.slot){bk.step="confirm";bk.err="";paintBk()}else{bkClose();cview="moje"}
      bz.done();render();
    }catch(e){bz.done();bkShowErr(bkAuthMsg(e))}
  }
  function bkErrMsg(e){
    var c=e&&e.code;
    if(c==="limit")return tr("Możesz mieć naraz najwyżej 2 rezerwacje w jednej branży (np. u fryzjera) i 4 łącznie. Odwołaj jedną w „Moje rezerwacje”.");
    if(c==="taken")return tr("Ktoś właśnie zajął ten termin. Wybierz inny.");
    if(c==="too_late")return tr("Na ten termin jest już za późno na rezerwację w aplikacji – zadzwoń do salonu.");
    if(c==="booking_off"){var bs=salons[(slots[bk.slot]||{}).salonId];return bs&&bs.smsOff?tr("Ten salon nie przyjmuje teraz rezerwacji w aplikacji. Zadzwoń do salonu."):tr("Ten salon nie przyjmuje teraz rezerwacji w aplikacji. Zadzwoń albo napisz SMS.")}
    if(c==="blocked")return tr("Twoje konto nie może rezerwować. Skontaktuj się z salonem telefonicznie.");
    if(c==="not_client")return tr("Zaloguj się jako klient.");
    if(c==="bad_time")return tr("Ta godzina jest już niedostępna – wybierz inną.");
    if(c==="bad_service")return tr("Tej usługi nie można zarezerwować w tym terminie.");
    if(c==="use_range"||c==="not_range"||c==="no_slot")return tr("Termin właśnie się zmienił. Zamknij okno i spróbuj ponownie.");
    return tr("Nie udało się wysłać prośby. Spróbuj ponownie.");
  }
  async function bkSend(){
    bk.busy=true;bk.err="";paintBk();
    try{
      var xs=slots[bk.slot];
      if(xs&&isRange(xs))await window.FLM_BOOK.bookRange(bk.slot,bk.svc||"default",bk.time);
      else{await window.FLM_BOOK.book(bk.slot);if(xs)slots[bk.slot]=Object.assign({},xs,{taken:true})}
      myBk=null;myBkT=0;bk.busy=false;refreshAcPush();
      /* okno „Gotowe” tylko wtedy, gdy można w nim włączyć powiadomienia; inaczej od razu „Moje rezerwacje” */
      if(acPushHtml().indexOf("data-ntf")>=0){bk.step="done";paintBk();keepFocus(render)}
      else{bkClose();mode="client";cview="moje";render();window.scrollTo(0,($("app").offsetTop||0)-10);toast(tr("Prośba wysłana."))}
      loadMyBk(true);
    }catch(e){bk.busy=false;bk.err=bkErrMsg(e);if(e&&e.code==="not_client"){me={st:"none",nick:""};bk.step="auth"}paintBk()}
  }
  async function clientLogout(){
    try{await window.FLM_AUTH.signOut()}catch(e){}
    me={st:"none",nick:""};myBk=null;myBkT=0;acPush="unknown",acRem="unknown";if(ct.open)ctClose();ct.msgs=null;ct.unread=0;ct.draft="";ct.err="";
    if(bk.open){bk.step="auth";bk.err="";paintBk()}
    if(cview==="moje")cview="find";
    toast(tr("Wylogowano."));render();
  }
  async function bkCancel(id){
    if(!window.confirm(tr("Odwołać tę rezerwację? Salon dostanie powiadomienie.")))return;
    try{await window.FLM_BOOK.cancel(id);toast(tr("Rezerwacja odwołana."));myBkT=0;loadMyBk(true)}
    catch(e){toast(e&&e.code==="too_late"?tr("Tej wizyty nie można już odwołać w aplikacji – zadzwoń do salonu."):tr("Nie udało się odwołać. Spróbuj ponownie."))}
  }
  /* --- salon: zakładka "Rezerwacje" --- */
  /* zakładka „Kalendarz”: liczba wizyt przy dniu, pod spodem wizyty wybranego dnia (z aplikacji i z telefonu) */
  var rcal={d:"",m:0};
  /* v197: kalendarze pokazują zawsze jeden pełny miesiąc; k = o ile miesięcy od bieżącego */
  function monPage(k){var n=new Date(),a=new Date(n.getFullYear(),n.getMonth()+k,1),t=a.toLocaleDateString(lc(),{month:"long",year:"numeric"});return {y:a.getFullYear(),m:a.getMonth(),pre:(a.getDay()+6)%7,len:new Date(a.getFullYear(),a.getMonth()+1,0).getDate(),ti:t.charAt(0).toUpperCase()+t.slice(1)}}
  function monOf(ds){var p=String(ds).split("-"),n=new Date();return (+p[0]-n.getFullYear())*12+(+p[1]-1-n.getMonth())}
  function rcalHtml(conf,card){
    var by={},fr={},t0=dateOf(0);
    conf.forEach(function(b){(by[b.date]=by[b.date]||[]).push(b)});
    ownSlots().forEach(function(x){if(!isPast(x)&&!(isTaken(x)&&(visOf(x.id)||slotBooking(x.id))))(fr[x.date]=fr[x.date]||[]).push(x)});
    if(!rcal.d)rcal.d=t0;
    var pg=monPage(rcal.m);
    function wn(ds){return (fr[ds]||[]).filter(function(x){return !isTaken(x)}).length}
    var h='<div class="card pad"><div class="cal rcal"><div class="calhead"><button type="button" class="calnav" id="rcalP" data-rcalnav="-1" aria-label="'+tr("Poprzedni miesiąc")+'"'+(rcal.m<=-1?' disabled':'')+'>‹</button><b>'+esc(pg.ti)+'</b><button type="button" class="calnav" id="rcalN" data-rcalnav="1" aria-label="'+tr("Następny miesiąc")+'"'+(rcal.m>=5?' disabled':'')+'>›</button></div><div class="calgrid">';
    for(var w=0;w<7;w++){var wd=new Date(2024,0,1+w).toLocaleDateString(lc(),{weekday:"short"}).replace(".","");h+='<span class="cwd'+(w>=5?' we':'')+'">'+esc(wd.charAt(0).toUpperCase()+wd.slice(1,3))+'</span>'}
    for(var i=0;i<pg.pre+pg.len;i++){if(i<pg.pre){h+='<span aria-hidden="true"></span>';continue}var dd=new Date(pg.y,pg.m,i-pg.pre+1),ds=ymd(dd),c=(by[ds]||[]).length,past=ds<t0;
      h+='<button type="button" id="rc'+ds+'" class="cd win'+(past&&!c?' past':'')+(ds===t0?' today':'')+(ds===rcal.d?' sel':'')+(i%7>=5?' we':'')+(c?' hasv':'')+'" data-rcal="'+ds+'"'+(past&&!c?' disabled':'')+' aria-pressed="'+(ds===rcal.d)+'" aria-label="'+esc(dayDate(offsetOf(ds)))+(c?", "+esc(tr("wizyty: {0}",[c])):"")+(wn(ds)?", "+esc(tr("wolne terminy: {0}",[wn(ds)])):"")+'"><span class="dn">'+dd.getDate()+'</span>'+(c?'<span class="dc">'+c+'</span>':wn(ds)?'<span class="dw"></span>':'')+'</button>'}
    var fl=(fr[rcal.d]||[]).slice().sort(sortSlots),l=(by[rcal.d]||[]).slice().sort(function(a,b){return slotStartMs(a)-slotStartMs(b)});
    return h+'</div></div></div><div class="selday" style="margin:16px 2px 8px"><b>'+esc(dayDate(offsetOf(rcal.d)))+'</b></div>'+(l.length?'<div class="list">'+l.map(card).join("")+'</div>':'<p class="empty kpust">'+tr("Tego dnia nie masz wizyt.")+'</p>')+
      [[tr("Wolne terminy"),false],[tr("Oznaczone jako zajęte"),true]].map(function(g){var a=fl.filter(function(x){return isTaken(x)===g[1]});return a.length?'<h3 style="margin:18px 2px 8px">'+g[0]+'</h3><div class="card pad" style="padding-top:4px;padding-bottom:4px">'+a.map(slotRow).join("")+'</div>':''}).join("");
  }
  function bkRow(b,btns){btns=chatBtn(b)+(btns||"");return '<div class="card pad bkc"><div class="bkh"><b>'+esc(b.nick)+(b.blocked?' <span class="bst no">'+tr("zablokowany")+'</span>':'')+'</b>'+bkPill(b)+'</div><div>'+esc(bkWhen(b))+(b.service?' · '+esc(svcName(b.service)):'')+(b.dur?' <span class="meta">'+b.dur+' min</span>':'')+'</div>'+(btns?'<div class="btn-row" style="margin-top:8px">'+btns+'</div>':'')+'</div>'}
  function bkConf(b){return slotStartMs(b)>Date.now()?bkRow(b,'<button class="btn ghost sm" type="button" data-bkmove="'+esc(b.id)+'">'+ic(IC_CAL)+tr("Zmień termin")+'</button><button class="btn ghost sm" type="button" data-bkscancel="'+esc(b.id)+'">'+tr("Odwołaj wizytę")+'</button>'):bkRow(b,"").replace('card pad bkc','card pad bkc dim')}
  function bkPend(b){return bkRow(b,'<button class="btn sm" type="button" data-bkok="'+esc(b.id)+'">'+tr("Potwierdź")+'</button><button class="btn ghost sm" type="button" data-bkno="'+esc(b.id)+'">'+tr("Odrzuć")+'</button><span class="meta">'+tr("odpowiedz do {0}",[hhmm(b.expires_at)])+'</span>')}
  function visWhen(v){return bkWhen(v)+"–"+fromMin(toMin(v.time)+(+v.dur||0))}
  function visCard(v){
    var past=v.date<dateOf(0);
    return '<div class="card pad bkc'+(past?' dim':'')+'"><div class="bkh"><b>'+esc(v.name)+'</b><span class="bst tel">'+ic(IC_PHONE)+tr("telefon")+'</span></div><div>'+esc(visWhen(v))+(v.service?' · '+esc(svcName(v.service)):'')+'</div>'+
      (past?'':'<div class="btn-row" style="margin-top:8px"><button class="btn ghost sm" type="button" data-vised="'+esc(v.id)+'">'+ic(IC_CAL)+tr("Zmień")+'</button><button class="btn ghost sm" type="button" data-visdel="'+esc(v.id)+'">'+tr("Usuń")+'</button></div>')+'</div>';
  }
  function kalHtml(){
    var h='<div class="rezh"><h2 style="margin:0">'+tr("Kalendarz")+'</h2><button class="btn sm" type="button" id="visAdd">+ '+tr("Dodaj wizytę")+'</button></div>';
    if(salBk===null)return h+loadingHtml();
    var p=salPending(),l=p.concat(salBk.filter(function(b){return b.status==="confirmed"}),salVis);
    if(p.length)h+='<h3 style="margin:4px 2px 8px">'+tr("Czekają na Twoją odpowiedź")+'</h3><div class="list" style="margin-bottom:16px">'+p.map(bkPend).join("")+'</div>';
    var un=unreadSum(salBk)-unreadSum(p);
    var KL='<div class="card mrows kl"><button class="mrow" type="button" data-snav="mine">'+ic(IC2_CLK)+'<span>'+tr("Lista wszystkich terminów")+'</span><i aria-hidden="true">›</i></button><button class="mrow" type="button" data-snav="rez">'+ic(IC2_CAL)+'<span>'+tr("Rezerwacje i historia")+(un>0?' <span class="badge">'+un+'</span>':'')+'</span><i aria-hidden="true">›</i></button></div>';
    if(pr()&&!rcal.all)return h+uKalHtml(l,function(b){return b.name!=null&&b.status==null?visCard(b):p.indexOf(b)>=0?bkRow(b,""):bkConf(b)})+KL;
    return h+(pr()?'<p class="ulink"><button class="link" type="button" data-rcalall="1">← '+tr("Najbliższe 14 dni")+'</button></p>':'')+rcalHtml(l,function(b){return b.name!=null&&b.status==null?visCard(b):p.indexOf(b)>=0?bkRow(b,""):bkConf(b)})+
      KL;
  }
  function rcalGo(d){rcal.d=d;rcal.m=Math.max(-1,Math.min(5,monOf(d)))}
  /* okno „Dodaj wizytę” / „Zmień wizytę” dla klienta, który umówił się przez telefon */
  var vf={open:false};
  function visOpen(v,godz,czas){
    var d=v?v.date:rcal.d>=dateOf(0)?rcal.d:dateOf(0);if(!needWrite())return;
    vf={open:true,id:v?v.id:null,n:v?v.name:"",d:d,g:v?v.time:godz||"",s:v?v.service||"":"",dur:v?+v.dur:czas||30,err:"",force:false,busy:false};visPaint();
    if(!v){var x=$("vfN");if(x)try{x.focus({preventScroll:true})}catch(e){}}
  }
  function visClose(){vf.open=false;var el=$("visSheet");if(el)el.remove();if(!bk.open&&!chat.open)document.body.classList.remove("bk-open")}
  function visPaint(){
    var el=$("visSheet"),sv=((salons[curId]||{}).services||[]),D=[10,15,20,30,40,45,60,75,90,105,120,150,180,210,240,300,360,420,480];
    if(!el){el=document.createElement("div");el.id="visSheet";el.className="bksheet";document.body.appendChild(el)}document.body.classList.add("bk-open");
    if(D.indexOf(vf.dur)<0){D.push(vf.dur);D.sort(function(a,b){return a-b})}
    var names=sv.map(function(x){return x.name});if(vf.s&&names.indexOf(vf.s)<0)names.unshift(vf.s);
    el.innerHTML='<div class="bkback" data-visclose="1"></div><div class="bkbox card pad" role="dialog" aria-modal="true" aria-labelledby="vfT"><div class="bktop"><h2 id="vfT">'+(vf.id?tr("Zmień wizytę"):tr("Dodaj wizytę"))+'</h2><button class="bkx" type="button" data-visclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div><form id="visForm" novalidate>'+
      '<div class="field"><label class="f" for="vfN">'+tr("Imię klienta")+'</label><input id="vfN" maxlength="40" autocomplete="off" value="'+esc(vf.n)+'"><p class="hint">'+tr("Samo imię, bez numeru telefonu. Widzisz je tylko Ty.")+'</p></div>'+
      '<div class="mvg"><div class="field"><label class="f" for="vfD">'+tr("Dzień")+'</label><input type="date" required id="vfD" min="'+dateOf(0)+'" max="'+dateOf(180)+'" value="'+esc(vf.d)+'"></div><div class="field"><label class="f" for="vfG">'+tr("Godzina")+'</label>'+timeSel('id="vfG"',vf.g)+'</div></div>'+
      '<div class="mvg"><div class="field"><label class="f" for="vfS">'+tr("Usługa")+'</label><select id="vfS"><option value="">'+tr("bez usługi")+'</option>'+names.map(function(n){return '<option value="'+esc(n)+'"'+(n===vf.s?' selected':'')+'>'+esc(svcName(n))+'</option>'}).join("")+'</select></div><div class="field"><label class="f" for="vfM">'+tr("Czas")+'</label><select id="vfM">'+D.map(function(m){return '<option value="'+m+'"'+(m===vf.dur?' selected':'')+'>'+m+' min</option>'}).join("")+'</select></div></div>'+
      '<p class="err" id="vfErr" role="alert"'+(vf.err?'':' hidden')+'>'+esc(vf.err)+'</p><div class="btn-row"><button class="btn" type="submit" id="vfOk"'+(vf.busy?' disabled':'')+'>'+(vf.force?tr("Zapisz mimo to"):tr("Zapisz wizytę"))+'</button><button class="btn ghost" type="button" data-visclose="1">'+tr("Anuluj")+'</button></div></form></div>';
  }
  function visRead(){var o=vf.d+vf.g+vf.dur;vf.n=$("vfN").value;vf.d=$("vfD").value;vf.g=($("vfG").value||"").slice(0,5);vf.s=$("vfS").value;vf.dur=+$("vfM").value;if(o!==vf.d+vf.g+vf.dur)vf.force=false}
  function visErrMsg(r){return {busy:tr("O tej porze masz inną wizytę albo zajęty termin. Wybierz inną godzinę albo zapisz mimo to."),past:tr("Ten dzień już minął. Wybierz późniejszy."),invalid:tr("Podaj dzień i godzinę."),name:tr("Podaj imię klienta, bez numeru telefonu."),limit:tr("Masz zapisanych bardzo dużo wizyt. Usuń niepotrzebne."),gone:tr("Tej wizyty już nie ma.")}[r]||tr("Nie udało się zapisać. Spróbuj ponownie.")}
  /* wspólne dla okna i Minutka; o: {n,d,g,dur,s} → {ok} albo {err,busy} */
  async function visDo(id,o,force){
    var r;try{r=await window.FLM_BOOK.visitSave(id,o.d,o.g,o.dur,o.n,o.s||null,force)}catch(e){r="error"}
    if(r!=="ok")return {err:visErrMsg(r),busy:r==="busy"};
    rcalGo(o.d);salBkT=0;salBkBusy=false;await loadSalBk(true);render();return {ok:true};
  }
  async function visDel(id){
    var r;try{r=await window.FLM_BOOK.visitDel(id)}catch(e){r="error"}
    if(r!=="ok"&&r!=="gone")return {err:tr("Nie udało się usunąć. Spróbuj ponownie.")};
    salVis=salVis.filter(function(v){return v.id!==id});render();salBkT=0;salBkBusy=false;await loadSalBk(true);return {ok:true};
  }
  async function visSend(){
    if(vf.busy)return;visRead();if(!vf.n.trim()||!vf.d||!vf.g){vf.err=visErrMsg(vf.n.trim()?"invalid":"name");visPaint();return}
    vf.busy=true;$("vfOk").disabled=true;var r=await visDo(vf.id,vf,vf.force);vf.busy=false;
    if(r.ok){visClose();toast(tr("Wizyta zapisana."));return}
    vf.err=r.err;vf.force=!!r.busy;if(vf.open)visPaint();
  }
  async function visAskDel(id){
    var v=salVis.filter(function(x){return x.id===id})[0];if(!v)return;
    if(!window.confirm(tr("Usunąć wizytę: {0}, {1}? Jeśli ta godzina była wolnym terminem, wróci na listę.",[v.name,bkWhen(v)])))return;
    var r=await visDel(id);toast(r.ok?tr("Wizyta usunięta."):r.err);
  }
  function rezHtml(s){
    var on=!!s.booking;
    var h='<h2>'+tr("Rezerwacje w aplikacji")+'</h2><div class="note" data-tiphost="1" style="display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between"><span>'+
      (on?'<b>'+tr("Rezerwacje są włączone.")+'</b>'+tipB(tr("Przy Twoich terminach klienci widzą przycisk „Zarezerwuj”. Każdą prośbę potwierdzasz albo odrzucasz tutaj.")):
          '<b>'+tr("Rezerwacje są wyłączone.")+'</b>'+tipB(tr("Klienci mogą tylko dzwonić i pisać SMS. Po włączeniu mogą też wysłać prośbę o rezerwację w aplikacji – widzisz wtedy tylko ich pseudonim.")))+
      '</span><span class="btn-row"><button class="btn '+(on?'ghost ':'')+'sm" type="button" id="bkToggle">'+(on?tr("Wyłącz"):tr("Włącz rezerwacje"))+'</button></span></div>';
    if(salBkErr)h+='<p class="note warn">'+tr("Lista rezerwacji jest niedostępna. Uruchom w Supabase plik supabase-rezerwacje.sql.")+'</p>';
    if(salBk===null)return h+loadingHtml();
    var now=Date.now(),pend=salPending(),up=salBk.filter(function(b){return b.status==="confirmed"&&slotStartMs(b)>now}),rest=salBk.filter(function(b){return pend.indexOf(b)<0&&up.indexOf(b)<0});
    if(!salBk.length)return h+'<p class="empty">'+tr("Nie ma jeszcze żadnych rezerwacji.")+'</p>';
    if(pend.length)h+='<h3 style="margin:18px 2px 8px">'+tr("Czekają na Twoją odpowiedź")+'</h3><div class="list">'+pend.map(bkPend).join("")+'</div>';
    up.sort(function(a,b){return slotStartMs(a)-slotStartMs(b)});
    h+='<h3 style="margin:18px 2px 8px">'+tr("Potwierdzone wizyty")+'</h3>'+(up.length?'<div class="list">'+up.map(bkConf).join("")+'</div>':'<p class="empty">'+tr("Brak potwierdzonych wizyt.")+'</p>');
    if(rest.length)h+=histHtml(rest,function(b){return bkRow(b,"").replace('card pad bkc','card pad bkc dim')});
    return h;
  }
  async function bkToggle(){var pid=eid();
    var s=salons[pid];if(!s||!needWrite())return;var on=!s.booking;
    try{await db.doc("salons/"+pid).update({booking:on});salons[pid]=Object.assign({},s,{booking:on});if(acting()&&$("bkToggle"))$("bkToggle").setAttribute("aria-checked",on?"true":"false");
      toast(on?tr("Rezerwacje w aplikacji włączone."):tr("Rezerwacje w aplikacji wyłączone. Oczekujące prośby możesz jeszcze potwierdzić."));render()}
    catch(e){toast(tr("Nie udało się zapisać. Najpierw uruchom w Supabase plik supabase-rezerwacje.sql."))}
  }
  async function bkDecide(id,ok){
    try{var r=await window.FLM_BOOK.decide(id,ok);
      toast(r==="confirmed"?tr("Rezerwacja potwierdzona. Klient dostanie powiadomienie."):r==="rejected"?tr("Prośba odrzucona. Termin wrócił na listę."):tr("Ta prośba jest już nieaktualna."));
      salBkT=0;loadSalBk(true)}
    catch(e){toast(tr("Nie udało się zapisać odpowiedzi. Spróbuj ponownie."))}
  }
  /* --- salon: zmiana dnia i godziny potwierdzonej wizyty (funkcja bazy salon_move_booking) --- */
  var mv={open:false,id:"",d:"",g:"",err:"",force:false,busy:false};
  /* cl = okno klienta: zamiast zmiany wysyła prośbę do salonu (zwykła wiadomość o stałej treści, którą rozpoznaje panel salonu) */
  function mvBk(id,cl){return ((cl?myBk:salBk)||[]).filter(function(x){return String(x.id)===String(id)})[0]}
  function mvOpen(id,o){
    o=o||{};var b=mvBk(id,o.cl);if(!b)return;if(chat.open)closeChat();
    mv={open:true,id:id,cl:!!o.cl,d:o.d||b.date,g:o.g||b.time,err:o.err||"",force:!!o.force,busy:false};mvPaint();
  }
  var MV_RE=/^Proszę o zmianę terminu na (\d\d)\.(\d\d) o (\d\d:\d\d)\.$/;
  function mvTxt(d,g){var p=d.split("-");return "Proszę o zmianę terminu na "+p[2]+"."+p[1]+" o "+g+"."}
  function mvZ(){try{return JSON.parse(localStorage.getItem("flm_zmiany")||"{}")||{}}catch(e){return {}}}
  /* ostatnia prośba klienta w rozmowie, na którą salon jeszcze nie zmienił terminu: {i,d,g} */
  function mvAsk(b,msgs){
    if(!b||b.status!=="confirmed"||slotStartMs(b)<=Date.now())return null;
    for(var i=msgs.length-1;i>=0;i--){var m=msgs[i],x;
      if(m.sender==="salon"&&/^Nowy termin wizyty:/.test(m.body))return null;
      if(m.sender!=="salon"&&(x=MV_RE.exec(m.body))){
        var y=+dateOf(0).slice(0,4),d=y+"-"+x[2]+"-"+x[1];if(d<dateOf(0))d=(y+1)+"-"+x[2]+"-"+x[1];
        return slotStartMs({date:d,time:x[3]})>Date.now()&&!(d===b.date&&x[3]===b.time)?{i:i,d:d,g:x[3]}:null}}
    return null;
  }
  /* klient: sprawdza godzinę i wysyła prośbę; {ok} albo {err} */
  async function mvReq(id,d,g){
    var b=mvBk(id,true),s=b&&salons[b.salon_id];if(!b)return {err:mvErrMsg("closed")};
    if(slotStartMs({date:d,time:g})<Date.now()+15*60000)return {err:mvErrMsg("past")};
    if(d>dateOf(60)||d===b.date&&g===b.time)return {err:tr("Wybierz inny dzień albo inną godzinę.")};
    if(s){var h=hoursOn(s,d);if(closedOn(s,d))return {err:tr("Tego dnia salon jest nieczynny. Wybierz inny dzień.")};
      if(h&&(toMin(g)<h.a||toMin(g)>=h.b))return {err:tr("Salon jest wtedy czynny {0}. Wybierz inną godzinę.",[fromMin(h.a)+"–"+fromMin(h.b)])}}
    try{await window.FLM_BOOK.send(id,mvTxt(d,g))}catch(e){return {err:chatErrMsg(e)}}
    var z=mvZ();z[id]={z:b.date+"|"+b.time,na:d+"|"+g};try{localStorage.setItem("flm_zmiany",JSON.stringify(z))}catch(e){}
    myBkT=0;loadMyBk(true);return {ok:true};
  }
  function mvReqInfo(b){var z=mvZ()[b.id];if(!z||z.z!==b.date+"|"+b.time||b.status!=="confirmed")return "";var p=z.na.split("|");
    return '<div class="meta">'+tr("Prośba o zmianę na {0} wysłana. Do odpowiedzi salonu obowiązuje obecny termin.",[esc(bkWhen({date:p[0],time:p[1]}))])+'</div>'}
  /* salon: „Zmień na …” pod prośbą klienta w rozmowie */
  async function mvAccept(btn){
    var id=chat.id,a=mvAsk(chatBk(),chat.msgs);if(!a||mv.busy)return;btn.disabled=true;mv.busy=true;
    var r=await mvDo(id,a.d,a.g,false);mv.busy=false;
    if(r.ok){toast(tr("Termin zmieniony na {0}. Klient dostanie wiadomość.",[bkWhen({date:a.d,time:a.g})]));if(chat.open&&chat.id===id){await loadChat();paintChat(true)}render();return}
    mvOpen(id,{d:a.d,g:a.g,err:r.err,force:r.busy});
  }
  function mvClose(){mv.open=false;var el=$("mvSheet");if(el)el.remove();if(!bk.open&&!chat.open)document.body.classList.remove("bk-open")}
  function mvPaint(){
    var b=mvBk(mv.id,mv.cl);if(!b)return mvClose();
    var el=$("mvSheet");if(!el){el=document.createElement("div");el.id="mvSheet";el.className="bksheet";document.body.appendChild(el)}
    document.body.classList.add("bk-open");
    el.innerHTML='<div class="bkback" data-mvclose="1"></div><div class="bkbox card pad" role="dialog" aria-modal="true" aria-labelledby="mvT"><div class="bktop"><h2 id="mvT">'+tr("Zmień termin")+'</h2><button class="bkx" type="button" data-mvclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+
      '<div class="bksum"><b>'+esc(mv.cl?b.salon_name:b.nick)+'</b><div>'+esc(bkWhen(b))+(b.service?' · '+esc(svcName(b.service)):'')+'</div></div><form id="mvForm" novalidate><div class="mvg">'+
      '<div class="field"><label class="f" for="mvD">'+tr("Nowy dzień")+'</label><input type="date" required id="mvD" min="'+dateOf(0)+'" max="'+dateOf(60)+'" value="'+esc(mv.d)+'"></div>'+
      '<div class="field"><label class="f" for="mvG">'+tr("Nowa godzina")+'</label>'+timeSel('id="mvG"',mv.g)+'</div></div>'+
      '<p class="err" id="mvErr" role="alert"'+(mv.err?'':' hidden')+'>'+esc(mv.err)+'</p><p class="hint">'+(mv.cl?tr("Salon dostanie Twoją prośbę. Do jego odpowiedzi obowiązuje obecny termin."):tr("Klient od razu dostanie wiadomość z nowym terminem."))+'</p>'+
      '<div class="btn-row"><button class="btn" type="submit" id="mvOk"'+(mv.busy?' disabled':'')+'>'+(mv.cl?tr("Wyślij prośbę"):mv.force?tr("Przesuń mimo to"):tr("Zapisz nowy termin"))+'</button><button class="btn ghost" type="button" data-mvclose="1">'+tr("Anuluj")+'</button></div></form></div>';
  }
  function mvErrMsg(r){return {busy:tr("O tej porze masz inną wizytę albo zajęty termin. Wybierz inną godzinę albo przesuń mimo to."),past:tr("Ta godzina już minęła. Wybierz późniejszą."),invalid:tr("Podaj dzień i godzinę."),closed:tr("Tej wizyty nie można już zmienić.")}[r]||tr("Nie udało się zmienić terminu. Spróbuj ponownie.")}
  /* wspólne dla okna i Minutka: {ok} albo {err,busy} */
  async function mvDo(id,d,g,force){
    var r;try{r=await window.FLM_BOOK.salonMove(id,d,g,force)}catch(e){r="error"}
    if(r==="ok"){salBkT=0;salBkBusy=false;await loadSalBk(true);return {ok:true}}return {err:mvErrMsg(r),busy:r==="busy"};
  }
  async function mvSend(){
    if(mv.busy)return;var d=$("mvD").value,g=($("mvG").value||"").slice(0,5);if(d!==mv.d||g!==mv.g)mv.force=false;mv.d=d;mv.g=g;
    if(!d||!g){mv.err=mvErrMsg("invalid");mvPaint();return}
    mv.busy=true;$("mvOk").disabled=true;var r=mv.cl?await mvReq(mv.id,d,g):await mvDo(mv.id,d,g,mv.force);mv.busy=false;
    if(r.ok&&mv.cl){mvClose();toast(tr("Prośba wysłana do salonu."));render();return}
    if(r.ok){mvClose();toast(tr("Termin zmieniony na {0}. Klient dostanie wiadomość.",[bkWhen({date:d,time:g})]));render();return}
    mv.err=r.err;mv.force=!!r.busy;if(mv.open)mvPaint();
  }
  async function bkSalonCancel(id){
    if(!window.confirm(tr("Odwołać tę wizytę? Klient dostanie powiadomienie, a termin wróci na listę (możesz go potem usunąć).")))return;
    try{await window.FLM_BOOK.salonCancel(id);toast(tr("Wizyta odwołana."));salBkT=0;loadSalBk(true)}
    catch(e){toast(tr("Nie udało się odwołać. Spróbuj ponownie."))}
  }
  function bkGuardSlot(id){var b=slotBooking(id);return !b||window.confirm(tr("Ten termin ma rezerwację klienta {0}. Klient dostanie powiadomienie o odwołaniu. Kontynuować?",[b.nick]))}
  setInterval(bkTick,20000);
  document.addEventListener("submit",function(e){if(e.target&&e.target.id==="visForm"){e.preventDefault();visSend()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&vf.open)visClose()});
  document.addEventListener("change",function(e){
    if(!vf.open||!e.target||e.target.id!=="vfS")return;visRead();
    var v=((salons[curId]||{}).services||[]).filter(function(x){return x.name===vf.s})[0];if(v&&+v.dur)vf.dur=+v.dur;vf.force=false;vf.err="";visPaint();var f=$("vfS");if(f)try{f.focus()}catch(x){}
  });
  document.addEventListener("change",function(e){
    var t=e.target;if(!bk.open||!t)return;
    if(t.id==="bkSvc"){bk.svc=t.value;bk.time="";paintBk();var f=$("bkSvc");if(f)try{f.focus()}catch(x){}}
    else if(t.id==="bkTime"){bk.time=t.value}
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"){if(chat.open)closeChat();else if(bk.open)bkClose()}
    else if(e.key==="Enter"&&!e.shiftKey&&chat.open&&e.target&&e.target.id==="chatTxt"){e.preventDefault();sendChat()}
  });

  /* --- CZAT przy rezerwacji (klient ↔ salon) --- */
  var chat={open:false,id:null,side:"",after:0,msgs:[],busy:false,timer:null};
  function chatBk(){var l=chat.side==="salon"?salBk:myBk;return (l||[]).filter(function(b){return b.id===chat.id})[0]||null}
  function chatBtn(b){if(!(b.chat_open||b.msgs>0))return "";return '<button class="btn ghost sm" type="button" data-chat="'+esc(b.id)+'">'+ic(IC_MSG)+tr("Wiadomości")+(b.unread?'<span class="badge">'+b.unread+'</span>':'')+'</button>'}
  function unreadSum(l){return (l||[]).reduce(function(a,b){return a+(b.unread||0)},0)}
  function openChat(id,side){
    chat={open:true,id:id,side:side,after:0,msgs:[],busy:false,timer:null};
    var el=$("chatSheet");if(!el){el=document.createElement("div");el.id="chatSheet";el.className="bksheet";document.body.appendChild(el)}
    document.body.classList.add("bk-open");paintChat(true);loadChat();
    chat.timer=setInterval(function(){if(!document.hidden)loadChat()},5000);
  }
  function closeChat(){
    if(chat.timer)clearInterval(chat.timer);chat.open=false;micStop();var el=$("chatSheet");if(el)el.remove();
    if(!bk.open)document.body.classList.remove("bk-open");
    if(chat.side==="salon"){salBkT=0;loadSalBk(true)}else{myBkT=0;loadMyBk(true)}
  }
  function chatListHtml(){
    if(!chat.msgs.length)return '<p class="hint" style="text-align:center;margin:14px 0">'+(chat.loaded?tr("Brak wiadomości. Napisz pierwszą – np. pytanie o usługę albo spóźnienie."):tr("Ładowanie…"))+'</p>';
    var mine=chat.side,ask=mine==="salon"?mvAsk(chatBk(),chat.msgs):null;
    return chat.msgs.map(function(m,i){var d=new Date(m.created_at);return '<div class="msg '+(m.sender===mine?'me':'them')+'"><div class="mb">'+esc(m.body)+'</div><div class="mt">'+hhmm(d)+'</div></div>'+(ask&&ask.i===i?'<div class="btn-row" style="margin:2px 0 10px"><button class="btn sm" type="button" data-mvacc="1">'+ic(IC_CAL)+tr("Zmień na {0}",[esc(bkWhen({date:ask.d,time:ask.g}))])+'</button></div>':'')}).join("");
  }
  function paintChat(first){
    var el=$("chatSheet");if(!el)return;var b=chatBk(),open=b?!!b.chat_open:true;
    if(first||!$("chatList")){
      var who=b?(chat.side==="salon"?b.nick:b.salon_name):"",when=b?bkWhen(b)+(b.service?' · '+svcName(b.service):''):"";
      el.innerHTML='<div class="bkback" data-chatclose="1"></div><div class="bkbox card pad chatbox" role="dialog" aria-modal="true" aria-labelledby="chatTitle">'+
        '<div class="bktop"><div><h2 id="chatTitle">'+esc(who||tr("Wiadomości"))+'</h2><div class="meta">'+esc(when)+'</div></div><button class="bkx" type="button" data-chatclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+
        (chat.side==="salon"&&b&&b.status==="confirmed"&&slotStartMs(b)>Date.now()?'<div class="btn-row" style="margin:0 0 8px"><button class="btn ghost sm" type="button" data-bkmove="'+esc(b.id)+'">'+ic(IC_CAL)+tr("Zmień termin")+'</button></div>':'')+
        '<div id="chatList" class="chatlist" aria-live="polite">'+chatListHtml()+'</div>'+
        (open?'<form id="chatForm" class="chatform" novalidate><label class="f sr" for="chatTxt">'+tr("Wiadomość")+'</label><textarea id="chatTxt" rows="2" maxlength="500" placeholder="'+tr("Napisz wiadomość…")+'"></textarea>'+(chat.side==="salon"?micHtml("chatTxt"):'')+'<button class="btn" type="submit" id="chatSend">'+tr("Wyślij")+'</button></form><p class="err" id="chatErr" hidden></p>'
             :'<p class="note">'+tr("Rozmowa jest zamknięta – można ją tylko przeczytać.")+'</p>')+
        (chat.side==="salon"&&b?'<p class="hint" style="margin-top:8px">'+(b.blocked?'<b>'+tr("Klient zablokowany.")+'</b> <button class="link" type="button" data-block="0">'+tr("Odblokuj")+'</button>':'<button class="link" type="button" data-block="1">'+tr("Zablokuj tego klienta")+'</button>')+'</p>':
          '<p class="hint" style="margin-top:8px">'+tr("Tylko tekst, do 500 znaków. Rozmowa znika 30 dni po wizycie.")+'</p>')+'</div>';
    }else $("chatList").innerHTML=chatListHtml();
    var L=$("chatList");if(L)L.scrollTop=L.scrollHeight;
  }
  async function loadChat(){
    if(!chat.open||chat.busy)return;chat.busy=true;
    try{var rows=await window.FLM_BOOK.messages(chat.id,chat.after)||[];chat.loaded=true;
      if(rows.length){chat.msgs=chat.msgs.concat(rows);chat.after=rows[rows.length-1].id}
      if(rows.length||chat.msgs.length===0)paintChat(false)}
    catch(e){chat.loaded=true;paintChat(false)}
    chat.busy=false;
  }
  function chatErrMsg(e){var c=e&&e.code;
    if(c==="closed")return tr("Rozmowa jest już zamknięta.");
    if(c==="too_fast")return tr("Chwileczkę – wysyłasz za szybko.");
    if(c==="too_many")return tr("Osiągnięto limit wiadomości w tej rozmowie. Zadzwoń, jeśli to pilne.");
    if(c==="bad_text")return tr("Wiadomość może mieć od 1 do 500 znaków.");
    if(c==="blocked_salon")return tr("Salon nie przyjmuje wiadomości z tego konta.");
    return tr("Nie udało się wysłać. Spróbuj ponownie.")}
  async function sendChat(){
    var t=$("chatTxt"),btn=$("chatSend"),err=$("chatErr"),v=(t&&t.value||"").trim();if(!v)return;micStop();
    btn.disabled=true;err.hidden=true;
    try{await window.FLM_BOOK.send(chat.id,v);t.value="";await loadChat()}
    catch(e){err.textContent=chatErrMsg(e);err.hidden=false}
    btn.disabled=false;try{t.focus()}catch(x){}
  }
  async function setBlock(on){
    var b=chatBk();if(!b)return;
    if(on&&!window.confirm(tr("Zablokować klienta {0}? Nie zarezerwuje już u Ciebie terminu ani do Ciebie nie napisze, a jego oczekujące prośby zostaną odrzucone.",[b.nick])))return;
    try{await window.FLM_BOOK.block(chat.id,on);toast(on?tr("Klient zablokowany."):tr("Klient odblokowany."));salBkT=0;await loadSalBk(true);paintChat(true)}
    catch(e){toast(tr("Nie udało się zapisać. Spróbuj ponownie."))}
  }

  /* --- dyktowanie (rozpoznawanie mowy w przeglądarce): ikonka mikrofonu przy polu wiadomości --- */
  var SRec=window.SpeechRecognition||window.webkitSpeechRecognition||null,rec=null,recFor="";
  var IC_MIC='<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>';
  function micHtml(id){return SRec?'<button type="button" class="micbtn" data-mic="'+id+'" aria-pressed="false" aria-label="'+tr("Dyktuj wiadomość")+'" title="'+tr("Dyktuj wiadomość")+'">'+ic(IC_MIC)+'</button>':''}
  function micPaint(){document.querySelectorAll("[data-mic]").forEach(function(b){var on=!!rec&&recFor===b.dataset.mic;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?tr("Zatrzymaj dyktowanie"):tr("Dyktuj wiadomość"))})}
  function micStop(){if(rec){try{rec.stop()}catch(e){}}}
  function micToggle(id){
    if(rec){var same=recFor===id;micStop();if(same)return}
    var ta=$(id);if(!ta||!SRec)return;
    var r;try{r=new SRec()}catch(e){toast(tr("Ta przeglądarka nie obsługuje dyktowania."));return}
    r.lang=LANG==="en"?"en-US":"pl-PL";r.interimResults=true;r.continuous=true;r.maxAlternatives=1;
    var base=ta.value.replace(/\s+$/,""),fin="";if(base)base+=" ";
    r.onresult=function(e){
      var interim="";for(var i=e.resultIndex;i<e.results.length;i++){var t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else interim+=t}
      var el=$(recFor);if(!el)return;var txt=(fin+interim).replace(/^\s+/,"");
      if(!base&&txt)txt=txt.charAt(0).toLocaleUpperCase(r.lang)+txt.slice(1);
      var max=+el.getAttribute("maxlength")||1000;el.value=(base+txt).slice(0,max);
      el.dispatchEvent(new Event("input",{bubbles:true}));
    };
    r.onerror=function(e){var c=e&&e.error;
      if(c==="not-allowed"||c==="service-not-allowed")toast(tr("Brak dostępu do mikrofonu. Zezwól na mikrofon w ustawieniach przeglądarki."));
      else if(c==="no-speech")toast(tr("Nic nie usłyszałem. Dotknij mikrofonu i mów wyraźnie."));
      else if(c==="network")toast(tr("Dyktowanie wymaga internetu."));
      else if(c&&c!=="aborted")toast(tr("Dyktowanie nie zadziałało. Spróbuj ponownie."))};
    r.onend=function(){if(rec===r){rec=null;recFor=""}micPaint();var el=$(id);if(el)try{el.focus()}catch(x){}};
    rec=r;recFor=id;
    try{r.start()}catch(e){rec=null;recFor="";toast(tr("Dyktowanie nie zadziałało. Spróbuj ponownie."))}
    micPaint();
  }

  /* --- kontakt z administratorem: salon (zakładka „Kontakt”), klient (okno), administrator (zakładka „Wiadomości”) --- */
  var ct={msgs:null,busy:false,draft:"",err:"",unread:0,uT:0,sending:false,open:false,timer:null},pendingCt=false;
  var adm={list:null,lT:0,busy:false,sel:null,msgs:null,draft:"",err:"",sending:false};
  function dtShort(ts){var d=new Date(ts),n=new Date();return (d.toDateString()===n.toDateString()?"":d.toLocaleDateString(lc(),{day:"numeric",month:"numeric"})+" ")+hhmm(d)}
  function ctMsgsHtml(msgs,meAdmin,emptyTxt){
    if(msgs===null)return '<p class="hint" style="text-align:center;margin:14px 0">'+tr("Ładowanie…")+'</p>';
    if(!msgs.length)return '<p class="hint" style="text-align:center;margin:14px 0">'+emptyTxt+'</p>';
    return msgs.map(function(m){var mine=meAdmin?m.from_admin:!m.from_admin;
      return '<div class="msg '+(mine?'me':'them')+'">'+(!mine&&!meAdmin?'<div class="mt" style="margin:0 4px 2px">'+tr("Administrator")+'</div>':'')+'<div class="mb">'+esc(m.body)+'</div><div class="mt">'+dtShort(m.created_at)+'</div></div>'}).join("");
  }
  function ctErrMsg(e){var c=e&&e.code;
    if(c==="too_fast")return tr("Chwileczkę – wysyłasz za szybko.");
    if(c==="too_many")return tr("Wysłano już dużo wiadomości. Spróbuj jutro.");
    if(c==="bad_text")return tr("Wiadomość może mieć od 1 do 1000 znaków.");
    if(c==="no_account"||c==="forbidden")return tr("Zaloguj się, żeby napisać do administratora.");
    if(c==="is_admin")return tr("Jesteś administratorem.");
    return tr("Nie udało się wysłać. Spróbuj ponownie.")}
  function ctFormHtml(withMic){
    return '<form id="ctForm" class="chatform" novalidate><label class="f sr" for="ctTxt">'+tr("Wiadomość do administratora")+'</label>'+
      '<textarea id="ctTxt" rows="3" maxlength="1000" placeholder="'+tr("Napisz, w czym możemy pomóc…")+'">'+esc(ct.draft)+'</textarea>'+(withMic?micHtml("ctTxt"):'')+'</form>'+
      '<p class="err" id="ctErr"'+(ct.err?'':' hidden')+'>'+esc(ct.err)+'</p>'+
      '<div class="btn-row" style="margin-top:8px"><button class="btn" type="submit" form="ctForm" id="ctSend"'+(ct.sending?' disabled':'')+'>'+ic(IC_SEND)+tr("Wyślij wiadomość do Administratora")+'</button></div>';
  }
  var CT_EMPTY=function(){return tr("Napisz do administratora aplikacji – np. pytanie, problem albo pomysł. Odpowiedź pojawi się tutaj.")};
  /* salon: zakładka Kontakt */
  function ctSalonHtml(){
    if(ct.msgs===null)ctLoad();
    return '<p style="margin:0 0 8px"><button class="link" type="button" data-snav="help">← '+tr("Pomoc")+'</button></p><h2>'+tr("Kontakt z administratorem")+'</h2><p class="sub">'+tr("Masz pytanie, problem albo pomysł? Napisz – odpowiedź zobaczysz tutaj, a przy włączonych powiadomieniach dostaniesz też powiadomienie.")+'</p>'+
      '<div class="card pad"><div id="ctList" class="chatlist" aria-live="polite">'+ctMsgsHtml(ct.msgs,false,CT_EMPTY())+'</div>'+ctFormHtml(true)+
      '<p class="hint" style="margin-top:8px">'+tr("Tylko tekst, do 1000 znaków.")+(SRec?' '+tr("Mikrofon: dotknij i mów – tekst wpisze się sam."):'')+'</p></div>';
  }
  /* „SZUKAM TERMINU”: klient pisze, czego szuka; salony z branży proponują godzinę (supabase-szukam-terminu.sql) */
  var rq={open:false,grp:"",service:"",day:0,part:"any",note:"",busy:false,err:"",mode:"day",range:6,wdays:[],parts:[]},rqOff=false,szukF="all";
  var myReq=null,myReqT=0,myReqBusy=false,salReq=null,salReqT=0,salReqBusy=false,rqEdit={};
  var RQ_GRPS=["fryzjer","uroda","masaz","stomatolog"];
  var RQ_SUG={fryzjer:["strzyżenie męskie","strzyżenie damskie","koloryzacja","broda","strzyżenie dziecka"],uroda:["manicure hybrydowy","pedicure","henna brwi","laminacja rzęs","oczyszczanie twarzy"],masaz:["masaż relaksacyjny","masaż leczniczy","masaż pleców"],stomatolog:["przegląd","ból zęba","higienizacja"]};
  function rqParts(){return [["any",tr("Dowolna pora")],["morning",tr("Rano (do 12)")],["afternoon",tr("Po południu (12–17)")],["evening",tr("Wieczorem (od 17)")]]}
  function rqPartTxt(p){return {any:tr("o dowolnej porze"),morning:tr("rano"),afternoon:tr("po południu"),evening:tr("wieczorem")}[p]||""}
  function rqDayTxt(d){var o=bkDayOff(d),p=String(d).split("-");return o===0?tr("dziś"):o===1?tr("jutro"):new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(lc(),{weekday:"short",day:"numeric",month:"numeric"})}
  var WDS=["pon","wt","śr","czw","pt","sob","nd"];
  function rqWdTxt(w){
    if(!w||!w.length||w.length===7)return "";
    var a=w.slice().sort();
    if(a.join(",")==="1,2,3,4,5")return tr("pon–pt");
    if(a.join(",")==="6,7")return tr("weekend");
    return a.map(function(x){return tr(WDS[x-1])}).join(", ");
  }
  function rqPartsTxt(ps){return (ps||[]).map(rqPartTxt).join(", ")}
  /* opis „kiedy” prośby: pilne / konkretny dzień / elastycznie */
  function rqWhenTxt(r){
    var m=r.mode||"day";
    if(m==="urgent")return tr("jak najszybciej")+" ("+rqDayTxt(r.day)+(r.day_to&&r.day_to!==r.day?" "+tr("lub")+" "+rqDayTxt(r.day_to):"")+")";
    if(m==="day")return rqDayTxt(r.day)+" "+(r.parts&&r.parts.length?rqPartsTxt(r.parts):rqPartTxt(r.part||"any"));
    var n=bkDayOff(r.day_to)+1,p=String(r.day_to).split("-"),w=rqWdTxt(r.wdays),pt=rqPartsTxt(r.parts);
    return tr("w ciągu {0} dni",[n])+" ("+tr("do")+" "+(+p[2])+"."+p[1]+")"+(w?" · "+w:"")+(pt?" · "+pt:"");
  }
  function rqUrgPill(r){return r.mode==="urgent"?'<span class="bst no rqurg">'+tr("PILNE")+'</span>':''}
  function reqCtaHtml(compact){
    if(mySlug||rqOff||mode!=="client")return "";
    if(compact)return '<p class="hint rqline"><button class="btn ghost sm" type="button" data-rqopen="1">'+ic(IC2_SRCH)+tr("Szukam terminu")+'</button>'+tipB(tr("Żaden termin nie pasuje? Napisz, czego szukasz – salony z tej branży dostaną powiadomienie i zaproponują godzinę."))+'</p>'+rqFilmBtn();
    return '<div class="rqcard"><b>'+tr("Nie ma terminu dla Ciebie?")+'</b><p>'+tr("Napisz, czego szukasz, np. „{0}, dziś po 16”. Salony z tej branży dostaną powiadomienie i zaproponują godzinę.",[tr({uroda:"hybryda",masaz:"masaż pleców",stomatolog:"przegląd"}[branch]||"strzyżenie męskie")])+'</p><button class="btn" type="button" data-rqopen="1">'+tr("Szukam terminu")+'</button>'+rqFilmBtn()+'</div>';
  }
  /* krótki film „Szukam terminu” (30 s): odtwarza się dopiero po dotknięciu */
  /* v197: kafelek jak przy filmie „Kasia znalazła termin” (wcześniej link) */
  function rqFilmBtn(){if(!FILMS||pr())return "";return '<div class="adtile rqtile"><button type="button" class="adbtn" data-rqfilm="1"><img src="film-szukam-terminu.jpg?v=2" alt="" width="72" height="128" loading="lazy"><span class="adt"><b>'+esc(tr("Zobacz, jak to działa"))+'</b><small>'+esc(tr("Napisz, czego szukasz, a salony zaproponują godzinę"))+' · 30 s</small></span><span class="adplay" aria-hidden="true">▶</span></button></div>'}
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("[data-rqfilm]");if(!b)return;
    var v=document.createElement("video");v.src="film-szukam-terminu.mp4?v=2";v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.poster="film-szukam-terminu.jpg?v=2";v.className="promovid";v.setAttribute("aria-label",tr("Film: jak działa „Szukam terminu”"));
    b.replaceWith(v);v.addEventListener("ended",function(){if(v.isConnected)v.replaceWith(b)});
    var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
  });
  function rqOpen(){
    if(me.st!=="client"){bk={open:true,slot:null,step:"auth",mode:"register",err:tr("Załóż konto albo zaloguj się (pseudonim i hasło), żeby wysłać prośbę do salonów. Salony zobaczą tylko pseudonim."),busy:false};paintBk();return}
    rq={open:true,grp:RQ_GRPS.indexOf(branch)>=0?branch:(rq.grp||"fryzjer"),service:"",day:nowMin()>=20*60+30?1:0,part:"any",note:"",busy:false,err:"",mode:"day",range:6,wdays:[],parts:[]};
    paintRq();setTimeout(function(){var t=$("rqSvc");if(t)try{t.focus()}catch(e){}},60);
  }
  function rqRead(){var a=$("rqSvc"),b=$("rqNote");if(a)rq.service=a.value;if(b)rq.note=b.value}
  function rqClose(){rq.open=false;var el=$("rqSheet");if(el)el.remove();if(!bk.open&&!chat.open&&!ct.open)document.body.classList.remove("bk-open")}
  function paintRq(){
    var el=$("rqSheet");if(!el){el=document.createElement("div");el.id="rqSheet";el.className="bksheet";document.body.appendChild(el)}
    document.body.classList.add("bk-open");
    function chip(attr,val,on,txt){return '<button type="button" class="chip" '+attr+'="'+esc(val)+'" aria-pressed="'+on+'">'+txt+'</button>'}
    var days="";for(var i=0;i<7;i++){if(i===0&&nowMin()>=21*60)continue;days+=chip("data-rqday",i,rq.day===i,esc(DAYS[i]))}
    el.innerHTML='<div class="bkback" data-rqx="1"></div><div class="bkbox card pad" role="dialog" aria-modal="true" aria-labelledby="rqTitle">'+
      '<div class="bktop"><div><h2 id="rqTitle">'+tr("Szukam terminu")+'</h2><div class="meta">'+tr("Salony z wybranej branży dostaną powiadomienie i zaproponują godzinę.")+'</div></div><button class="bkx" type="button" data-rqx="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+
      '<p class="rql">'+tr("Usługa w branży")+'</p><div class="chips">'+RQ_GRPS.map(function(g){return chip("data-rqgrp",g,rq.grp===g,esc(catName(g)))}).join("")+'</div>'+
      '<label class="rql" for="rqSvc">'+tr("Czego szukasz?")+'</label><input id="rqSvc" maxlength="80" autocomplete="off" list="rqSug" placeholder="'+esc(tr("np. ")+RQ_SUG[rq.grp][0])+'" value="'+esc(rq.service)+'"><datalist id="rqSug">'+RQ_SUG[rq.grp].map(function(x){return '<option value="'+esc(x)+'">'}).join("")+'</datalist>'+
      '<p class="rql">'+tr("Kiedy?")+'</p><div class="rqmodes">'+
        [["urgent","⚡ "+tr("Pilne"),tr("jak najszybciej: dziś lub jutro")],["day","📅 "+tr("Konkretny dzień"),tr("wybierasz dzień i porę")],["flex","🗓️ "+tr("Elastycznie"),tr("mogę poczekać, podaję zakres")]].map(function(m){
          return '<button type="button" class="rqmode" data-rqmode="'+m[0]+'" aria-pressed="'+(rq.mode===m[0])+'"><b>'+m[1]+'</b><small>'+m[2]+'</small></button>'}).join("")+'</div>'+
      (rq.mode==="urgent"?'<p class="hint" style="margin-top:8px">'+tr("Salony z branży dostaną powiadomienie z oznaczeniem PILNE. Szukamy dziś i jutro, o dowolnej porze.")+'</p>':'')+
      (rq.mode==="day"?'<p class="rql">'+tr("Dzień")+'</p><div class="chips">'+days+'</div>'+
        '<p class="rql">'+tr("Pora dnia")+'</p><div class="chips">'+rqParts().map(function(x){return chip("data-rqpart",x[0],rq.part===x[0],esc(x[1]))}).join("")+'</div>':'')+
      (rq.mode==="flex"?'<p class="rql">'+tr("W ciągu")+'</p><div class="chips">'+[[2,tr("3 dni")],[6,tr("tygodnia")],[13,tr("2 tygodni")]].map(function(x){return chip("data-rqrange",x[0],rq.range===x[0],esc(x[1]))}).join("")+'</div>'+
        '<p class="rql">'+tr("Dni tygodnia")+' <span class="meta">('+tr("nic nie zaznaczone = każdy dzień")+')</span></p><div class="chips">'+WDS.map(function(w,i){return chip("data-rqwd",i+1,rq.wdays.indexOf(i+1)>=0,esc(tr(w)))}).join("")+'</div>'+
        '<div class="chips" style="margin-top:6px">'+chip("data-rqwdq","15",rq.wdays.join(",")==="1,2,3,4,5",tr("pon–pt"))+chip("data-rqwdq","67",rq.wdays.join(",")==="6,7",tr("weekend"))+chip("data-rqwdq","",!rq.wdays.length,tr("każdy dzień"))+'</div>'+
        '<p class="rql">'+tr("Pora dnia")+' <span class="meta">('+tr("nic nie zaznaczone = dowolna")+')</span></p><div class="chips">'+rqParts().slice(1).map(function(x){return chip("data-rqpm",x[0],rq.parts.indexOf(x[0])>=0,esc(x[1]))}).join("")+'</div>':'')+
      '<label class="rql" for="rqNote">'+tr("Uwagi (nieobowiązkowe)")+'</label><textarea id="rqNote" rows="2" maxlength="200" placeholder="'+esc(tr("np. krótkie włosy, mogę od 16:30"))+'">'+esc(rq.note)+'</textarea>'+
      (rq.err?'<p class="note warn" role="alert" style="margin-top:10px">'+esc(rq.err)+'</p>':'')+
      '<p class="hint" style="margin-top:10px">'+tr("Salony zobaczą Twój pseudonim, usługę i termin. Propozycje zobaczysz w „Moje rezerwacje”. Prośba wygaśnie po ostatnim dniu, o który pytasz.")+'</p>'+
      '<div class="btn-row" style="margin-top:6px"><button class="btn" type="button" id="rqSend"'+(rq.busy?' disabled':'')+'>'+(rq.busy?tr("Wysyłam…"):tr("Wyślij do salonów"))+'</button><button class="btn ghost" type="button" data-rqx="1">'+tr("Anuluj")+'</button></div></div>';
  }
  async function rqSend(){
    rqRead();var sv=String(rq.service||"").trim();
    if(sv.length<2){rq.err=tr("Wpisz, jakiej usługi szukasz.");paintRq();return}
    if(!window.FLM_BOOK||!window.FLM_BOOK.reqCreate){rq.err=tr("Nie udało się wysłać. Spróbuj ponownie za chwilę.");paintRq();return}
    rq.busy=true;rq.err="";paintRq();
    if(rq.mode==="flex"&&rq.wdays.length){var ok=false;for(var i=0;i<=rq.range;i++){var dd=new Date();dd.setDate(dd.getDate()+i);if(rq.wdays.indexOf(((dd.getDay()+6)%7)+1)>=0)ok=true}if(!ok){rq.busy=false;rq.err=tr("W wybranym zakresie nie ma zaznaczonych dni tygodnia. Wydłuż zakres albo zaznacz inne dni.");paintRq();return}}
    var st;try{st=await window.FLM_BOOK.reqCreate({grp:rq.grp,service:sv,day:dateOf(rq.day),part:rq.part,note:String(rq.note||"").trim(),mode:rq.mode,dayTo:rq.mode==="flex"?dateOf(rq.range):null,wdays:rq.mode==="flex"&&rq.wdays.length?rq.wdays:null,parts:rq.mode==="flex"&&rq.parts.length?rq.parts:null})}catch(e){st="error"}
    rq.busy=false;
    if(st==="ok"){rqClose();toast(tr("Prośba wysłana. Propozycje salonów zobaczysz w „Moje rezerwacje”."));myReqT=0;mode="client";cview="moje";render();try{window.scrollTo(0,($("app").offsetTop||0)-10)}catch(e){}loadMyReq(true);return}
    rq.err={too_many:tr("Masz już 2 aktywne prośby w tej branży (albo 4 łącznie). Zamknij jedną w „Moje rezerwacje” i spróbuj ponownie."),too_fast:tr("Odczekaj minutę i spróbuj ponownie."),limit:tr("Wysłano już 5 próśb w ciągu doby. Spróbuj jutro."),invalid:tr("Sprawdź usługę i termin (po 21:00 wybierz jutro)."),blocked:tr("Twoje konto jest zablokowane."),not_client:tr("Zaloguj się na konto klienta.")}[st]||tr("Nie udało się wysłać. Spróbuj ponownie za chwilę.");
    paintRq();
  }
  async function loadMyReq(force){
    if(me.st!=="client"||myReqBusy||rqOff||!window.FLM_BOOK||!window.FLM_BOOK.reqMine)return;
    if(!force&&myReq&&Date.now()-myReqT<15000)return;
    myReqBusy=true;var old=JSON.stringify(myReq);
    try{myReq=await window.FLM_BOOK.reqMine()}catch(e){if(/request_mine|function/i.test(String(e&&e.message)))rqOff=true;if(!myReq)myReq=[]}
    myReqT=Date.now();myReqBusy=false;
    if(mode==="client"&&cview==="moje"&&JSON.stringify(myReq)!==old)keepFocus(render);
  }
  function myReqHtml(){
    if(rqOff)return "";
    loadMyReq();
    /* umówione w aplikacji są niżej jako wizyty (tam widać zmianę godziny i odwołanie), zamknięte już nie są potrzebne */
    var list=(myReq||[]).filter(function(r){
      if(r.status==="open")return true;
      if(r.status==="accepted")return (r.offers||[]).some(function(o){return o.accepted&&!o.booked&&offsetOf(o.day)>=0});
      return r.status!=="closed"&&!!(r.offers&&r.offers.length);
    });
    var h='<div class="rqmine"><h2>'+tr("Szukam terminu")+'</h2>';
    if(!list.length)return h+'<p class="hint">'+tr("Nie widzisz pasującego terminu? Napisz, czego szukasz – salony z branży dostaną powiadomienie.")+' <button class="link" type="button" data-rqopen="1">'+tr("Szukam terminu")+'</button></p></div>';
    h+=list.map(function(r){
      var open=r.status==="open",acc=r.status==="accepted",offers=r.offers||[];
      if(acc)offers=offers.filter(function(o){return o.accepted});
      var pill=open?'<span class="bst ok">'+tr("aktywna")+'</span>':acc?'<span class="bst ok">'+tr("umówiona")+'</span>':'<span class="bst no">'+(r.status==="closed"?tr("zamknięta"):tr("wygasła"))+'</span>';
      return '<div class="card pad bkc'+(open||acc?'':' dim')+'"><div class="bkh"><b>'+esc(r.service)+' '+rqUrgPill(r)+'</b>'+pill+'</div>'+
        '<div class="meta">'+esc(catName(r.grp))+' · '+esc(rqWhenTxt(r))+(r.note?' · '+esc(r.note):'')+'</div>'+
        (offers.length?'<div class="rqoffers">'+offers.map(function(o){
          return '<div class="rqoff'+(o.accepted?' rqok':'')+'"><div><b>'+esc(o.name)+'</b><div>'+(o.accepted?tr("Przyjęte:"):tr("proponuje"))+' '+esc(rqDayTxt(o.day))+' '+tr("o")+' '+esc(o.time)+(o.note?' – '+esc(o.note):'')+'</div>'+(o.accepted?'<div class="meta">'+(o.booked?tr("Wizyta jest w Twoich rezerwacjach poniżej – tam napiszesz do salonu albo ją odwołasz."):tr("Salon wie, że przyjdziesz. Jeśli coś się zmieni, zadzwoń."))+'</div>':'')+'</div>'+
            '<div class="btn-row">'+(open?'<button class="btn sm" type="button" data-rqacc="'+esc(r.id)+'|'+esc(o.salon_id)+'">'+tr("Przyjmuję")+'</button>':'')+((o.phone||"").trim()?'<a class="btn sm" data-call="'+esc(o.salon_id)+'" href="'+esc(telHref(o.phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń")+'</a>':'')+(o.slug?'<a class="btn ghost sm" href="#s/'+esc(o.slug)+'">'+tr("Salon")+'</a>':'')+'</div></div>'}).join("")+'</div>'
          :(open?'<p class="meta" style="margin:6px 0 0">'+tr("Czekamy na propozycje salonów. Gdy włączysz powiadomienia, dostaniesz informację na telefon.")+'</p>':''))+
        (open?'<div class="btn-row" style="margin-top:8px"><button class="btn ghost sm" type="button" data-rqclose="'+esc(r.id)+'">'+tr("Zamknij prośbę")+'</button></div>':'')+'</div>';
    }).join("");
    if(list.filter(function(r){return r.status==="open"}).length<2)h+='<p class="hint"><button class="link" type="button" data-rqopen="1">'+tr("Szukam terminu")+'</button> – '+tr("nowa prośba")+'</p>';
    return h+'</div>';
  }
  var rqBusy=false;
  async function rqAccept(v){
    var p=String(v).split("|");
    if(rqBusy)return;rqBusy=true;
    var st;try{st=await window.FLM_BOOK.reqAccept(p[0],p[1])}catch(e){st="error"}
    rqBusy=false;
    if(st==="booked"){toast(tr("Umówione!"));myBkT=0;loadMyBk(true)}
    else if(st==="ok")toast(tr("Przyjęte. Salon dostanie powiadomienie. Jeśli coś się zmieni, zadzwoń."));
    else toast({closed:tr("Ta prośba jest już nieaktualna."),invalid:tr("Ta godzina już minęła albo jest za blisko."),no_offer:tr("Ta propozycja jest już nieaktualna."),limit:tr("Masz już 2 aktywne rezerwacje w tej branży (albo 4 łącznie). Odwołaj jedną albo zadzwoń do salonu."),blocked:tr("Nie możesz przyjąć tej propozycji.")}[st]||tr("Nie udało się. Spróbuj ponownie."));
    loadMyReq(true);
  }
  async function rqCloseReq(id){
    try{await window.FLM_BOOK.reqClose(id);toast(tr("Prośba zamknięta."))}catch(e){toast(tr("Nie udało się. Spróbuj ponownie."))}
    loadMyReq(true);
  }
  /* salon: prośby klientów z branży */
  async function loadSalReq(force){
    if(!curId||isAdmin||salReqBusy||rqOff||!window.FLM_BOOK||!window.FLM_BOOK.salonReqs)return;
    if(!force&&salReq&&Date.now()-salReqT<30000)return;
    salReqBusy=true;var old=JSON.stringify(salReq);
    try{salReq=await window.FLM_BOOK.salonReqs()}catch(e){if(/salon_requests|function/i.test(String(e&&e.message)))rqOff=true;if(!salReq)salReq=[]}
    salReqT=Date.now();salReqBusy=false;
    if(mode==="salon"&&curId&&JSON.stringify(salReq)!==old)keepFocus(render);
  }
  function salReqNew(){return (salReq||[]).filter(function(r){return r.status!=="accepted"&&!r.my_time&&r.fits!==false}).length}
  function szukHtml(){
    var h='<h2>'+tr("Klienci szukają")+tipB(tr("Klienci z Twojej branży napisali, czego szukają. Masz wolne miejsce? Zaproponuj godzinę – klient dostanie powiadomienie i może ją przyjąć w aplikacji albo zadzwonić.")+(pr()?" "+tr("Widzisz tylko pseudonim klienta."):""))+'</h2>'+(pr()?'':'<p class="sub">'+ichs([ich(IC2_SEND,tr("Zaproponuj godzinę")),ich(IC2_EYEOFF,tr("tylko pseudonim"))])+'</p>');
    if(rqOff)return h+'<p class="empty">'+tr("Ta funkcja jest chwilowo niedostępna.")+'</p>';
    if(!salReq)return h+'<p class="empty">'+tr("Wczytuję…")+'</p>';
    if(!salReq.length)return h+'<p class="empty">'+tr("Teraz nikt nie szuka terminu w Twojej branży.")+'<br>'+ich(IC2_BELL,tr("dostaniesz powiadomienie (8–21)"))+'</p>';
    var me_s=salons[curId]||{},nu=salReq.filter(function(r){return r.mode==="urgent"&&r.status!=="accepted"}).length;
    h+='<div class="chips rqfilt"><button type="button" class="chip" data-szukf="all" aria-pressed="'+(szukF==="all")+'">'+tr("Wszystkie")+' ('+salReq.length+')</button><button type="button" class="chip" data-szukf="urgent" aria-pressed="'+(szukF==="urgent")+'">⚡ '+tr("Pilne")+' ('+nu+')</button></div>';
    if(!me_s.booking)h+='<p class="note">'+tr("Masz wyłączone rezerwacje w aplikacji – gdy klient przyjmie Twoją propozycję, zadzwoni do Ciebie.")+' <button class="link" type="button" data-snav="rez">'+tr("Włącz rezerwacje")+'</button> '+tr("– wtedy przyjęta propozycja od razu stanie się rezerwacją z czatem i przypomnieniami.")+'</p>';
    return h+salReqHtml();
  }
  function salReqHtml(){
    if(rqOff||!salReq||!salReq.length)return "";
    /* dni, które salon może zaproponować: zakres prośby i wybrane dni tygodnia */
    var opts=function(r,sel){var o="",from=Math.max(0,bkDayOff(r.day)),to=Math.min(13,bkDayOff(r.day_to||r.day));
      for(var i=from;i<=to;i++){var d=dateOf(i),p=d.split("-"),wd=((new Date(+p[0],+p[1]-1,+p[2]).getDay()+6)%7)+1;if(r.wdays&&r.wdays.length&&r.wdays.indexOf(wd)<0)continue;o+='<option value="'+d+'"'+(d===sel?' selected':'')+'>'+esc(rqDayTxt(d))+'</option>'}return o};
    var list=salReq.filter(function(r){return szukF!=="urgent"||r.mode==="urgent"});
    if(!list.length)return '<p class="empty">'+tr("Brak pilnych próśb.")+'</p>';
    return '<div class="list">'+
      list.map(function(r){
        var mine=!!r.my_time,edit=!mine||rqEdit[r.id],id=esc(r.id),day=r.my_day||r.day;
        if(r.status==="accepted")return '<div class="card pad bkc rqacc"><div class="bkh"><b>'+esc(r.service)+'</b><span class="bst ok">'+tr("przyjęta")+'</span></div>'+
          '<div><b>'+esc(r.nick)+'</b> '+tr("przyjął(-ęła) Twoją propozycję:")+' <b>'+esc(rqDayTxt(r.my_day))+' '+tr("o")+' '+esc(r.my_time)+'</b>'+(r.my_note?' – '+esc(r.my_note):'')+'</div>'+
          (r.booked?'<p class="meta" style="margin:6px 0 8px">'+tr("Wizyta jest w „Kalendarzu” – tam masz czat z klientem i możesz ją odwołać.")+'</p><button class="btn ghost sm" type="button" data-snav="rez">'+tr("Przejdź do rezerwacji")+'</button>'
            :'<p class="meta" style="margin:6px 0 0">'+tr("Zarezerwuj ten czas dla klienta. Klient przyjdzie albo zadzwoni, jeśli coś się zmieni.")+'</p>')+'</div>';
        var pts=r.parts&&r.parts.length?'<p class="meta" style="margin:6px 0 0">'+tr("Pora wybrana przez klienta:")+' '+esc(rqPartsTxt(r.parts))+' ('+tr("rano do 12, po południu 12–17, wieczorem od 17")+')</p>':'';
        return '<div class="card pad bkc'+(r.fits===false?' dim':'')+(r.mode==="urgent"?' rqurgc':'')+'"><div class="bkh"><b>'+esc(r.service)+' '+rqUrgPill(r)+'</b><span class="meta">'+esc(r.nick)+'</span></div>'+
          '<div>'+esc(rqWhenTxt(r))+'</div>'+(r.note?'<div class="meta">'+esc(r.note)+'</div>':'')+
          (r.fits===false?'<p class="meta" style="margin:6px 0 0">'+tr("Poza Twoimi godzinami otwarcia w tym zakresie – możesz mimo to zaproponować godzinę.")+'</p>':'')+(edit?pts:'')+
          (mine&&!rqEdit[r.id]?'<div class="rqmy">'+tr("Twoja propozycja:")+' <b>'+esc(rqDayTxt(r.my_day))+' '+esc(r.my_time)+'</b>'+(r.my_note?' – '+esc(r.my_note):'')+' <button class="link" type="button" data-rqedit="'+id+'">'+tr("Zmień")+'</button></div>':'')+
          (edit?'<div class="rqform"><select data-rqd="'+id+'" aria-label="'+tr("Dzień")+'">'+opts(r,day)+'</select>'+timeSel('data-rqt="'+id+'" aria-label="'+tr("Godzina")+'"',r.my_time)+'<input data-rqn="'+id+'" maxlength="200" placeholder="'+esc(tr("np. strzyżenie 50 zł (nieobowiązkowe)"))+'" value="'+esc(r.my_note||"")+'" aria-label="'+tr("Uwagi")+'"><button class="btn sm" type="button" data-rqoffer="'+id+'">'+tr("Wyślij propozycję")+'</button></div>':'')+
          '</div>'}).join("")+'</div>';
  }
  async function rqOffer(id){
    function v(a){var el=document.querySelector('['+a+'="'+id+'"]');return el?el.value:""}
    var d=v("data-rqd"),t=v("data-rqt"),n=v("data-rqn").trim();
    if(!/^\d{2}:\d{2}$/.test(t)){toast(tr("Wybierz godzinę."));return}
    var st;try{st=await window.FLM_BOOK.salonOffer(id,d,t,n)}catch(e){st="error"}
    if(st==="ok"){toast(tr("Propozycja wysłana. Klient dostanie powiadomienie."));delete rqEdit[id]}
    else toast({closed:tr("Ta prośba jest już nieaktualna."),invalid:tr("Ta godzina już minęła albo jest niepoprawna."),limit:tr("Limit propozycji na dziś został wyczerpany."),forbidden:tr("Nie możesz odpowiedzieć na tę prośbę."),outside:tr("Ta godzina nie pasuje do zakresu klienta (dzień, dzień tygodnia albo pora dnia).")}[st]||tr("Nie udało się wysłać. Spróbuj ponownie."));
    loadSalReq(true);
  }
  /* klient: okno */
  function ctOpen(){
    if(me.st!=="client"){bk={open:true,slot:null,step:"auth",mode:"login",err:tr("Zaloguj się, żeby napisać do administratora."),busy:false};paintBk();return}
    ct.open=true;ct.err="";
    var el=$("ctSheet");if(!el){el=document.createElement("div");el.id="ctSheet";el.className="bksheet";document.body.appendChild(el)}
    document.body.classList.add("bk-open");
    el.innerHTML='<div class="bkback" data-ctclose="1"></div><div class="bkbox card pad chatbox" role="dialog" aria-modal="true" aria-labelledby="ctTitle">'+
      '<div class="bktop"><div><h2 id="ctTitle">'+tr("Wiadomość do Administratora")+'</h2><div class="meta">'+tr("Odpowiedź pojawi się w tym oknie.")+'</div></div><button class="bkx" type="button" data-ctclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+
      '<div id="ctList" class="chatlist" aria-live="polite">'+ctMsgsHtml(ct.msgs,false,CT_EMPTY())+'</div>'+ctFormHtml(false)+
      '<p class="hint" style="margin-top:8px">'+tr("Tylko tekst, do 1000 znaków. Administrator widzi Twój pseudonim.")+'</p></div>';
    ctLoad();if(ct.timer)clearInterval(ct.timer);ct.timer=setInterval(function(){if(!document.hidden)ctLoad()},15000);
    setTimeout(function(){var t=$("ctTxt");if(t)try{t.focus()}catch(e){}},50);
  }
  function ctClose(){ct.open=false;if(ct.timer)clearInterval(ct.timer);ct.timer=null;micStop();var el=$("ctSheet");if(el)el.remove();if(!bk.open&&!chat.open)document.body.classList.remove("bk-open");keepFocus(render)}
  function ctPaintList(){var L=$("ctList");if(!L)return;var atEnd=L.scrollHeight-L.scrollTop-L.clientHeight<40;L.innerHTML=ctMsgsHtml(ct.msgs,false,CT_EMPTY());if(atEnd||ct.msgs&&ct.msgs.length)L.scrollTop=L.scrollHeight}
  async function ctLoad(){
    if(ct.busy||!window.FLM_BOOK)return;ct.busy=true;
    try{var r=await window.FLM_BOOK.contactGet();var ch=JSON.stringify(r)!==JSON.stringify(ct.msgs);ct.msgs=r;var hadU=ct.unread;ct.unread=0;ct.uT=Date.now();if(ch)ctPaintList();if(hadU&&!ct.open)keepFocus(render)}
    catch(e){if(ct.msgs===null){ct.msgs=[];ctPaintList()}}
    ct.busy=false;
  }
  async function ctSend(){
    var t=$("ctTxt"),v=(t&&t.value||"").trim();if(!v||ct.sending)return;
    micStop();ct.sending=true;ct.err="";var b=$("ctSend");if(b)b.disabled=true;var er=$("ctErr");if(er)er.hidden=true;
    try{await window.FLM_BOOK.contactSend(v);ct.draft="";var t2=$("ctTxt");if(t2)t2.value="";ct.sending=false;await ctLoad();toast(tr("Wiadomość wysłana do administratora."))}
    catch(e){ct.err=ctErrMsg(e);var er2=$("ctErr");if(er2){er2.textContent=ct.err;er2.hidden=false}}
    ct.sending=false;var b2=$("ctSend");if(b2)b2.disabled=false;
  }
  async function ctUnreadCheck(force){
    var who=(mode==="salon"&&curId&&!isAdmin)?"s":(me.st==="client")?"c":"";if(!who||!window.FLM_BOOK)return;
    if(!force&&Date.now()-ct.uT<60000)return;ct.uT=Date.now();
    try{var n=+(await window.FLM_BOOK.contactUnread())||0;if(n!==ct.unread){ct.unread=n;if(n&&(ct.open||(who==="s"&&sview==="kontakt")))ctLoad();else keepFocus(render)}}catch(e){}
  }
  function ctPendingGo(){
    if(!pendingCt)return;
    if(curId&&!isAdmin&&salons[curId]){pendingCt=false;mode="salon";sview="kontakt";render();return}
    if(me.st==="client"){pendingCt=false;mode="client";render();ctOpen()}
  }
  /* schowane: ostatnie pytanie w „Pomoc” (rozwija się dopiero po kliknięciu) */
  var CT_MAIL=String((window.FLM_CONFIG||{}).contactEmail||"").trim();
  function ctCardHtml(){
    var salon=mode==="salon"&&curId&&!isAdmin;if(isAdmin&&mode==="salon")return '';
    return '<details class="ctdet"'+(ct.unread?' open':'')+'><summary>'+tr("Kontakt z administratorem")+(ct.unread?'<span class="badge">'+ct.unread+'</span>':'')+'</summary>'+
      '<p>'+tr("Pytanie, problem z aplikacją albo pomysł? Napisz do nas – wystarczy być zalogowanym. Odpowiedź pojawi się w tym samym miejscu.")+'</p>'+
      '<p><button class="btn ghost sm" type="button" '+(salon?'data-snav="kontakt"':'data-ctopen="1"')+'>'+ic(IC_SEND)+tr("Wyślij wiadomość do Administratora")+'</button></p>'+
      (CT_MAIL?'<p class="meta">'+tr("Możesz też napisać e-mail (bez logowania):")+' <a href="mailto:'+esc(CT_MAIL)+'">'+esc(CT_MAIL)+'</a></p>':'')+'</details>';
  }
  /* administrator: zakładka Wiadomości */
  /* ===== komunikaty administratora (ramka na górze aplikacji + zakładka „Komunikaty” w panelu) ===== */
  var IC_MEGA='<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>';
  var ann={list:null,areas:null,busy:false,sending:false,f:{area:null,to:"all",cats:[],salon:"",nick:"",exp:"",title:"",body:""}},annShown=[],annT=0;
  function annKey(){var k="";try{k=localStorage.getItem("flm_dev")||"";if(!/^[A-Za-z0-9_-]{8,64}$/.test(k)){k=((window.crypto&&crypto.randomUUID)?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^A-Za-z0-9]/g,"").slice(0,32);localStorage.setItem("flm_dev",k)}}catch(e){k=""}return k}
  async function annLoad(force){
    if(!window.FLM_BOOK||!window.FLM_BOOK.annGet)return;
    if(!force&&Date.now()-annT<300000)return;annT=Date.now();
    try{annShown=await window.FLM_BOOK.annGet(annKey()||null)}catch(e){return}
    annPaint();
  }
  function annPaint(){
    var box=$("annBox");
    if(!box){var b=$("banner");if(!b)return;box=document.createElement("div");box.id="annBox";b.parentNode.insertBefore(box,b.nextSibling)}
    box.innerHTML=(annShown||[]).map(function(x){
      return '<div class="annc" role="status"><span class="annic" aria-hidden="true">'+ic(IC_MEGA)+'</span><div class="annx"><div class="annlab">'+tr("Komunikat od Last Minute Radomsko")+'</div><b>'+esc(x.title)+'</b><p>'+esc(x.body)+'</p></div>'+
        '<button class="annclose" type="button" data-annx="'+esc(x.id)+'" aria-label="'+tr("Zamknij komunikat")+'">'+tr("Zamknij")+'</button></div>';
    }).join("");
  }
  function annDismiss(id){
    annShown=(annShown||[]).filter(function(x){return String(x.id)!==String(id)});annPaint();
    try{window.FLM_BOOK.annSeen(+id,annKey()||null).catch(function(){})}catch(e){}
  }
  window.FLM_ON_AUTH=function(ev){nt.done={};nt.askShown=false;setTimeout(function(){ntfSync();ntAskMaybe()},2500);setTimeout(function(){annLoad(true)},800);if(ev==="SIGNED_IN"){pw.checked="";setTimeout(pwCheck,1200)}if(ev==="SIGNED_OUT"){pw.checked="";if(pw.open)pwClose();apw={key:"",pw:"",who:"",busy:""}}};
  document.addEventListener("visibilitychange",function(){if(!document.hidden)annLoad(false)});
  /* panel administratora */
  async function annAdmLoad(){
    if(!isAdmin||ann.busy||!window.FLM_BOOK)return;ann.busy=true;
    if(!ann.areas)try{ann.areas=await window.FLM_BOOK.annCities()}catch(e){}
    try{ann.list=await window.FLM_BOOK.annList()}catch(e){if(!ann.list)ann.list=[]}
    ann.busy=false;if(mode==="salon"&&sview==="adm-ann")keepFocus(render);
  }
  function annGrps(cats){return GROUPS.filter(function(g){return g.c.some(function(c){return (cats||[]).indexOf(c)>=0})}).map(function(g){return catName(g.k)})}
  function annTarget(x){
    if(x.salon_name)return tr("Salon:")+" "+x.salon_name;
    if(x.client_nick)return tr("Klient:")+" "+x.client_nick;
    if(x.to_salons&&x.to_clients)return tr("Wszyscy – salony i klienci");
    if(x.to_salons){var g=annGrps(x.cats);return tr("Salony")+(g.length?": "+g.join(", "):" – "+tr("wszystkie"))}
    if(x.to_clients)return tr("Klienci (także bez konta)");
    return "—";
  }
  /* obszar komunikatu: domyślnie ten, którego dotyczy ta strona; nazwy obszarów daje baza (tylko administratorowi) */
  function annArea(){return ann.f.area===null?CITY:ann.f.area}
  function annAreaName(k){if(!k)return tr("Wszystkie obszary");var a=(ann.areas||[]).filter(function(x){return x.key===k})[0];return a?a.name:k}
  function annWide(){return ann.f.to!=="salon"&&ann.f.to!=="client"}
  function annFormTarget(){var t=annFormWho();return annWide()&&(ann.areas||[]).length>1?annAreaName(annArea())+" – "+t:t}
  function annFormWho(){
    var f=ann.f;
    if(f.to==="salon"){var s=salons[f.salon];return tr("Salon:")+" "+(s?s.name:"?")}
    if(f.to==="client")return tr("Klient:")+" "+f.nick.trim();
    var cats=[];f.cats.forEach(function(g){cats=cats.concat(grpCats(g))});
    return annTarget({to_salons:f.to==="all"||f.to==="salons",to_clients:f.to==="all"||f.to==="clients",cats:f.to==="salons"?cats:[]});
  }
  function annAdmHtml(){
    if(ann.list===null)annAdmLoad();
    var f=ann.f;
    function rb(v,l){return '<label class="annto"><input type="radio" name="annTo" value="'+v+'"'+(f.to===v?' checked':'')+'> <span>'+l+'</span></label>'}
    var sl=Object.keys(salons).map(function(k){return salons[k]}).filter(function(s){return s&&s.id}).sort(function(a,b){return String(a.name||"").localeCompare(String(b.name||""),"pl")});
    var h='<div class="card pad annform">'+
      '<label class="f" for="annT">'+tr("Tytuł")+'</label><input id="annT" type="text" maxlength="80" value="'+esc(f.title)+'" placeholder="'+tr("np. Przerwa techniczna w niedzielę")+'">'+
      '<label class="f" for="annB">'+tr("Treść")+'</label><textarea id="annB" maxlength="600" rows="4">'+esc(f.body)+'</textarea><div class="hint" id="annBn">'+f.body.length+' / 600</div>'+
      (annWide()&&(ann.areas||[]).length>1?'<fieldset class="annfs"><legend class="f">'+tr("Obszar")+'</legend>'+[CITY].concat(ann.areas.map(function(x){return x.key}).filter(function(k){return k!==CITY}),[""]).map(function(k){return '<label class="annto"><input type="radio" name="annArea" value="'+esc(k)+'"'+(annArea()===k?' checked':'')+'> <span>'+esc(annAreaName(k))+'</span></label>'}).join("")+'</fieldset>':'')+
      '<fieldset class="annfs"><legend class="f">'+tr("Do kogo?")+'</legend>'+rb("all",tr("Wszyscy – salony i klienci (także bez konta)"))+rb("salons",tr("Salony – możesz wybrać branże"))+rb("clients",tr("Klienci (także bez konta)"))+rb("salon",tr("Jeden salon"))+rb("client",tr("Jeden klient"))+'</fieldset>'+
      (f.to==="salons"?'<div class="anncats"><p class="meta" style="margin:0 0 6px">'+tr("Branże (nic nie zaznaczone = wszystkie salony):")+'</p>'+GROUPS.map(function(g){return '<label class="chk"><input type="checkbox" data-anncat="'+g.k+'"'+(f.cats.indexOf(g.k)>=0?' checked':'')+'> '+esc(catName(g.k))+'</label>'}).join("")+'</div>':'')+
      (f.to==="salon"?'<label class="f" for="annS">'+tr("Salon")+'</label><select id="annS"><option value="">'+tr("— wybierz salon —")+'</option>'+sl.map(function(s){return '<option value="'+esc(s.id)+'"'+(f.salon===s.id?' selected':'')+'>'+esc(s.name||"?")+(s.approved===false?' ('+tr("niezatwierdzony")+')':'')+'</option>'}).join("")+'</select>':'')+
      (f.to==="client"?'<label class="f" for="annN">'+tr("Pseudonim klienta")+'</label><input id="annN" type="text" maxlength="20" value="'+esc(f.nick)+'" autocomplete="off">':'')+
      '<label class="f" for="annE">'+tr("Ważny do (opcjonalnie)")+'</label><input id="annE" type="date" required value="'+esc(f.exp)+'" min="'+dateOf(0)+'"><p style="margin:-6px 0 12px"><button class="link" type="button" onclick="var e=document.getElementById(\'annE\');e.value=\'\';e.dispatchEvent(new Event(\'input\',{bubbles:true}))">'+tr("Usuń datę")+'</button></p>'+
      '<p class="hint">'+tr("Komunikat pokaże się jako ramka na górze aplikacji przy najbliższym otwarciu, a osoby z włączonymi powiadomieniami dostaną go na telefon (między 8:00 a 21:00). Wysyłaj rzadko i tylko w sprawach aplikacji – bez reklam, inaczej ludzie wyłączą powiadomienia.")+'</p>'+
      '<div class="btn-row"><button class="btn" type="button" id="annSend"'+(ann.sending?' disabled':'')+'>'+ic(IC_SEND)+tr("Wyślij komunikat")+'</button></div></div>';
    h+='<h3 style="margin:22px 0 10px">'+tr("Wysłane komunikaty")+'</h3>';
    if(ann.list===null)return h+loadingHtml();
    if(!ann.list.length)return h+'<p class="empty">'+tr("Nie wysłano jeszcze żadnego komunikatu.")+'</p>';
    return h+ann.list.map(function(x){
      var exp=x.expires_at?new Date(x.expires_at):null,old=exp&&exp<new Date();
      return '<div class="card pad annitem'+(old?' annold':'')+'"><div class="btn-row" style="justify-content:space-between;align-items:flex-start"><h3 style="margin:0">'+esc(x.title)+'</h3><button class="btn ghost sm" type="button" data-anndel="'+esc(x.id)+'">'+tr("Usuń")+'</button></div>'+
        '<p class="annbody">'+esc(x.body)+'</p>'+
        '<div class="meta">'+new Date(x.created_at).toLocaleString(lc(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+' · <b>'+esc((x.salon_name||x.client_nick||(ann.areas||[]).length<2?"":(x.city_name||tr("Wszystkie obszary"))+" – ")+annTarget(x))+'</b></div>'+
        '<div class="meta">'+tr("Zamknęło (przeczytało): {0}",[x.reads||0])+' · '+(x.push_sent?tr("powiadomienia wysłane"):tr("powiadomienia czekają (wysyłka 8:00–21:00)"))+(exp?' · '+(old?tr("wygasł"):tr("ważny do {0}",[new Date(exp.getTime()-1).toLocaleDateString(lc())])):'')+'</div></div>';
    }).join("");
  }
  async function annSend(){
    var f=ann.f,t=f.title.trim(),b=f.body.trim();
    if(!t||!b){toast(tr("Wpisz tytuł i treść komunikatu."));return}
    if(f.to==="salon"&&!f.salon){toast(tr("Wybierz salon."));return}
    if(f.to==="client"&&!f.nick.trim()){toast(tr("Wpisz pseudonim klienta."));return}
    if(!window.confirm(tr("Wysłać komunikat „{0}”? Odbiorcy: {1}.",[t,annFormTarget()])))return;
    var cats=[];if(f.to==="salons")f.cats.forEach(function(g){cats=cats.concat(grpCats(g))});
    ann.sending=true;keepFocus(render);
    try{
      await window.FLM_BOOK.annCreate({city:annWide()?annArea():null,title:t,body:b,toSalons:f.to==="all"||f.to==="salons",toClients:f.to==="all"||f.to==="clients",cats:cats,salon:f.to==="salon"?f.salon:null,nick:f.to==="client"?f.nick.trim():null,expires:f.exp||null});
      toast(tr("Komunikat wysłany."));
      ann.f=Object.assign({},ann.f,{area:null,title:"",body:"",nick:"",exp:""});ann.list=null;annLoad(true);
    }catch(e){
      var c=e&&e.code;
      toast(c==="no_client"?tr("Nie ma klienta o takim pseudonimie."):c==="no_salon"?tr("Nie znaleziono tego salonu."):c==="bad_text"?tr("Tytuł do 80 znaków, treść do 600 znaków."):c==="no_target"?tr("Wybierz odbiorców."):errMsg(e));
    }
    ann.sending=false;keepFocus(render);
  }
  document.addEventListener("click",function(e){
    var t=e.target.closest?e.target:null;if(!t)return;
    var x=t.closest("[data-annx]");if(x){annDismiss(x.getAttribute("data-annx"));return}
    if(t.closest("#annSend")){annSend();return}
    var d=t.closest("[data-anndel]");if(d){if(!window.confirm(tr("Usunąć ten komunikat? Zniknie też u osób, które go jeszcze nie zamknęły.")))return;
      window.FLM_BOOK.annDelete(+d.getAttribute("data-anndel")).then(function(){ann.list=(ann.list||[]).filter(function(a){return String(a.id)!==d.getAttribute("data-anndel")});keepFocus(render);toast(tr("Komunikat usunięty."))}).catch(function(err){toast(errMsg(err))})}
  });
  document.addEventListener("input",function(e){
    var t=e.target,f=ann.f;if(!t||!t.id)return;
    if(t.id==="annT")f.title=t.value;else if(t.id==="annB"){f.body=t.value;var n=$("annBn");if(n)n.textContent=t.value.length+" / 600"}
    else if(t.id==="annN")f.nick=t.value;else if(t.id==="annE")f.exp=t.value;
  });
  document.addEventListener("change",function(e){
    var t=e.target,f=ann.f;if(!t)return;
    if(t.name==="annArea"){f.area=t.value;keepFocus(render)}
    else if(t.name==="annTo"){f.to=t.value;keepFocus(render)}
    else if(t.id==="annS")f.salon=t.value;
    else if(t.id==="annE")f.exp=t.value;
    else if(t.hasAttribute&&t.hasAttribute("data-anncat")){var k=t.getAttribute("data-anncat");f.cats=f.cats.filter(function(c){return c!==k});if(t.checked)f.cats.push(k)}
  });
  /* ===== szkice salonów (administrator): dane przygotowane przed wizytą, niewidoczne dla klientów ===== */
  var dr={list:null,busy:false,cur:null,prev:null,saving:false,photoBusy:false};
  function drEmpty(){return {name:"",address:"",phone:"",category:"fryzjer",desc:"",services:"",walkin:false,hours:[0,1,2,3,4,5,6].map(function(i){return {from:"09:00",to:i===5?"14:00":"17:00",closed:i===6}}),photos:[]}}
  async function drLoad(){
    if(!isAdmin||dr.busy||!window.FLM_DRAFTS)return;dr.busy=true;
    try{
      var l=await window.FLM_DRAFTS.list(),lim=Date.now()-60*864e5,keep=[];
      for(var i=0;i<l.length;i++){if(new Date(l[i].updated_at).getTime()<lim){try{await window.FLM_DRAFTS.remove(l[i].id,(l[i].data||{}).photos)}catch(e){}}else keep.push(l[i])}
      dr.list=keep;
    }catch(e){if(!dr.list)dr.list=[]}
    dr.busy=false;if(mode==="salon"&&(sview==="adm-draft"||sview==="adm-pend"))keepFocus(render);
  }
  function drSvc(txt){
    return String(txt||"").split(/\n/).map(function(l){return l.trim()}).filter(Boolean).slice(0,40).map(function(l,i){
      var m=/^(.*?)[\s–—:;-]+(\d+(?:[.,]\d+)?)\s*(zł|zl|pln)?\s*$/i.exec(l),nm=(m?m[1]:l).trim().slice(0,60),pr=m?Math.round(parseFloat(m[2].replace(",","."))):null;
      return {id:"d"+i+Date.now().toString(36),name:nm||l.slice(0,60),dur:30,price:pr,pm:pr!=null?"exact":"ask"};
    });
  }
  function drFake(d){
    return {id:"szkic",slug:"wzor-"+slug(d.name||"salon"),name:d.name||tr("Nazwa salonu"),address:d.address,phone:d.phone||"",category:d.category||"fryzjer",desc:d.desc,hours:d.hours,services:drSvc(d.services),photos:d.photos||[],walkin:!!d.walkin,closedDays:[],approved:true,booking:false,_wzor:true,_qr:"https://radomskolastminute.pl/#mine"};
  }
  function drListHtml(){
    if(dr.list===null){drLoad();return loadingHtml()}
    var h='<div class="btn-row" style="margin-bottom:12px"><button class="btn" type="button" id="drNew">+ '+tr("Nowy szkic salonu")+'</button></div>'+
      '<p class="hint" style="margin-top:0">'+tr("Szkic widzisz tylko Ty. Po rejestracji salonu przenosisz go w zakładce „Do zatwierdzenia” przyciskiem „Przenieś szkic”. Zdjęcia i opisy z cudzej strony lub Facebooka przenoś dopiero za zgodą właściciela. Nieużyte szkice znikają po 60 dniach.")+'</p>';
    if(!dr.list.length)return h+'<p class="empty">'+tr("Nie masz jeszcze szkiców.")+'</p>';
    return h+dr.list.map(function(x){var d=x.data||{};
      return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(d.name||tr("bez nazwy"))+'</h3><div class="meta">'+esc(d.address?withCity(d.address):tr("brak adresu"))+' · '+esc(String(d.category||"").split(",").map(catName).join(", "))+' · '+tr("zdjęć:")+' '+(d.photos||[]).length+' · '+tr("zmieniono")+' '+new Date(x.updated_at).toLocaleDateString(lc())+'</div>'+
        '<div class="btn-row" style="margin-top:8px"><button class="btn sm" type="button" data-drprev="'+esc(x.id)+'">'+tr("Podgląd")+'</button><button class="btn ghost sm" type="button" data-dredit="'+esc(x.id)+'">'+tr("Edytuj")+'</button><button class="btn ghost sm" type="button" data-drdel="'+esc(x.id)+'">'+tr("Usuń")+'</button></div>'+
        '<div class="btn-row admlbl"><span class="meta">'+tr("Etykieta WZÓR:")+'</span><button class="btn ghost sm" type="button" data-drlbl="'+esc(x.id)+'" data-sty="biale">'+tr("PDF biała")+'</button><button class="btn ghost sm" type="button" data-drlbl="'+esc(x.id)+'" data-sty="fiolet">'+tr("PDF fioletowa")+'</button></div></div>';
    }).join("");
  }
  function drEditHtml(){
    var c=dr.cur,d=c.data,cats=String(d.category||"").split(",");
    var hrs=d.hours.map(function(h,i){return '<div class="drh"><span>'+esc(WD[i])+'</span>'+timeSel('data-drh="'+i+'" data-k="from"'+(h.closed?' disabled':''),h.from)+''+timeSel('data-drh="'+i+'" data-k="to"'+(h.closed?' disabled':''),h.to)+'<label class="chk"><input type="checkbox" data-drh="'+i+'" data-k="closed"'+(h.closed?' checked':'')+'> '+tr("zamknięte")+'</label></div>'}).join("");
    var ph=(d.photos||[]).map(function(p,i){return '<div class="drph"><img src="'+esc(p.thumb||p.url)+'" alt=""><button type="button" class="drphx" data-drphdel="'+i+'" aria-label="'+tr("Usuń zdjęcie")+'">×</button></div>'}).join("");
    return '<div class="btn-row" style="margin-bottom:10px"><button class="btn ghost sm" type="button" id="drBack">← '+tr("Wróć do listy")+'</button></div><div class="card pad annform drform">'+
      '<h3 style="margin-top:0">'+(c.id?tr("Edycja szkicu"):tr("Nowy szkic salonu"))+'</h3>'+
      '<label class="f" for="drName">'+tr("Nazwa salonu")+'</label><input id="drName" type="text" maxlength="80" value="'+esc(d.name)+'">'+
      '<p class="meta" style="margin:0 0 6px">'+tr("Branża")+'</p><div class="anncats">'+CATS.map(function(x){return '<label class="chk"><input type="checkbox" data-drcat="'+x.k+'"'+(cats.indexOf(x.k)>=0?' checked':'')+'> '+esc(catName(x.k))+'</label>'}).join("")+'</div>'+
      '<label class="f" for="drAddr">'+tr("Adres")+'</label><input id="drAddr" type="text" maxlength="120" value="'+esc(d.address)+'">'+
      '<label class="f" for="drPhone">'+tr("Telefon")+'</label><input id="drPhone" type="text" inputmode="tel" maxlength="20" value="'+esc(d.phone)+'">'+
      '<label class="f" for="drDesc">'+tr("Opis salonu")+'</label><textarea id="drDesc" rows="4" maxlength="1000">'+esc(d.desc)+'</textarea><div class="hint"></div>'+
      '<label class="f" for="drSvc">'+tr("Cennik – każda usługa w osobnej linii, cena na końcu")+'</label><textarea id="drSvc" rows="4" placeholder="'+tr("np. Strzyżenie damskie 80")+'">'+esc(d.services)+'</textarea><div class="hint"></div>'+
      '<p class="meta" style="margin:0 0 6px">'+tr("Godziny otwarcia")+'</p><div class="drhours">'+hrs+'</div>'+
      '<label class="chk" style="margin:10px 0 12px"><input type="checkbox" id="drWalk"'+(d.walkin?' checked':'')+'> '+tr("Przyjmuje klientów od ręki")+'</label>'+
      '<p class="meta" style="margin:0 0 6px">'+tr("Zdjęcia salonu (do 6)")+'</p><div class="drphs">'+ph+((d.photos||[]).length<6?'<label class="drphadd"><input type="file" id="drPh" accept="image/*" multiple hidden>'+(dr.photoBusy?tr("Wgrywam…"):'+ '+tr("Dodaj zdjęcia"))+'</label>':'')+'</div>'+
      '<div class="btn-row" style="margin-top:14px"><button class="btn" type="button" id="drSave"'+(dr.saving?' disabled':'')+'>'+tr("Zapisz szkic")+'</button>'+(c.id?'<button class="btn ghost" type="button" data-drprev="'+esc(c.id)+'">'+tr("Podgląd")+'</button>':'')+'</div></div>';
  }
  function drPrevHtml(){
    if(dr.list===null){drLoad();return loadingHtml()}var x=dr.list.filter(function(a){return a.id===dr.prev})[0];if(!x){dr.prev=null;return drListHtml()}
    var s=drFake(x.data||{}),wk=null;for(var o=0;o<NDAYS&&!wk;o++)wk=walkHours(s,o);
    var sv=s.services[0],v=s.walkin?[]:[{id:"demo",salonId:s.id,date:dateOf(1),time:"10:00",dur:sv?sv.dur:60,service:sv?sv.name:tr("Strzyżenie"),price:sv?sv.price:null,priceMode:sv?sv.pm:"ask",taken:false}];
    var card="";try{card=cardHtml({s:s,v:v,wk:wk,d:null})}catch(e){card='<p class="empty">'+tr("Nie udało się pokazać podglądu.")+'</p>'}
    var ph=photosOf(s).map(function(p){return '<img src="'+esc(p.thumb||p.url)+'" alt="">'}).join("");
    return '<div class="btn-row" style="margin-bottom:10px"><button class="btn ghost sm" type="button" id="drBack">← '+tr("Wróć do listy")+'</button><button class="btn ghost sm" type="button" data-dredit="'+esc(x.id)+'">'+tr("Edytuj")+'</button></div>'+
      '<p class="hint" style="margin-top:0">'+tr("Tak klienci zobaczą ten salon na liście. Termin jest przykładowy.")+'</p><div class="list drprev">'+card+'</div>'+
      (s.desc?'<div class="card pad" style="margin-top:10px"><h3 style="margin-top:0">'+tr("Opis")+'</h3><p class="annbody">'+esc(s.desc)+'</p></div>':'')+
      (ph?'<div class="drgal">'+ph+'</div>':'')+
      (s.services.length?'<div class="card pad" style="margin-top:10px"><h3 style="margin-top:0">'+tr("Cennik")+'</h3>'+s.services.map(function(q){return '<div class="drsv"><span>'+esc(q.name)+'</span><b>'+(q.price!=null?q.price+' zł':tr("cena w salonie"))+'</b></div>'}).join("")+'</div>':'');
  }
  function drAdmHtml(){return dr.cur?drEditHtml():dr.prev?drPrevHtml():drListHtml()}
  async function drSave(silent){
    var c=dr.cur;if(!c||dr.saving)return null;
    if(!c.data.name.trim()){toast(tr("Wpisz nazwę salonu."));return null}
    dr.saving=true;
    try{c.id=await window.FLM_DRAFTS.save(c.id,c.data);if(!silent)toast(tr("Szkic zapisany."));var now=new Date().toISOString(),it={id:c.id,data:JSON.parse(JSON.stringify(c.data)),updated_at:now,created_at:now};dr.list=[it].concat((dr.list||[]).filter(function(a){return a.id!==c.id}))}
    catch(e){toast(errMsg(e));dr.saving=false;return null}
    dr.saving=false;keepFocus(render);return c.id;
  }
  async function drPhotos(files){
    var c=dr.cur;if(!c||dr.photoBusy)return;
    files=[].filter.call(files,function(f){return /^image\//.test(f.type||"")}).slice(0,6-(c.data.photos||[]).length);if(!files.length)return;
    var id=c.id||await drSave(true);if(!id)return;
    dr.photoBusy=true;keepFocus(render);
    for(var i=0;i<files.length;i++){
      try{toast(tr("Wgrywam zdjęcia {0}/{1}…",[i+1,files.length]));var img=await loadImg(files[i]);var full=await resizeImage(img,1400,"fit"),th=await resizeImage(img,360,"cover");try{URL.revokeObjectURL(img.src)}catch(e){}
        var up=await window.FLM_DRAFTS.uploadPhoto(id,full,th);c.data.photos=(c.data.photos||[]).concat([{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),kind:"salon",url:up.url,thumb:up.thumb}]);
      }catch(e){toast(tr("Nie udało się wgrać zdjęcia. Spróbuj ponownie albo wybierz inne."))}
    }
    dr.photoBusy=false;await drSave(true);
  }
  /* przeniesienie szkicu na konto zarejestrowanego salonu */
  async function drMove(salonId,draftId){
    var s=salons[salonId],x=(dr.list||[]).filter(function(a){return a.id===draftId})[0];if(!s||!x)return;
    var d=x.data||{};
    if(!window.confirm(tr("Przenieść szkic „{0}” do salonu „{1}”? Do profilu salonu trafią: opis, adres, telefon, branża, godziny, cennik i zdjęcia (nazwa salonu się nie zmieni).",[d.name,s.name])))return;
    toast(tr("Przenoszę szkic…"));
    try{
      var ph=[];for(var i=0;i<(d.photos||[]).length;i++){var p=d.photos[i],cp=await window.FLM_DRAFTS.copyPhoto(p,salonId);ph.push({id:p.id,kind:"salon",url:cp.url,thumb:cp.thumb})}
      var upd={photos:photosOf(s).concat(ph)};
      if(d.desc)upd.desc=d.desc;if(d.address)upd.address=d.address;if(d.phone)upd.phone=d.phone;if(d.category)upd.category=d.category;
      if(Array.isArray(d.hours)&&d.hours.length===7)upd.hours=d.hours;var sv=drSvc(d.services);if(sv.length)upd.services=sv;if(d.walkin)upd.walkin=true;
      await db.doc("salons/"+salonId).update(upd);
      salons[salonId]=Object.assign({},s,upd);
      try{await window.FLM_DRAFTS.remove(draftId,d.photos)}catch(e){}
      dr.list=(dr.list||[]).filter(function(a){return a.id!==draftId});
      toast(tr("Szkic przeniesiony. Sprawdź profil i zatwierdź salon."));keepFocus(render);
    }catch(e){toast(tr("Nie udało się przenieść szkicu.")+" "+errMsg(e))}
  }
  function drMoveHtml(x){
    if(!dr.list||!dr.list.length)return "";
    return '<div class="btn-row admlbl"><span class="meta">'+tr("Szkic:")+'</span><select data-drsel="'+esc(x.id)+'" style="max-width:220px">'+dr.list.map(function(a){var d=a.data||{};return '<option value="'+esc(a.id)+'"'+(slug(d.name||"")===slug(x.name||"")?' selected':'')+'>'+esc(d.name||"?")+'</option>'}).join("")+'</select><button class="btn ghost sm" type="button" data-drmove="'+esc(x.id)+'">'+tr("Przenieś szkic")+'</button></div>';
  }
  document.addEventListener("click",function(e){
    var t=e.target;if(!t||!t.closest||!isAdmin)return;var b;
    if(t.closest("#drNew")){dr.cur={id:null,data:drEmpty()};dr.prev=null;render();return}
    if(t.closest("#drBack")){dr.cur=null;dr.prev=null;render();return}
    if(t.closest("#drSave")){drSave(false);return}
    if((b=t.closest("[data-dredit]"))){var x=(dr.list||[]).filter(function(a){return a.id===b.getAttribute("data-dredit")})[0];if(x){var d=Object.assign(drEmpty(),JSON.parse(JSON.stringify(x.data||{})));dr.cur={id:x.id,data:d};dr.prev=null;render()}return}
    if((b=t.closest("[data-drprev]"))){if(dr.cur&&dr.cur.id){drSave(true)}dr.cur=null;dr.prev=b.getAttribute("data-drprev");render();window.scrollTo(0,0);return}
    if((b=t.closest("[data-drdel]"))){var id=b.getAttribute("data-drdel"),y=(dr.list||[]).filter(function(a){return a.id===id})[0];if(!y||!window.confirm(tr("Usunąć szkic „{0}” razem ze zdjęciami?",[(y.data||{}).name||""])))return;
      window.FLM_DRAFTS.remove(id,(y.data||{}).photos).then(function(){dr.list=dr.list.filter(function(a){return a.id!==id});keepFocus(render);toast(tr("Szkic usunięty."))}).catch(function(err){toast(errMsg(err))});return}
    if((b=t.closest("[data-drlbl]"))){var z=(dr.list||[]).filter(function(a){return a.id===b.getAttribute("data-drlbl")})[0];if(z)downloadLabel(drFake(z.data||{}),"pdf",b.getAttribute("data-sty"));return}
    if((b=t.closest("[data-drphdel]"))&&dr.cur){var i=+b.getAttribute("data-drphdel"),p=dr.cur.data.photos[i];if(!p)return;dr.cur.data.photos.splice(i,1);window.FLM_DRAFTS.removeFiles([p.url,p.thumb]);render();if(dr.cur.id)drSave(true);return}
    if((b=t.closest("[data-drmove]"))){var sid=b.getAttribute("data-drmove"),sel=document.querySelector('[data-drsel="'+sid+'"]');if(sel)drMove(sid,sel.value);return}
  });
  document.addEventListener("input",function(e){
    var t=e.target;if(!dr.cur||!t)return;var d=dr.cur.data;
    if(t.id==="drName")d.name=t.value;else if(t.id==="drAddr")d.address=t.value;else if(t.id==="drPhone")d.phone=t.value;else if(t.id==="drDesc")d.desc=t.value;else if(t.id==="drSvc")d.services=t.value;
    else if(t.hasAttribute&&t.hasAttribute("data-drh")&&t.tagName==="SELECT")d.hours[+t.getAttribute("data-drh")][t.getAttribute("data-k")]=t.value;
  });
  document.addEventListener("change",function(e){
    var t=e.target;if(!dr.cur||!t)return;var d=dr.cur.data;
    if(t.id==="drWalk")d.walkin=t.checked;
    else if(t.id==="drPh"){drPhotos(t.files);t.value=""}
    else if(t.hasAttribute&&t.hasAttribute("data-drcat")){var l=String(d.category||"").split(",").filter(function(c){return c&&c!==t.getAttribute("data-drcat")});if(t.checked)l.push(t.getAttribute("data-drcat"));d.category=CATS.map(function(c){return c.k}).filter(function(k){return l.indexOf(k)>=0}).join(",")}
    else if(t.hasAttribute&&t.hasAttribute("data-drh")&&t.type==="checkbox"){d.hours[+t.getAttribute("data-drh")].closed=t.checked;render()}
  });
  async function admLoadList(force){
    if(!isAdmin||adm.busy||!window.FLM_BOOK)return;if(!force&&adm.list&&Date.now()-adm.lT<15000)return;
    adm.busy=true;try{var r=await window.FLM_BOOK.adminList();var ch=JSON.stringify(r)!==JSON.stringify(adm.list);adm.list=r;if(ch&&mode==="salon")keepFocus(render)}catch(e){if(!adm.list)adm.list=[]}
    adm.lT=Date.now();adm.busy=false;
  }
  function admUnread(){return (adm.list||[]).reduce(function(a,x){return a+(+x.unread||0)},0)}
  function admPill(k){return '<span class="pill '+(k==="salon"?'free':'booked')+'">'+(k==="salon"?tr("Salon"):tr("Klient"))+'</span>'}
  function admMsgHtml(){
    if(adm.list===null){admLoadList(true);return loadingHtml()}
    if(adm.sel){
      var x=(adm.list||[]).filter(function(y){return y.user_id===adm.sel})[0]||{kind:"",who:"?",extra:""};
      if(adm.msgs===null)admLoadThread();
      return '<p style="margin:0 0 8px"><button class="link" type="button" data-admback="1">← '+tr("Wszystkie wiadomości")+'</button></p>'+
        '<div class="card pad"><div class="bkh"><b>'+esc(x.who)+'</b>'+admPill(x.kind)+'</div>'+(x.extra?'<div class="meta">'+tr("Telefon:")+' <a class="phone" href="'+esc(telHref(x.extra))+'">'+esc(x.extra)+'</a></div>':'')+
        '<div id="admList" class="chatlist" aria-live="polite">'+ctMsgsHtml(adm.msgs,true,tr("Brak wiadomości."))+'</div>'+
        '<form id="admForm" class="chatform" novalidate><label class="f sr" for="admTxt">'+tr("Odpowiedź")+'</label><textarea id="admTxt" rows="3" maxlength="1000" placeholder="'+tr("Napisz odpowiedź…")+'">'+esc(adm.draft)+'</textarea>'+micHtml("admTxt")+'</form>'+
        '<p class="err" id="admErr"'+(adm.err?'':' hidden')+'>'+esc(adm.err)+'</p><div class="btn-row" style="margin-top:8px"><button class="btn" type="submit" form="admForm" id="admSend"'+(adm.sending?' disabled':'')+'>'+ic(IC_SEND)+tr("Wyślij odpowiedź")+'</button></div></div>';
    }
    if(!adm.list.length)return '<p class="empty">'+tr("Brak wiadomości od salonów i klientów.")+'</p>';
    return '<div class="list">'+adm.list.map(function(x){
      return '<button type="button" class="card pad admthr'+(x.unread?' unread':'')+'" data-admopen="'+esc(x.user_id)+'"><div class="bkh"><b>'+esc(x.who)+'</b>'+admPill(x.kind)+(x.unread?'<span class="badge">'+x.unread+'</span>':'')+'</div>'+
        '<div class="meta">'+(x.last_from_admin?tr("Ty:")+' ':'')+esc(String(x.last_body||"").slice(0,140))+'</div><div class="meta">'+dtShort(x.last_at)+'</div></button>'}).join("")+'</div>';
  }
  async function admLoadThread(){
    var uid=adm.sel;if(!uid||!window.FLM_BOOK)return;
    try{var r=await window.FLM_BOOK.adminGet(uid);if(adm.sel!==uid)return;var ch=JSON.stringify(r)!==JSON.stringify(adm.msgs);adm.msgs=r;
      (adm.list||[]).forEach(function(y){if(y.user_id===uid)y.unread=0});
      var L=$("admList");if(L&&ch){L.innerHTML=ctMsgsHtml(adm.msgs,true,tr("Brak wiadomości."));L.scrollTop=L.scrollHeight}}
    catch(e){if(adm.msgs===null){adm.msgs=[];var L2=$("admList");if(L2)L2.innerHTML=ctMsgsHtml([],true,tr("Brak wiadomości."))}}
  }
  async function admSend(){
    var t=$("admTxt"),v=(t&&t.value||"").trim();if(!v||adm.sending||!adm.sel)return;
    micStop();adm.sending=true;adm.err="";var b=$("admSend");if(b)b.disabled=true;var er=$("admErr");if(er)er.hidden=true;
    try{await window.FLM_BOOK.adminReply(adm.sel,v);adm.draft="";var t2=$("admTxt");if(t2)t2.value="";adm.sending=false;await admLoadThread();admLoadList(true);toast(tr("Odpowiedź wysłana."))}
    catch(e){adm.err=ctErrMsg(e);var er2=$("admErr");if(er2){er2.textContent=adm.err;er2.hidden=false}}
    adm.sending=false;var b2=$("admSend");if(b2)b2.disabled=false;
  }

  function renderClient(){
    var app=$("app");
    if(pendingCt)setTimeout(ctPendingGo,0);
    if(locState==="idle")locAuto();
    if(!(ready.s&&ready.t)||uCzeka()){app.innerHTML=loadingHtml();return}
    if(mySlug){
      var ms=mySalon();paintHero();
      if(!ms){app.innerHTML='<div class="emptycard"><p>'+tr("Nie znaleziono salonu z tego linku. Mógł zmienić adres albo jeszcze nie został zatwierdzony.")+'</p><div class="btn-row" style="justify-content:center"><button class="btn" type="button" id="mySalonClear">'+tr("Pokaż wszystkie salony")+'</button></div></div>';return}
      if(cview==="help"){app.innerHTML='<p style="margin:4px 2px 10px"><button class="link" type="button" data-cview="'+(pr()?"wiecej":"find")+'">← '+(pr()?tr("Więcej"):tr("Wróć do terminów"))+'</button></p>'+helpHtml(HELP_C,tr("Jak korzystać z aplikacji"),ctCardHtml());return}
      if(cview==="moje"){app.innerHTML='<p style="margin:4px 2px 10px"><button class="link" type="button" data-cview="find">← '+tr("Wróć do terminów")+'</button></p>'+mojeHtml();return}
      if(pr()&&cview==="wiecej"){app.innerHTML=cWiecej();return}
      cview="find";app.innerHTML=(pr()?"":topRow(true))+findHtml();weekScroll();return;
    }
    paintHero();
    if(pr()){
      app.innerHTML=cview==="wiecej"?cWiecej():cview==="help"?'<p style="margin:4px 2px 10px"><button class="link" type="button" data-cview="wiecej">← '+tr("Więcej")+'</button></p>'+helpHtml(HELP_C,tr("Jak korzystać z aplikacji"),ctCardHtml()):cview==="moje"?mojeHtml():'<h2 class="uh">'+(cview==="all"?tr("Salony"):tr("Jakiej usługi szukasz?"))+'</h2>'+uKat()+(cview==="all"?catalogHtml():findHtml()+(branch==="uroda"||branch==="fryzjer"?tryonHtml(branch):''));
      weekScroll();return;
    }
    if(cview==="wiecej")cview="find";
    app.innerHTML=topRow(cview==="find"||cview==="all")+(branch?'<p class="bback"><a class="link" href="#wszystkie">← '+tr("Wszystkie usługi")+'</a></p>':(cview!=="help"?(cview==="moje"?"":branchTilesHtml())+(mySlug?"":minutekHtml()):''))+clientTabs()+(cview==="all"?catalogHtml():cview==="help"?helpHtml(HELP_C,tr("Jak korzystać z aplikacji"),ctCardHtml()):cview==="moje"?mojeHtml():findHtml())+((branch==="uroda"||branch==="fryzjer")&&(cview==="find"||cview==="all")?tryonHtml(branch):'');
    weekScroll();
  }
  /* góra strony klienta: „Dodaj do ekranu” i logowanie w jednym rzędzie */
  function topRow(inst){var a=inst?topInstallHtml():"",b=whoBarHtml();return a||b?'<div class="toprow">'+a+b+'</div>':""}
  /* pasek dni na telefonie przewija się w bok: po odświeżeniu widoku wybrany dzień zostaje na ekranie */
  function weekScroll(){var g=document.querySelector(".weekgrid"),d=g&&g.querySelector('.wday[aria-pressed="true"]');if(d&&g.scrollWidth>g.clientWidth)g.scrollLeft=Math.max(0,d.offsetLeft-g.offsetLeft-(g.clientWidth-d.offsetWidth)/2)}
  /* przycisk „Dodaj do ekranu głównego” na górze strony klienta (telefon, aplikacja jeszcze nie dodana); po kliknięciu:
   * Android z gotowym oknem systemowym – od razu okno instalacji, w innym przypadku instrukcja tuż pod przyciskiem */
  var topInst=false,appInstalled=false;
  function topInstallHtml(){
    if(isStandalone()||!isMobile()||appInstalled)return "";
    return '<div class="topinst" style="margin:0 0 12px"><button class="btn ghost sm" type="button" id="addHomeTop">'+ic('<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>')+tr("Dodaj do ekranu głównego")+'</button>'+(topInst?installCardHtml():'')+'</div>';
  }
  function salonLogout(){wzClose();slOpen=false;actFor=null;ql={id:null,info:undefined,tok:"",busy:false,err:false};admQl={id:null,tok:""};me={st:"none",nick:""};salBk=null;salVis=[];salBkT=0;rcal={d:"",m:0};psOpen={};micStop();ct.msgs=null;ct.unread=0;ct.draft="";ct.err="";adm={list:null,lT:0,busy:false,sel:null,msgs:null,draft:"",err:"",sending:false};var oldId=isAdmin?null:curId;remState="unknown";remFor=null;remSynced="";curId=null;editState=null;geoTried=false;isAdmin=false;adminChecked=null;adminReports={};adminReq=[];adminRepT=0;restoreId=null;loginMode="login";loginInfo="";return window.FLM_AUTH?remUnlink(oldId).then(function(){return window.FLM_AUTH.signOut()}):Promise.resolve()}
  /* w jednej przeglądarce działa jedno konto: salon wylogowujemy dopiero po dotknięciu przycisku */
  async function salonOutThenClient(b){
    if(b)b.disabled=true;var sl=bk.slot;try{await salonLogout()}catch(e){}
    me={st:"none",nick:""};mode="client";bk={open:true,slot:sl||null,svc:"",time:"",step:"auth",mode:"login",err:"",busy:false};render();paintBk();
  }
  /* logo w nagłówku: ekran główny; kto wszedł z linku salonu, zostaje przy swoim salonie */
  function goHome(){
    guardLeave(function(){
      if(mode==="salon"&&(curId||isAdmin)){micStop();sview=isAdmin?"adm-pend":sHome();rcal={d:"",m:0};editState=null;render()}
      else{mode="client";cview="find";dayF="all";catF="all";q="";if(!mySlug){branch="";try{history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}}render()}
      try{window.scrollTo({top:0,behavior:"smooth"})}catch(e){}
    });
  }
  /* pasek konta klienta nad zakładkami: zalogowany (pseudonim) albo niezalogowany (przycisk logowania) */
  function whoBarHtml(){
    if(cview==="moje")return "";
    if(me.st==="client")return '<div class="who whobar"><span><span class="zjako">'+tr("Zalogowano jako")+' </span><b>'+esc(me.nick)+'</b></span><span class="whob"><button class="btn ghost sm" type="button" id="cLogout">'+tr("Wyloguj")+'</button></span></div>';
    if(me.st==="none")return '<div class="who whobar"><span>'+tr("Nie jesteś zalogowany.")+'</span><span class="whob"><button class="btn ghost sm" type="button" id="bkLoginOpen">'+tr("Zaloguj się")+'</button></span></div>';
    if(me.st==="salon"||me.st==="other"||curId){var ws=curId&&salons[curId];return '<div class="who whobar"><span>'+(me.st==="other"&&!ws?tr("To konto nie jest kontem klienta."):tr("Zalogowany jest salon")+(ws?' <b>'+esc(ws.name)+'</b>':''))+'</span><span class="whob"><button class="btn ghost sm" type="button" id="bkLoginOpen">'+tr("Zaloguj się jako klient")+'</button></span></div>'}
    return "";
  }
  function clientTabs(){
    return '<nav class="tabs ctabs '+(me.st==="client"?"c4":"c3")+'" role="tablist" aria-label="'+tr("Widok klienta")+'">'+
      [["find",tr("Wolne terminy")],["all",tr("Wszystkie salony")]].concat(me.st==="client"?[["moje",tr("Moje rezerwacje")+(unreadSum(myBk)?'<span class="badge">'+unreadSum(myBk)+'</span>':myActive().length?'<span class="badge">'+myActive().length+'</span>':'')]]:[]).concat([["help",tr("Pomoc")+(ct.unread?'<span class="badge">'+ct.unread+'</span>':'')]]).map(function(x){return '<button role="tab" type="button" data-cview="'+x[0]+'" aria-selected="'+(cview===x[0])+'">'+x[1]+'</button>'}).join("")+'</nav>';
  }
  function visibleSlots(s){
    return allSlots().filter(function(x){
      if(x.salonId!==s.id||isTaken(x)||closedOn(s,x.date))return false;
      var o=slotOff(x); if(o<0||o>=NDAYS||isPast(x))return false;
      if(dayF!=="all"&&o!==parseInt(dayF,10))return false;
      if(q&&(x.service+" "+s.name).toLowerCase().indexOf(q)<0)return false;
      if(!qfSlot(x))return false;
      return true;
    }).sort(sortSlots);
  }
  /* --- "Brakuje Twojego salonu?" + kontakt ukryty do kliknięcia (bez Google reCAPTCHA, żeby nie wysyłać danych do Google) --- */
  var pitchOpen=false,contactOpen=false,reqCount=0,reqState={name:"",addr:"",phone:"",note:"",hp:"",sent:false,err:"",busy:false};
  function ic(p){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
  /* v154: mniej opisów – dymek ⓘ (tipB) i plakietka z ikoną (ich). Treść dymka: tekst już przetłumaczony. */
  var IC2_EYE='<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
  var IC2_EYEOFF='<path d="M10.7 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';
  var IC2_CLK='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  var IC2_LOCK='<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
  var IC2_PRINT='<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>';
  var IC2_SRCH='<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>';
  var IC2_GLOBE='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>';
  var IC2_CAL='<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>';
  var IC2_CHAT='<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>';
  var IC2_OK='<path d="M20 6 9 17l-5-5"/>';
  var IC2_BELL='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>';
  var IC2_SEND='<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>';
  var IC2_STORE2='<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M10 20v-5h4v5"/>';
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-actfor],[data-actprof],[data-actgo],[data-actexit],[data-actv]");if(!t)return;
    if(t.dataset.actv&&qmode()){actView=t.dataset.actv;render();return}
    if(!isAdmin)return;
    if(t.dataset.actexit){guardLeave(function(){actFor=null;editState=null;sview="adm-ok";render();try{window.scrollTo(0,0)}catch(x){}});return}
    if(t.dataset.actv){var av=t.dataset.actv;if(av!==actView)guardLeave(function(){actView=av;editState=null;svEdit=null;render()});return}
    var id=t.dataset.actfor||t.dataset.actprof||($("actSel")&&$("actSel").value);if(!id||!salons[id])return;
    actFor=id;actView=t.dataset.actprof?"prof":"add";psOpen={};svEdit=null;editState=null;addState.day=0;addState.picked=false;addState.touched=false;addState.time="";addState.to="";addState.promo="";addState.svc="";addState.last=null;
    render();try{window.scrollTo(0,0)}catch(x){}
  });
  var IC2_BOLT='<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>';
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest('[data-snav="mine"],[data-snav="add"],[data-snav="profil"]');
    if(t&&t.dataset.snav==="profil"&&!acting())return;
    if(t&&(acting()||qmode())){e.stopPropagation();e.preventDefault();actView=t.dataset.snav==="profil"?"prof":t.dataset.snav;render();try{window.scrollTo(0,0)}catch(x){}}
  },true);
  document.addEventListener("click",async function(e){
    var t=e.target.closest&&e.target.closest("[data-qexit],[data-qretry],[data-qlnew],[data-qloff],[data-qlcopy],[data-qlshare],[data-qladm],[data-qlacopy]");if(!t)return;
    if(t.dataset.qexit){qClear();actView="add";try{if(/^#t\//.test(location.hash))history.replaceState(history.state,"",location.pathname+location.search)}catch(x){}toast(tr("Szybki link zamknięty na tym telefonie."));render();return}
    if(t.dataset.qretry){if(qt)qt.err=false;render();return}
    if(t.dataset.qlcopy||t.dataset.qlacopy){var u=t.dataset.qlacopy||qlUrl(ql.tok);try{await navigator.clipboard.writeText(u);toast(tr("Link skopiowany."))}catch(x){toast(u)}return}
    if(t.dataset.qlshare){try{await navigator.share({title:"Last Minute Radomsko",url:qlUrl(ql.tok)})}catch(x){}return}
    if(t.dataset.qladm){
      var id=t.dataset.qladm;t.disabled=true;
      try{admQl={id:id,tok:await window.FLM_QUICK.create(id)};render()}catch(x){toast(/function|42883|PGRST202/.test(String(x&&(x.message||x.code)))?tr("Funkcja niedostępna – uruchom w Supabase plik supabase-szybki-link.sql."):errMsg(x));t.disabled=false}
      return;
    }
    if(t.dataset.qlnew||t.dataset.qloff){
      if(!curId||ql.busy)return;ql.busy=true;qlPaint();
      try{
        if(t.dataset.qlnew){ql.tok=await window.FLM_QUICK.create(null);ql.info={created_at:new Date().toISOString(),used_at:null}}
        else{await window.FLM_QUICK.revoke(null);ql.tok="";ql.info=null;toast(tr("Szybki link wyłączony."))}
      }catch(x){toast(errMsg(x))}
      ql.busy=false;qlPaint();
    }
  });
  function tipB(t){return '<button type="button" class="tipb" aria-label="'+esc(tr("Więcej informacji"))+'" aria-expanded="false" data-tip="'+esc(t)+'">i</button>'}
  function ich(p,t){return '<span class="ich">'+ic(p)+'<span>'+esc(t)+'</span></span>'}
  function ichs(a){return '<span class="ichs">'+a.join("")+'</span>'}
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest(".tipb");
    document.querySelectorAll(".tipbox").forEach(function(x){if(x.__b!==b){if(x.__b)x.__b.setAttribute("aria-expanded","false");x.remove()}});
    if(!b)return;
    e.preventDefault();e.stopPropagation();
    if(b.getAttribute("aria-expanded")==="true"){b.setAttribute("aria-expanded","false");document.querySelectorAll(".tipbox").forEach(function(x){x.remove()});return}
    var box=document.createElement("p");box.className="tipbox";box.setAttribute("role","note");box.textContent=b.dataset.tip;box.__b=b;
    var host=b.closest("[data-tiphost],h1,h2,h3,h4,p,label,li")||b.parentNode;
    host.insertAdjacentElement("afterend",box);b.setAttribute("aria-expanded","true");
  },true);
  var IC_STORE='<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>';
  var IC_PIN='<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>';
  var IC_CUT='<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>';
  var IC_PHONE='<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>';
  var IC_MSG='<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>';
  /* okładka karty salonu: zdjęcie wnętrza (albo realizacji); bez zdjęć duże logo / inicjały */
  function coverHtml(s){
    var g=galleryOf(s),sal=photosOf(s,"salon"),p=sal.length?sal[0]:g[0];
    if(!p)return '<div class="cimg nophoto" aria-hidden="true">'+logoHtml(s,"big")+'</div>';
    var i=g.indexOf(p);
    return '<button type="button" class="cimg" data-ph="'+esc(s.id)+'" data-phi="'+(i<0?0:i)+'" aria-label="'+tr("Pokaż zdjęcie {0} z {1}",[(i<0?0:i)+1,g.length])+'"><img src="'+esc(p.url||p.thumb)+'" alt="" loading="lazy" decoding="async"></button>';
  }
  function hasCover(s){return galleryOf(s).length>0}
  var IC_SEND='<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>';
  var IC_BELL='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>';
  var IC_OK='<path d="M20 6 9 17l-5-5"/>';
  var IC_HEAD='<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>';
  var IC_UNLOCK='<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>';
  function reqBoxHtml(){
    var r=reqState,h='<div class="contactbox" id="contactbox"><span class="ico big" aria-hidden="true">'+ic(IC_HEAD)+'</span><h3>'+tr("Zgłoś salon")+'</h3>';
    if(r.sent)return h+'<p class="sub">'+tr("Dziękujemy! Zgłoszenie trafiło do administratora.")+'</p><div class="btn-row" style="justify-content:center"><button class="btn ghost sm" type="button" id="reqAgain">'+tr("Zgłoś kolejny salon")+'</button></div></div>';
    return h+'<p class="sub">'+tr("Napisz, jakiego salonu brakuje. Nie podajesz swoich danych.")+'</p>'+
      '<form id="reqForm" novalidate style="text-align:left">'+
      '<div class="field"><label class="f" for="rn">'+tr("Nazwa salonu")+'</label><input id="rn" maxlength="80" value="'+esc(r.name)+'"></div>'+
      '<div class="field"><label class="f" for="ra">'+tr("Adres lub miejscowość")+'</label><input id="ra" maxlength="200" placeholder="'+tr("np. Główna 5, Gidle")+'" value="'+esc(r.addr)+'"></div>'+
      '<div class="field"><label class="f" for="rp">'+tr("Telefon salonu (jeśli znasz)")+'</label><input id="rp" type="tel" inputmode="tel" maxlength="40" value="'+esc(r.phone)+'"></div>'+
      '<div class="field"><label class="f" for="rt">'+tr("Uwagi (opcjonalnie)")+'</label><textarea id="rt" rows="2" maxlength="500">'+esc(r.note)+'</textarea></div>'+
      '<input id="rw" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" value="'+esc(r.hp)+'">'+
      '<p class="err" id="rerr"'+(r.err?'':' hidden')+'>'+esc(r.err)+'</p>'+
      '<div class="btn-row" style="justify-content:center"><button class="btn" type="submit"'+(r.busy?' disabled':'')+'>'+ic(IC_SEND)+tr("Wyślij zgłoszenie")+'</button></div></form></div>';
  }
  async function submitRequest(){
    var r=reqState;
    if(r.hp||r.busy)return;
    var name=r.name.trim();
    if(name.length<2){r.err=tr("Wpisz nazwę salonu.");render();return}
    if(!r.addr.trim()&&!r.phone.trim()){r.err=tr("Podaj adres (miejscowość) albo telefon salonu, żebyśmy mogli go znaleźć.");render();return}
    if(reqCount>=3){r.err=tr("Wysłano już kilka zgłoszeń. Spróbuj później.");render();return}
    if(!window.FLM_STATS){r.err=tr("Baza danych jest niedostępna.");render();return}
    r.busy=true;r.err="";render();
    try{
      await window.FLM_STATS.submitRequest({name:name,address:r.addr.trim(),phone:r.phone.trim(),note:r.note.trim()});
      reqCount++;r.sent=true;r.name="";r.addr="";r.phone="";r.note="";
    }catch(e){
      r.err=/too_many/.test((e&&e.message)||"")?tr("Teraz jest za dużo zgłoszeń. Spróbuj za godzinę."):tr("Nie udało się wysłać zgłoszenia. Spróbuj później.");
    }
    r.busy=false;render();
  }
  function pitchHtml(){
    return '<div class="contactbox" id="pitchbox"><span class="ico big" aria-hidden="true">'+ic(IC_STORE)+'</span><h3>'+tr("Dla właściciela salonu")+'</h3>'+
      '<p class="sub">'+tr("Salon dodaje wolny termin, a klient dzwoni i rezerwuje. Aplikacja jest bezpłatna.")+'</p>'+
      '<ol class="steps"><li>'+tr("Zeskanuj kod lub otwórz link.")+'</li><li>'+tr("Wybierz „Dla salonów” → „Załóż konto”.")+'</li><li>'+tr("Aplikacja poprowadzi Cię krok po kroku: telefon, adres, branża.")+'</li><li>'+tr("Zadzwonimy, żeby potwierdzić salon.")+'</li></ol>'+
      '<img class="qr" src="kod-qr.svg" width="180" height="180" alt="'+tr("Kod QR do aplikacji")+'">'+
      '<div class="btn-row" style="justify-content:center"><button class="btn ghost" type="button" id="closePitch">'+tr("Zamknij")+'</button></div></div>';
  }
  function inviteHtml(){
    /* bez kafelka (wyglądał jak kolejny salon na liście) – zostaje tylko link do zgłoszenia salonu */
    var h='<p class="hint" style="text-align:center;margin-top:22px">'+tr("Nie ma Twojego salonu na liście?")+' <button class="link" type="button" id="reportBtn">'+tr("Zgłoś nam salon")+'</button></p>';
    if(pitchOpen)return h+pitchHtml();
    if(!contactOpen)return h;
    return h+reqBoxHtml();
  }
  /* kafelki z filmami „Twój salon też musi tu być” i „Pokaż to swojej fryzjerce!” na stronie „Dla salonów”: film odtwarza się dopiero po dotknięciu (jak reklama Kasi) */
  var ZG_FILMS={
    "1":{f:"film-zglos-salon",t:"Twój salon też musi tu być",d:"Zobacz film i pokaż go w swoim salonie",s:"30 s",a:"Film: dlaczego warto dodać salon"},
    "2":{f:"film-pokaz-fryzjerce",t:"Pokaż to swojej fryzjerce!",d:"Jedna rozmowa w fotelu i salon już wie",s:"25 s",a:"Film: klientka pokazuje aplikację fryzjerce"}
  };
  function zgTile(k){
    var z=ZG_FILMS[k];
    return '<div class="adtile zgtile"><button type="button" class="adbtn" data-zgfilm="'+k+'"><img src="'+z.f+'.jpg" alt="" width="72" height="128" loading="lazy"><span class="adt"><b>'+esc(tr(z.t))+'</b><small>'+esc(tr(z.d))+' · '+z.s+'</small></span><span class="adplay" aria-hidden="true">▶</span></button></div>';
  }
  function zgTileHtml(){if(!FILMS)return "";return zgTile("1")+zgTile("2")}
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("[data-zgfilm]");if(!b)return;
    var z=ZG_FILMS[b.getAttribute("data-zgfilm")];if(!z)return;
    document.querySelectorAll(".zgtile video").forEach(function(o){o.pause()});
    var v=document.createElement("video");v.src=z.f+".mp4";v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.poster=z.f+".jpg";v.className="promovid";v.setAttribute("aria-label",tr(z.a));
    b.replaceWith(v);v.addEventListener("ended",function(){if(v.isConnected)v.replaceWith(b)});var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
  });
  async function shareApp(){
    var url=location.origin+location.pathname,data={title:tr("Last Minute Radomsko"),text:tr("Zobacz aplikację z wolnymi terminami: fryzjer, uroda i zdrowie w Radomsku i okolicach. Może dodasz w niej swój salon?"),url:url};
    try{
      if(navigator.share){await navigator.share(data);return}
      if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);toast(tr("Link skopiowany. Wklej go w wiadomości do salonu."));return}
    }catch(e){if(e&&e.name==="AbortError")return}
    toast(tr("Link do aplikacji: ")+url);
  }
  /* gdy nie ma wolnych terminów: salony otwarte teraz (albo najbliższe otwarcie) z przyciskiem „Zadzwoń” */
  function openState(s){
    if(!s||!Array.isArray(s.hours)||s.hours.length!==7)return null;
    for(var o=0;o<7;o++){
      var ds=dateOf(o);if(closedOn(s,ds))continue;
      var p=ds.split("-"),h=s.hours[(new Date(+p[0],+p[1]-1,+p[2]).getDay()+6)%7];
      if(!h||h.closed||!h.from||!h.to)continue;
      if(o===0){var n=nowMin();if(n>=toMin(h.to)-15)continue;if(n>=toMin(h.from))return {now:true,o:0,h:h,k:0}}
      return {now:false,o:o,h:h,k:o*1440+toMin(h.from)};
    }
    return null;
  }
  function openNowHtml(){
    if(mySlug)return "";
    var list=catSalons().filter(function(s){return (s.phone||"").trim()}).map(function(s){
      return {s:s,st:openState(s),d:(user&&s.lat!=null&&s.lng!=null)?dist(s.lat,s.lng):null};
    }).filter(function(r){return r.st});
    if(!list.length)return "";
    list.sort(function(a,b){return (a.st.k-b.st.k)||(a.d!=null&&b.d!=null?a.d-b.d:0)||String(a.s.name).localeCompare(String(b.s.name))});
    var anyNow=list[0].st.now,more=list.length>8;list=list.slice(0,8);
    return '<section class="opennow" aria-labelledby="onh"><h3 id="onh">'+(anyNow?tr("Otwarte teraz – zadzwoń i zapytaj o wizytę"):tr("Zadzwoń i zapytaj o wizytę"))+'</h3>'+
      '<p class="hint">'+tr("Salon może mieć wolne miejsce, nawet jeśli go tu nie wpisał.")+'</p>'+
      list.map(function(r){var s=r.s,st=r.st,
        when=st.now?'<span class="ondot" aria-hidden="true"></span>'+tr("otwarte do {0}",[st.h.to]):tr("otwiera: {0} {1}",[DAYS[st.o].toLowerCase(),st.h.from]);
        return '<div class="onrow">'+logoHtml(s)+'<div class="ont"><b>'+esc(s.name)+'</b><small>'+when+(r.d!=null?' · '+km(r.d):'')+'</small></div>'+
          '<a class="btn sm" data-call="'+esc(s.id)+'" href="'+esc(telHref(s.phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń")+'</a></div>'}).join("")+
      (more?'<p class="hint" style="text-align:center"><button class="link" type="button" data-cview="all">'+tr("Zobacz wszystkie salony")+'</button></p>':'')+
      '</section>';
  }
  function emptyHtml(){
    if(dayF!=="all")return '<p class="empty">'+tr("Brak terminów na {0}. Wybierz „Wszystkie”.",[DAYS[parseInt(dayF,10)].toLowerCase()])+'</p>';
    return openNowHtml()+reqCtaHtml(false)+'<div class="emptycard"><span class="ico big" aria-hidden="true">'+ic(IC_STORE)+'</span><h3>'+tr("Aplikacja dopiero się rozwija")+'</h3>'+
      '<p>'+tr("Salony dopiero do nas dołączają, więc nie ma jeszcze wolnych terminów. Gdy salon zwolni miejsce, pojawi się tutaj.")+'</p>'+
      '<p><b>'+tr("Masz ulubiony salon?")+'</b> '+tr("Zgłoś go albo pokaż mu aplikację.")+'</p>'+
      '<div class="btn-row" style="justify-content:center"><button class="btn" type="button" id="emptyReport">'+tr("Zgłoś salon")+'</button><button class="btn ghost" type="button" id="emptyPitch">'+tr("Pokaż salonowi")+'</button></div>'+
      '</div>';
  }
  function findHtml(){
    var res=[];
    Object.keys(salons).forEach(function(k){
      var s=salons[k];if(!pubOk(s))return;var v=visibleSlots(s),wk=qfWalk(walkFor(s)); if(!v.length&&!wk&&!mySlug)return;if(pr()&&qf.reka&&!wk)return;
      var d=(user&&s.lat!=null&&s.lng!=null)?dist(s.lat,s.lng):null;
      var f1=v.length?slotOff(v[0])*1440+toMin(v[0].time):1e9,f2=wk?wk.o*1440+Math.max(toMin(wk.h.from),wk.o===0?nowMin():0):1e9;
      res.push({s:s,v:v,wk:wk,d:d,first:Math.min(f1,f2)});
    });
    /* zawsze od najbliższych terminów; przy tym samym czasie bliżej wygrywa salon położony bliżej */
    res.sort(function(a,b){if(pr()&&qf.blisko&&(a.d!=null||b.d!=null))return (a.d==null?1e9:a.d)-(b.d==null?1e9:b.d);return (a.first-b.first)||(a.d!=null&&b.d!=null?a.d-b.d:0)});
    var noSalons=!Object.keys(salons).length,loc;
    var pin=ic('<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>');
    if(locState==="ok")loc='<p class="locline">'+pin+'<span>'+tr("Odległość od Twojej lokalizacji.")+' <button class="link" id="gps" type="button">'+tr("Odśwież")+'</button></span></p>';
    else if(locState==="loading")loc='<p class="locline">'+pin+'<span>'+tr("Ustalam Twoją lokalizację…")+'</span></p>';
    else loc='<p class="locline">'+pin+'<span><button class="link" id="gps" type="button">'+tr("Pokaż odległość do salonów")+'</button></span></p>';
    function salonsWord(n){if(LANG==="en")return n===1?"salon":"salons";var t=n%10,h=n%100;return n===1?"salon":(t>=2&&t<=4&&(h<12||h>14))?"salony":"salonów"}
    var db_=dayBar(),ph=mySlug&&res.length&&res[0].s.phone?res[0].s:null;
    return (ph?'<div class="topcall"><a class="btn" data-call="'+esc(ph.id)+'" href="'+esc(telHref(ph.phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń")+'</a>'+(smsOk(ph)?'<a class="btn ghost" data-sms="'+esc(ph.id)+'" href="'+esc(smsHref(ph.phone,smsBodyGeneral()))+'">'+ic(IC_MSG)+'SMS</a>':'')+'</div>':'')+
      (pr()?uKiedy(db_):db_?'<div class="panel weekp"><div class="filters">'+db_+'</div></div>':'')+
      '<div class="sortrow" style="display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between"><p class="count" style="margin:0">'+(mySlug?(res.length&&!res[0].v.length&&!res[0].wk?tr("Brak wolnych terminów w najbliższych dniach. Zadzwoń do salonu, żeby zapytać o wizytę."):""):(res.length?res.length+" "+salonsWord(res.length)+'<span class="oc"> · '+tr("od najbliższych")+"</span>":""))+'</p>'+loc+(pr()&&!noSalons?uFilBtn():'')+'</div>'+(pr()&&!noSalons&&(uFil||qfOn()||qf.blisko)?uFiltry():'')+
      '<div class="list">'+(res.length?res.map(cardHtml).join(""):pr()&&qfOn()?'<div class="emptycard"><p>'+tr("Nic nie pasuje do wybranych filtrów.")+'</p><div class="btn-row" style="justify-content:center"><button class="btn ghost sm" type="button" data-qfclr="1">'+tr("Wyczyść filtry")+'</button></div></div>'+reqCtaHtml(false):emptyHtml())+'</div>'+(res.length?reqCtaHtml(true):'')+(mySlug&&me.st==="client"?'<p class="hint" style="text-align:center;margin-top:20px"><button class="link" type="button" data-cview="moje">'+tr("Moje rezerwacje")+'</button></p>':'')+(mySlug?'<p class="hint" style="text-align:center;margin-top:20px"><button class="link" type="button" data-cview="help">'+tr("Pomoc – jak to działa")+'</button></p>'+((function(){var ms=mySalon();return ms&&!ms.hidden})()?'<p style="text-align:center;margin:26px 0 0;font-size:12px;opacity:.7"><button class="link" type="button" id="mySalonClear" style="font-size:12px;color:var(--muted)">'+tr("Zobacz też inne salony")+'</button></p>':''):(pr()?'':(branch?'':adTileHtml())+inviteHtml()))+(pr()?'':addHomeHtml());
  }
  function cardHtml(r){
    var s=r.s,h=(s.hours||[])[todayIdx()],html="",last="",anyBk=false;
    var today=dateOf(0),hasToday=allSlots().some(function(x){return x.salonId===s.id&&x.date===today&&!isTaken(x)&&!isPast(x)});
    var hrs=closedOn(s,today)?tr("dziś nieczynne"):(h&&!h.closed?tr("dziś {0}–{1}",[h.from,h.to]):(hasToday?"":tr("dziś zamknięte")));
    var shut=[];for(var ci=1;ci<NDAYS;ci++)if(closedManual(s,dateOf(ci)))shut.push(DAYS[ci]);
    var call='<a class="btn sm" data-call="'+esc(s.id)+'" href="'+esc(telHref(s.phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń")+'</a>';
    r.v.forEach(function(x){
      var o=slotOff(x);
      if(x.date!==last){html+='<div class="daylab d'+o+'">'+dayHead(o)+'</div>';last=x.date}
      var off=offPct(x),info;
      if(isRange(x))info='<div>'+tr("Wolne godziny")+' <span class="meta">'+tr("do")+' '+endOf(x)+'</span></div><div class="meta">'+(canBook(s,x)?(noPrice(s)?tr("Wybierzesz godzinę"):tr("Wybierzesz usługę i godzinę")):noPrice(s)?tr("Usługę ustalisz z salonem"):tr("Usługę i cenę ustalisz z salonem"))+'</div>';
      else info='<div>'+esc(svcName(x.service))+' <span class="meta">'+x.dur+' min</span></div>'+(noPrice(s)?'':'<div class="price">'+priceHtml(x)+(off>0?'<span class="off">−'+off+'%</span>':'')+'</div>');
      var sms=smsOk(s)?'<a class="btn ghost sm" data-sms="'+esc(s.id)+'" href="'+esc(smsHref(s.phone,smsBody(s,x)))+'">'+ic(IC_MSG)+tr("SMS")+'</a>':'';
      var bkb=canBook(s,x)?'<button class="btn sm bkbtn" type="button" data-book="'+esc(x.id)+'">'+ic(IC_CAL)+tr("Zarezerwuj")+'</button>':'';
      html+='<div class="slot d'+o+(bkb?' hasbk':'')+'"><div class="t">'+esc(x.time)+'</div><div class="sv"><span class="si">'+ic(salonIc(s))+'</span><div class="sx">'+info+'</div></div><div class="go">'+(bkb||sms+call)+'</div></div>';if(bkb)anyBk=true;
    });
    if(r.wk){
      var wd=r.wk.o===0?tr("dziś"):DAYS[r.wk.o].toLowerCase(),wsms=smsOk(s)?'<a class="btn ghost sm" data-sms="'+esc(s.id)+'" href="'+esc(smsHref(s.phone,r.wk.o===0?tr("Dzień dobry, czy znajdzie się dziś wolne miejsce? Piszę z aplikacji Last Minute Radomsko."):tr("Dzień dobry, czy znajdzie się wolne miejsce w dniu {0}? Piszę z aplikacji Last Minute Radomsko.",[wd])))+'">'+ic(IC_MSG)+tr("SMS")+'</a>':'';
      html='<div class="walkin"><div class="wkx"><div class="wkh"><span class="wkdot" aria-hidden="true"></span><b>'+tr("Przyjmuje od ręki")+'</b> <span class="meta">'+esc(wd)+' '+esc(r.wk.h.from)+'–'+esc(r.wk.h.to)+'</span></div><div class="meta">'+(!smsOk(s)?tr("Zadzwoń, żeby mieć pewność, że jest wolne miejsce."):tr("Zadzwoń lub napisz SMS, żeby mieć pewność, że jest wolne miejsce."))+'</div></div><div class="go">'+wsms+call+'</div></div>'+html;
    }
    var opis=(s.desc?'<p class="desc">'+esc(s.desc)+'</p>':'')+(galleryOf(s).length>1?galHtml(s):'');
    /* telefon i SMS raz, na dole karty (przy terminach z rezerwacją jest tylko „Zarezerwuj”) */
    var kont=anyBk&&!r.wk&&!mySlug?'<div class="footgo">'+call.replace('class="btn sm"','class="btn ghost sm"')+(smsOk(s)?'<a class="btn ghost sm" data-sms="'+esc(s.id)+'" href="'+esc(smsHref(s.phone,smsBodyGeneral()))+'">'+ic(IC_MSG)+tr("SMS")+'</a>':'')+'</div>':'';
    var meta=[esc(withCity(s.address))];if(hrs)meta.push(esc(hrs));
    return '<article class="card scard'+(hasCover(s)?'':' nocov')+'" id="sal-'+esc(s.id)+'">'+coverHtml(s)+'<div class="cmain"><div class="shead">'+logoHtml(s)+'<div class="sname"><h3>'+esc(s.name)+'</h3>'+catTags(s)+'</div>'+(r.d!=null?'<span class="dist">'+km(r.d)+'</span>':'')+ulBtn(s)+'</div>'+
      '<div class="body"><div class="meta addr">'+ic(IC_PIN)+'<span>'+meta.join(" · ")+'</span></div>'+(shut.length?'<div class="meta shut">'+tr("Nieczynne:")+' '+esc(shut.join(", "))+'</div>':'')+(html?'':opis)+'</div>'+html+(html&&opis?'<div class="body opis">'+opis+'</div>':'')+
      kont+'<div class="foot"><span class="tel">'+tr("Tel.")+' <span class="phone">'+esc(s.phone)+'</span> <button class="link" type="button" data-copy="'+esc(s.phone)+'">'+tr("Kopiuj")+'</button>'+(safeHref(s.mapUrl)?' · <a href="'+esc(safeHref(s.mapUrl))+'" target="_blank" rel="noopener">'+tr("Mapa")+'</a>':'')+'</span>'+
      '<details class="more"><summary aria-label="'+tr("Więcej opcji")+'" title="'+tr("Więcej opcji")+'">⋯</summary><div class="menu"><button type="button" data-report="'+esc(s.id)+'">'+tr("Zgłoś nadużycie")+'</button></div></details></div></div></article>';
  }
  function galHtml(s){
    var g=galleryOf(s);if(!g.length)return "";
    return '<div class="gal" role="list" aria-label="'+tr("Zdjęcia")+'">'+g.map(function(p,i){return '<button type="button" role="listitem" data-ph="'+esc(s.id)+'" data-phi="'+i+'" aria-label="'+tr("Pokaż zdjęcie {0} z {1}",[i+1,g.length])+'"><img src="'+esc(p.thumb||p.url)+'" alt="" loading="lazy" decoding="async"></button>'}).join("")+'</div>';
  }
  /* ================= KATALOG: wszystkie salony (bez porównywania cen), kolejność wg odległości ================= */
  function fold(v){var m={"ą":"a","ć":"c","ę":"e","ł":"l","ń":"n","ó":"o","ś":"s","ź":"z","ż":"z"};return String(v||"").toLowerCase().replace(/[ąćęłńóśźż]/g,function(c){return m[c]})}
  function catSalons(){return Object.keys(salons).map(function(k){return salons[k]}).filter(function(s){return pubOk(s)&&s.name})}
  function freeOf(s){
    return allSlots().filter(function(x){if(x.salonId!==s.id||isTaken(x)||isPast(x)||closedOn(s,x.date))return false;var o=slotOff(x);return o>=0&&o<NDAYS}).sort(sortSlots);
  }
  function catMatch(s){
    if(catF!=="all"&&catsOf(s).indexOf(catF)<0)return false;
    var qq=fold(catQ).trim();if(!qq)return true;
    var hay=fold([s.name,s.address,s.desc].concat(catsOf(s).map(catName)).concat((s.services||[]).map(function(v){return v.name})).join(" "));
    return qq.split(/\s+/).every(function(w){return hay.indexOf(w)>=0});
  }
  function catRef(){return user?{lat:user.lat,lng:user.lng}:{lat:PLACES[0].lat,lng:PLACES[0].lng}}
  function catSorted(){
    var r=catRef();
    return catSalons().filter(catMatch).map(function(s){
      return {s:s,d:(s.lat!=null&&s.lng!=null)?hav(r.lat,r.lng,s.lat,s.lng):null};
    }).sort(function(a,b){
      if(a.d==null&&b.d==null)return a.s.name.localeCompare(b.s.name,"pl");
      if(a.d==null)return 1;if(b.d==null)return -1;
      return a.d-b.d||a.s.name.localeCompare(b.s.name,"pl");
    });
  }
  function catalogHtml(){
    var all=catSalons();
    if(!all.length)return emptyHtml()+inviteHtml();
    var used=CATS.filter(function(c){return (!branch||grpCats(branch).indexOf(c.k)>=0)&&all.some(function(s){return catsOf(s).indexOf(c.k)>=0})});
    if(catF!=="all"&&!used.some(function(c){return c.k===catF}))catF="all";
    var pin=ic('<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>');
    var loc;
    if(locState==="ok")loc='<p class="locline">'+pin+'<span>'+tr("Kolejność wg odległości od Ciebie.")+' <button class="link" id="gps" type="button">'+tr("Odśwież")+'</button></span></p>';
    else if(locState==="loading")loc='<p class="locline">'+pin+'<span>'+tr("Ustalam Twoją lokalizację…")+'</span></p>';
    else loc='<p class="locline">'+pin+'<span>'+tr("Kolejność wg odległości od centrum Radomska.")+' <button class="link" id="gps" type="button">'+tr("Pokaż odległość do salonów")+'</button></span></p>';
    var chips='<div class="chips" role="group" aria-label="'+tr("Rodzaj salonu")+'"><button type="button" class="chip" data-ccat="all" aria-pressed="'+(catF==="all")+'">'+tr("Wszystkie")+'<span class="n">'+all.length+'</span></button>'+
      used.map(function(c){var n=all.filter(function(s){return catsOf(s).indexOf(c.k)>=0}).length;return '<button type="button" class="chip" data-ccat="'+c.k+'" aria-pressed="'+(catF===c.k)+'">'+chipIc(c.k)+esc(catName(c.k))+'<span class="n">'+n+'</span></button>'}).join("")+'</div>';
    return '<div class="panel">'+loc+
      '<div class="field catsearch"><label class="f" for="catq">'+tr("Szukaj salonu lub usługi")+'</label><input id="catq" type="search" autocomplete="off" maxlength="60" placeholder="'+tr("np. koloryzacja, manicure, nazwa salonu")+'" value="'+esc(catQ)+'"></div>'+
      (used.length>1?chips:'')+'</div>'+
      '<div id="catlist">'+catListHtml()+'</div>'+inviteHtml()+addHomeHtml();
  }
  function catListHtml(){
    var res=catSorted();
    if(!res.length)return '<div class="emptycard"><p>'+tr("Nie znaleziono salonów dla wybranych filtrów.")+'</p><div class="btn-row" style="justify-content:center"><button class="btn ghost sm" type="button" id="catClear">'+tr("Wyczyść filtry")+'</button></div></div>';
    function salonsWord(n){if(LANG==="en")return n===1?"salon":"salons";var t=n%10,h=n%100;return n===1?"salon":(t>=2&&t<=4&&(h<12||h>14))?"salony":"salonów"}
    return '<div class="sortrow"><p class="count">'+res.length+' '+salonsWord(res.length)+'</p></div><div class="list">'+(pr()?res.filter(function(r){return isUl(r.s.id)}).concat(res.filter(function(r){return !isUl(r.s.id)})):res).map(catCardHtml).join("")+'</div>';
  }
  function hoursHtml(s){
    if(!Array.isArray(s.hours)||s.hours.length!==7)return "";
    var ti=todayIdx();
    return '<div class="psec"><h4>'+tr("Godziny otwarcia")+'</h4><dl class="hrsview">'+s.hours.map(function(h,i){
      return '<div'+(i===ti?' class="today"':'')+'><dt>'+esc(WD[i])+'</dt><dd>'+(h&&!h.closed?esc(h.from)+'–'+esc(h.to):tr("nieczynne"))+'</dd></div>'}).join("")+'</dl></div>';
  }
  function priceListHtml(s){
    var l=(s.services||[]).filter(function(v){return v&&v.name});
    var h='<div class="psec"><h4>'+tr("Cennik usług")+'</h4>';
    if(!l.length)return h+'<p class="meta">'+tr("Salon nie dodał jeszcze cennika.")+'</p></div>';
    var np=noPrice(s);
    h+='<ul class="plist">'+l.map(function(v){return '<li><span class="pn">'+esc(v.name)+(v.dur?' <span class="meta">'+esc(v.dur)+' min</span>':'')+'</span>'+(np?'':'<span class="pp">'+esc(priceLabel(v))+'</span>')+'</li>'}).join("")+'</ul>';
    return h+'<p class="pnote">'+(np?tr("Cenę ustalisz z salonem."):tr("Cennik orientacyjny, cenę potwierdź w salonie."))+'</p></div>';
  }
  function catCardHtml(r){
    var s=r.s,open=!!catOpen[s.id],today=dateOf(0),h=(s.hours||[])[todayIdx()];
    var hrs=closedOn(s,today)?tr("dziś nieczynne"):(h&&!h.closed?tr("dziś {0}–{1}",[h.from,h.to]):(Array.isArray(s.hours)&&s.hours.length===7?tr("dziś zamknięte"):""));
    var meta=[esc(withCity(s.address))];if(hrs)meta.push(esc(hrs));
    var fr=freeOf(s),free;
    if(fr.length){var f0=fr[0];free='<div class="freebadge"><span>'+esc(tr("Wolne terminy: {0}, najbliższy {1}",[fr.length,DAYS[slotOff(f0)].toLowerCase()+" "+f0.time]))+'</span><button class="link" type="button" data-catgo="'+esc(s.id)+'">'+tr("Zobacz terminy")+'</button></div>'}
    else free=s.walkin?'':'<div class="meta nofree">'+tr("Brak wolnych terminów w najbliższych dniach.")+'</div>';
    if(s.walkin)free='<div class="wkcat"><span class="wkdot" aria-hidden="true"></span><span><b>'+tr("Przyjmuje od ręki")+'</b> – '+tr("zadzwoń, żeby mieć pewność, że jest wolne miejsce.")+'</span></div>'+free;
    var shut=[];for(var ci=0;ci<NDAYS;ci++)if(closedManual(s,dateOf(ci)))shut.push(DAYS[ci]);
    var hasPhone=!!String(s.phone||"").trim();
    var acts='<div class="btn-row cact">'+
      (hasPhone?'<a class="btn sm" data-call="'+esc(s.id)+'" href="'+esc(telHref(s.phone))+'">'+ic(IC_PHONE)+tr("Zadzwoń")+'</a>':'')+
      (smsOk(s)?'<a class="btn ghost sm" data-sms="'+esc(s.id)+'" href="'+esc(smsHref(s.phone,smsBodyGeneral()))+'">'+ic(IC_MSG)+'SMS</a>':'')+
      '<button class="btn ghost sm" type="button" data-catopen="'+esc(s.id)+'" aria-expanded="'+open+'">'+(open?tr("Zwiń profil"):tr("Pokaż profil"))+'</button></div>';
    var prof=open?'<div class="prof">'+galHtml(s)+hoursHtml(s)+priceListHtml(s)+'</div>':'';
    return '<article class="card ccard scard'+(hasCover(s)?'':' nocov')+'">'+coverHtml(s)+'<div class="cmain"><div class="shead">'+logoHtml(s)+'<div class="sname"><h3>'+esc(s.name)+'</h3>'+catTags(s)+'</div>'+(user&&r.d!=null?'<span class="dist">'+km(r.d)+'</span>':'')+ulBtn(s)+'</div>'+
      '<div class="body"><div class="meta addr">'+ic(IC_PIN)+'<span>'+meta.join(" · ")+'</span></div>'+(shut.length?'<div class="meta shut">'+tr("Nieczynne:")+' '+esc(shut.join(", "))+'</div>':'')+
      (s.desc?'<p class="desc'+(open?'':' clamp')+'">'+esc(s.desc)+'</p>':'')+free+prof+acts+'</div>'+
      '<div class="foot"><span class="tel">'+(hasPhone?tr("Tel.")+' <span class="phone">'+esc(s.phone)+'</span> <button class="link" type="button" data-copy="'+esc(s.phone)+'">'+tr("Kopiuj")+'</button>':'')+(safeHref(s.mapUrl)?(hasPhone?' · ':'')+'<a href="'+esc(safeHref(s.mapUrl))+'" target="_blank" rel="noopener">'+tr("Mapa")+'</a>':'')+'</span>'+
      '<details class="more"><summary aria-label="'+tr("Więcej opcji")+'" title="'+tr("Więcej opcji")+'">⋯</summary><div class="menu"><button type="button" data-report="'+esc(s.id)+'">'+tr("Zgłoś nadużycie")+'</button></div></details></div></div></article>';
  }
  /* powiększenie zdjęcia (strzałki, przesunięcie palcem, Esc) */
  var lb=null;
  function openLb(sid,i){lb={sid:sid,i:i,back:document.activeElement};drawLb()}
  function closeLb(){var el=$("lb");if(el)el.parentNode.removeChild(el);document.body.classList.remove("lbopen");var b=lb&&lb.back;lb=null;if(b&&b.focus)try{b.focus()}catch(e){}}
  function stepLb(d){if(!lb)return;var n=galleryOf(salons[lb.sid]).length;if(n<2)return;lb.i=(lb.i+d+n)%n;drawLb()}
  function drawLb(){
    var s=salons[lb.sid],g=galleryOf(s);if(!g.length){closeLb();return}
    if(lb.i>=g.length)lb.i=0;
    var p=g[lb.i],el=$("lb"),multi=g.length>1;
    if(!el){el=document.createElement("div");el.id="lb";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");document.body.appendChild(el);document.body.classList.add("lbopen")}
    el.setAttribute("aria-label",s.name);
    el.innerHTML='<div class="lbtop"><span><b>'+esc(s.name)+'</b> · '+esc(kindName(p.kind))+(multi?' · '+(lb.i+1)+'/'+g.length:'')+'</span><button type="button" class="lbx" data-lbclose="1" aria-label="'+tr("Zamknij")+'">×</button></div>'+
      '<div class="lbimg" data-lbclose="1"><img src="'+esc(p.url)+'" alt=""></div>'+
      (multi?'<button type="button" class="lbnav prev" data-lbstep="-1" aria-label="'+tr("Poprzednie zdjęcie")+'">‹</button><button type="button" class="lbnav next" data-lbstep="1" aria-label="'+tr("Następne zdjęcie")+'">›</button>':'');
    var x=el.querySelector(".lbx");if(x)x.focus();
  }
  document.addEventListener("keydown",function(e){if(!lb)return;if(e.key==="Escape")closeLb();else if(e.key==="ArrowLeft")stepLb(-1);else if(e.key==="ArrowRight")stepLb(1)});
  var lbX=null;
  document.addEventListener("touchstart",function(e){if(lb&&e.touches.length===1)lbX=e.touches[0].clientX},{passive:true});
  document.addEventListener("touchend",function(e){if(!lb||lbX==null)return;var dx=e.changedTouches[0].clientX-lbX;lbX=null;if(Math.abs(dx)>50)stepLb(dx<0?1:-1)},{passive:true});
  /* ================= SALON ================= */
  function renderSalon(){
    /* niezapisany formularz ustawień nie znika, gdy w tle przyjdą nowe dane */
    if(acting()&&actView==="prof"&&profDirty&&$("profForm")&&$("profForm").getAttribute("data-for")===actFor)return;
    var app=$("app");
    if(!curId){if(qt){renderQuick();return}renderLogin();return}
    if(!(ready.s&&ready.t)){app.innerHTML=loadingHtml();return}
    var s=salons[curId];
    if(!s){curId=null;renderLogin();return}
    try{dolPaint()}catch(e){}
    app.innerHTML=(isAdmin?'<div class="who"><span>'+tr("Zalogowano:")+' <b>'+esc(s.name)+'</b></span><span class="whob">'+pwLinkHtml()+'<button class="btn ghost sm" id="logout" type="button">'+tr("Wyloguj")+'</button></span></div>':acting()?'':'<div class="who salwho"><span>'+ic(IC2_STORE2)+tr("Zalogowano:")+' <b id="salWho">'+esc(s.name)+'</b></span></div>')+
      '<nav class="tabs'+(isAdmin?' admtabs':'')+'" role="tablist" aria-label="'+tr("Panel salonu")+'">'+
      salonTabs().map(function(t){
        return '<button role="tab" data-snav="'+t[0]+'" aria-selected="'+(sGrp()===t[0])+'">'+t[1]+'</button>';
      }).join("")+'</nav><div id="sbanner">'+sBack()+approvalHtml(s)+'</div><section id="sview"></section>'+addHomeHtml();
    var v=$("sview");
    if(acting()){
      var as=salons[actFor];
      $("sbanner").innerHTML='<div class="actbar" role="status">'+ic(IC2_STORE2)+'<span>'+(actView==="prof"?tr("Zmieniasz ustawienia salonu"):tr("Dodajesz terminy za salon"))+' <b>'+esc(as.name)+'</b>'+(as.phone?' · '+esc(as.phone):'')+'</span><button class="btn ghost sm" type="button" data-actexit="1">← '+tr("Panel admina")+'</button></div>'+
        '<div class="seg actseg" role="group" aria-label="'+tr("Terminy salonu")+'">'+[["add",tr("Dodaj termin")],["mine",tr("Terminy salonu")],["prof",tr("Ustawienia")]].map(function(k){return '<button type="button" data-actv="'+k[0]+'" aria-pressed="'+(actView===k[0])+'">'+k[1]+'</button>'}).join("")+'</div>';
      var nv=document.querySelector("#app nav.tabs");if(nv)nv.hidden=true;
      if(actView==="prof"){renderProfil(v,as);v.insertAdjacentHTML("beforeend",actSetHtml(as));paintQrPrev(as)}else if(actView==="mine")renderMine(v);else renderAdd(v,as);
      return;
    }
    if(!isAdmin){loadSalBk();loadSalReq();ctUnreadCheck();setTimeout(wzMaybe,0)}
    if(!isAdmin&&sview.indexOf("adm-")===0)sview=sHome();
    if(sview==="start"&&!pr())sview="kal";
    if(isAdmin&&sview.indexOf("adm-")!==0)sview="adm-pend";
    if(pendingCt)setTimeout(ctPendingGo,0);
    if(isAdmin){renderAdmin(v);loadReports();admLoadList()}
    else if(sview==="add")renderAdd(v,s);else if(sview==="mine"){renderMine(v);loadStats()}else if(sview==="help"){v.innerHTML=helpHtml(HELP_S,tr("Jak korzystać z aplikacji – dla salonów"),ctCardHtml())}else if(sview==="rez"){v.innerHTML=rezHtml(s)}else if(sview==="start"){v.innerHTML=uStart()}else if(sview==="kal"){v.innerHTML=kalHtml()}else if(sview==="wiecej"){v.innerHTML=wiecejHtml(s);if(pr()&&uStO)loadStats()}else if(sview==="szuk"){loadSalReq();v.innerHTML=szukHtml()}else if(sview==="kontakt"){v.innerHTML=ctSalonHtml();var cl=$("ctList");if(cl)cl.scrollTop=cl.scrollHeight}else{renderProfil(v,s);paintQrPrev(s)}
  }
  function renderQuick(){
    var app=$("app");
    if(!qt.id){qOpen();app.innerHTML=qt.err?'<div class="card pad"><p>'+tr("Nie udało się otworzyć szybkiego linku. Sprawdź internet.")+'</p><button class="btn sm" type="button" data-qretry="1">'+tr("Spróbuj ponownie")+'</button></div>':loadingHtml();return}
    if(!(ready.s&&ready.t)||!salons[qt.id]){app.innerHTML=loadingHtml();return}
    var s=salons[qt.id];
    app.innerHTML='<div class="actbar qbar" role="status">'+ic(IC2_BOLT)+'<span>'+tr("Szybkie dodawanie")+': <b>'+esc(s.name)+'</b>'+tipB(tr("Ten link otwiera dodawanie terminów bez logowania. Nie udostępniaj go – kto go ma, może zmieniać terminy salonu."))+'</span><button class="btn ghost sm" type="button" data-qexit="1">'+tr("Zamknij")+'</button></div>'+
      '<div class="seg actseg" role="group" aria-label="'+tr("Terminy salonu")+'">'+[["add",tr("Dodaj termin")],["mine",tr("Terminy salonu")]].map(function(k){return '<button type="button" data-actv="'+k[0]+'" aria-pressed="'+(actView===k[0])+'">'+k[1]+'</button>'}).join("")+'</div><section id="sview"></section>'+addHomeHtml();
    var v=$("sview");
    if(actView==="mine")renderMine(v);else renderAdd(v,s);
  }
  /* karta „Szybki link” w profilu salonu */
  var ql={id:null,info:undefined,tok:"",busy:false,err:false};
  function qlUrl(tok){return appUrl()+"#t/"+tok}
  function qlCardHtml(){
    var h='<div class="card pad" id="qlCard"><h3 style="margin-bottom:8px">'+ic(IC2_BOLT)+tr("Szybki link do dodawania terminów")+tipB(tr("Link otwiera formularz dodawania terminów bez logowania – zapisz go w zakładkach telefonu. Nie udostępniaj go: kto go ma, może zmieniać terminy salonu. Nowy link wyłącza poprzedni."))+'</h3>';
    if(ql.err)return h+'<p class="note warn">'+tr("Funkcja niedostępna – uruchom w Supabase plik supabase-szybki-link.sql.")+'</p></div>';
    if(ql.info===undefined)return h+'<p class="hint">…</p></div>';
    if(ql.tok)h+='<input class="qlurl" id="qlUrl" readonly value="'+esc(qlUrl(ql.tok))+'"><div class="btn-row" style="margin-top:8px"><button class="btn sm" type="button" data-qlcopy="1">'+tr("Kopiuj link")+'</button>'+(navigator.share?'<button class="btn ghost sm" type="button" data-qlshare="1">'+tr("Udostępnij")+'</button>':'')+'</div><p class="hint">'+ich(IC2_LOCK,tr("zapisz go teraz – pokażemy go tylko raz"))+'</p>';
    else if(ql.info)h+='<p class="hint" style="margin:0 0 8px">'+ich(IC2_OK,tr("aktywny od {0}",[shortDate(ql.info.created_at)]))+(ql.info.used_at?' '+ich(IC2_CLK,tr("użyty {0}",[shortDate(ql.info.used_at)])):'')+'</p>';
    h+='<div class="btn-row" style="margin-top:8px"><button class="btn '+(ql.info?'ghost ':'')+'sm" type="button" data-qlnew="1"'+(ql.busy?' disabled':'')+'>'+(ql.info?tr("Wymień link"):tr("Utwórz link"))+'</button>'+(ql.info?'<button class="btn ghost sm" type="button" data-qloff="1">'+tr("Wyłącz")+'</button>':'')+'</div>';
    return h+'</div>';
  }
  function shortDate(t){try{var d=new Date(t);return d.toLocaleDateString(lc(),{day:"numeric",month:"numeric"})}catch(e){return ""}}
  function qlPaint(){var c=$("qlCard");if(c)c.outerHTML=qlCardHtml()}
  async function qlLoad(id){
    if(!window.FLM_QUICK)return;
    if(ql.id!==id){ql={id:id,info:undefined,tok:"",busy:false,err:false}}else if(ql.info!==undefined)return;
    try{ql.info=await window.FLM_QUICK.info(id===curId?null:id)}catch(e){ql.err=true}
    qlPaint();
  }
  /* administrator: szybki link dla salonu z listy „Zatwierdzone” */
  var admQl={id:null,tok:""};
  function admQlHtml(x){
    if(admQl.id!==x.id||!admQl.tok)return "";
    var url=qlUrl(admQl.tok),body=tr("Link do dodawania wolnych terminów w Last Minute Radomsko (bez logowania): {0} Zapisz go w telefonie i nie udostępniaj.",[url]);
    return '<div class="qladm"><input class="qlurl" readonly value="'+esc(url)+'"><div class="btn-row" style="margin-top:8px"><button class="btn sm" type="button" data-qlacopy="'+esc(url)+'">'+tr("Kopiuj link")+'</button>'+(x.phone?'<a class="btn ghost sm" href="'+esc(smsHref(x.phone,body))+'">'+tr("Wyślij SMS do salonu")+'</a>':'')+'</div><p class="hint">'+ich(IC2_LOCK,tr("pokazujemy go tylko teraz"))+'</p></div>';
  }
  /* --- administrator: zatwierdzanie salonów --- */
  function pendingCount(){return Object.keys(salons).filter(function(k){return salons[k].approved===false&&k!==curId}).length}
  function adminAlerts(){return pendingCount()+adminReq.length+Object.keys(adminReports).length}
  function adminLists(){
    var list=Object.keys(salons).map(function(k){return salons[k]}).filter(function(x){return x.id!==curId});
    function nrep(x){return(adminReports[x.id]&&adminReports[x.id].count)||0}
    return {
      nrep:nrep,
      pend:list.filter(function(x){return x.approved===false}).sort(function(a,b){return String(b.createdAt||"").localeCompare(String(a.createdAt||""))}),
      ok:list.filter(function(x){return x.approved!==false}).sort(function(a,b){return nrep(b)-nrep(a)||String(a.name).localeCompare(String(b.name),"pl")}),
      rep:list.filter(function(x){return nrep(x)>0}).sort(function(a,b){return nrep(b)-nrep(a)})
    };
  }
  function salonTabs(){
    if(isAdmin){
      var L=adminLists();
      function bd(n){return n?'<span class="badge">'+n+'</span>':''}
      return [["adm-pend",tr("Do zatwierdzenia")+bd(L.pend.length)],["adm-msg",tr("Wiadomości")+bd(admUnread())],["adm-req",tr("Od klientów")+bd(adminReq.length)],["adm-rep",tr("Nadużycia")+bd(L.rep.length)],["adm-ok",tr("Zatwierdzone")],["adm-act",tr("Aktywność")+bd(actAlerts())],["adm-ann",tr("Komunikaty")],["adm-draft",tr("Szkice salonów")+bd((dr.list||[]).length)],["adm-stat",tr("Statystyki")]];
    }
    var np=salPending().length+unreadSum(salBk),nq=salReqNew();
    function bg(n){return n?'<span class="badge">'+n+'</span>':''}
    return [["kal",tr("Kalendarz")+bg(np)],["add",tr("Dodaj termin")],["szuk",tr("Klienci szukają")+bg(nq)],["wiecej",tr("Więcej")+bg(ct.unread)]];
  }
  /* cztery zakładki salonu; „Moje terminy” i „Rezerwacje” są w Kalendarzu, a Profil i Pomoc w „Więcej” */
  function sGrp(){return {mine:pr()?mineFrom:"kal",szuk:pr()?"start":"szuk",rez:rezFrom,profil:"wiecej",help:"wiecej",kontakt:"wiecej"}[sview]||sview}
  function sBack(){var g=sGrp();return isAdmin||g===sview||sview==="kontakt"?"":'<p class="bback"><button class="link" type="button" data-snav="'+g+'">← '+(g==="kal"?tr("Kalendarz"):g==="start"?tr("Start"):tr("Więcej"))+'</button></p>'}
  /* v202: ekran „Start” salonu – najpierw prośby do potwierdzenia, potem cztery duże przyciski */
  function uStart(){
    var p=salPending(),dz=dateOf(0),nw=salReqNew(),
      wiz=salBk===null?-1:salBk.filter(function(b){return b.date===dz&&(b.status==="confirmed"||b.status==="pending")}).length+(salVis||[]).filter(function(v){return v.date===dz}).length,
      wol=ownSlots().filter(function(x){return !isTaken(x)&&!isPast(x)&&offsetOf(x.date)<NDAYS}).length;
    function b(v,i,t,o,n,k){return '<button type="button" class="ubig'+(k?' gl':'')+'" data-snav="'+v+'"><span class="ubi">'+ic(i)+'</span><span class="ubt"><b>'+t+(n?' <em class="badge">'+n+'</em>':'')+'</b><small>'+o+'</small></span><i aria-hidden="true">›</i></button>'}
    return (p.length?'<h2>'+tr("Czekają na Twoją odpowiedź")+'</h2><div class="list" style="margin-bottom:18px">'+p.map(bkPend).join("")+'</div>':'')+
      '<h2>'+tr("Co chcesz zrobić?")+'</h2><div class="ubigs">'+
      b("add",IC_PLUSO,tr("Dodaj wolny termin"),tr("Klienci zobaczą go od razu"),0,true)+
      b("kal",IC2_CAL,tr("Kalendarz wizyt"),wiz<0?"…":wiz?tr("Wizyty dzisiaj: {0}",[wiz]):tr("Dziś nie masz wizyt"),0)+
      b("mine",IC2_CLK,tr("Moje wolne terminy"),wol?tr("Klienci widzą teraz: {0}",[wol]):tr("Nie masz jeszcze wolnych terminów"),0)+
      (rqOff?'':b("szuk",IC2_SRCH,tr("Klienci szukają"),nw?tr("Zaproponuj im godzinę"):tr("Teraz nikt nie szuka terminu"),nw))+'</div>';
  }
  function wiecejHtml(s){
    if(pr()){
      var g=function(t,x){return '<h3 class="ugr">'+t+'</h3><div class="card mrows">'+x+'</div>'};
      return '<h2>'+tr("Więcej")+'</h2>'+
        g(tr("Mój salon"),mRow('data-snav="profil"',IC2_STORE2,tr("Profil salonu"),tr("adres, godziny, cennik, zdjęcia"))+mRow('data-snav="rez"',IC2_CAL,tr("Rezerwacje w aplikacji"),s.booking?tr("włączone"):tr("wyłączone")))+uStat()+
        g(tr("Pomoc"),mRow('data-snav="help"',IC2_CHAT,tr("Pomoc i kontakt")+(ct.unread?' <span class="badge">'+ct.unread+'</span>':'')))+
        g(tr("Ustawienia"),uWiersze()+mRow('data-pwopen="1"',IC2_LOCK,tr("Zmień hasło"))+mRow('id="logout"',IC2_OUT,tr("Wyloguj")));
    }
    function w(at,i,t,st){return '<button class="mrow" type="button" '+at+'>'+ic(i)+'<span>'+t+(st?' <small>'+st+'</small>':'')+'</span><i aria-hidden="true">›</i></button>'}
    return '<h2>'+esc(s.name)+'</h2><div class="card mrows">'+w('data-snav="profil"',IC2_STORE2,tr("Profil salonu"))+
      w('data-snav="rez"',IC2_CAL,tr("Rezerwacje w aplikacji"),s.booking?tr("włączone"):tr("wyłączone"))+
      w('data-snav="help"',IC2_CHAT,tr("Pomoc i kontakt")+(ct.unread?' <span class="badge">'+ct.unread+'</span>':''))+
      w('data-pwopen="1"',IC2_LOCK,tr("Zmień hasło"))+
      w('data-lookopen="1"',IC_PAL,tr("Wygląd i układ"),upr()?tr("uproszczony"):tr("klasyczny"))+
      w('id="logout"',IC2_OUT,tr("Wyloguj"))+'</div>';
  }
  var IC2_OUT='<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>';
  function approvalHtml(s){
    if(isAdmin||s.approved!==false)return "";
    return '<div class="note warn"><b>'+tr("Salon czeka na zatwierdzenie.")+'</b> '+tr("Klienci jeszcze go nie widzą. Zadzwonimy na numer z profilu, żeby go potwierdzić.")+''+((s.phone||"").trim()?"":' <b>'+tr("Uzupełnij numer telefonu w profilu.")+'</b>')+'<div class="btn-row" style="margin-top:10px"><button class="btn sm" type="button" data-wz="open">'+tr("Uzupełnij profil krok po kroku")+'</button></div></div>';
  }
  var pendingAdm="",pendingS="",pushState="unknown";
  /* kliknięcie w powiadomienie, gdy aplikacja jest już otwarta, zmienia tylko końcówkę adresu (#...) */
  window.addEventListener("hashchange",function(){
    var h=(location.hash||"").replace("#","");
    if(h.indexOf("adm-")===0){mode="salon";if(isAdmin){sview=h;adminRepT=0}else pendingAdm=h;render()}
    else if(h==="kontakt"){pendingCt=true;pendingS="kontakt";ctPendingGo()}
    else if(h==="mine"||h==="add"||h==="kal"||h==="rez"||h==="szuk"){mode="salon";if(curId&&!isAdmin){sview=h;remState="unknown";if(h==="rez"||h==="kal")loadSalBk(true);if(h==="szuk")loadSalReq(true)}else pendingS=h;render()}
  });
  function b64ToBytes(b){var p="=".repeat((4-b.length%4)%4),r=(b+p).replace(/-/g,"+").replace(/_/g,"/"),raw=atob(r),o=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)o[i]=raw.charCodeAt(i);return o}
  /* klucz publiczny powiadomień; subskrypcja z innym (starym) kluczem jest odnawiana */
  function vapidBytes(){var k=(window.FLM_CONFIG&&window.FLM_CONFIG.vapidPublic)||"";return k?b64ToBytes(k):null}
  function sameKey(sub,want){try{var k=sub&&sub.options&&sub.options.applicationServerKey;if(!k||!want)return true;var a=new Uint8Array(k);if(a.length!==want.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==want[i])return false;return true}catch(e){return true}}
  async function pushSubscribe(){
    var want=vapidBytes();if(!want){var e0=new Error("nokey");e0.code="nokey";throw e0}
    var perm=await Notification.requestPermission();
    if(perm!=="granted"){var e1=new Error("denied");e1.code="denied";throw e1}
    var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
    if(sub&&!sameKey(sub,want)){try{await sub.unsubscribe()}catch(x){}sub=null}
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:want});
    var j=sub.toJSON();return {endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth};
  }
  /* --- przypomnienia dla salonu: powiadomienie po 3 dniach bez zmian w terminach --- */
  var remState="unknown",remFor=null,remSynced="";
  function remKey(){return "flm_rem_"+curId}
  /* przy wylogowaniu telefon przestaje dostawać przypomnienia tego salonu */
  async function remUnlink(id){
    try{
      if(!id||!window.FLM_PUSH)return;
      var saved=null;try{saved=localStorage.getItem("flm_rem_"+id);localStorage.removeItem("flm_rem_"+id)}catch(e){}
      if(saved)await window.FLM_PUSH.removeSalon(saved);
    }catch(e){}
  }
  async function checkAdmin(){
    if(!curId||adminChecked===curId||!window.FLM_ADMIN)return;
    adminChecked=curId;
    try{
      if(await window.FLM_ADMIN.isAdmin()){
        isAdmin=true;
        if(mode==="salon"){
          sview=(["adm-pend","adm-req","adm-rep","adm-ok","adm-act","adm-msg","adm-ann","adm-draft","adm-stat"].indexOf(pendingAdm)>=0)?pendingAdm:"adm-pend";
          pendingAdm="";try{history.replaceState(history.state,"",location.pathname+location.search)}catch(x){}
          render();
        }
      }
    }catch(e){}
    ntAdmDone=curId;uDoSalonu();wzMaybe();ntfSync();nt.askShown=false;setTimeout(ntAskMaybe,1500);
  }
  async function loadReports(){
    if(!isAdmin||!window.FLM_ADMIN||Date.now()-adminRepT<15000)return;
    adminRepT=Date.now();
    try{
      var rows=await window.FLM_ADMIN.reports(),reqs=await window.FLM_ADMIN.requests();
      adminReports={};rows.forEach(function(r){adminReports[r.salon_id]=r});
      adminReq=reqs;
      try{var act=await window.FLM_ADMIN.activity();adminAct={};act.forEach(function(r){adminAct[r.salon_id]=r});adminActErr=false}catch(e2){adminActErr=true}
      if(sview.indexOf("adm-")===0&&mode==="salon"&&isAdmin)render();
    }catch(e){}
  }
  async function deleteReq(id,accepted){
    try{await window.FLM_ADMIN.deleteRequest(id);adminReq=adminReq.filter(function(x){return x.id!==id});toast(accepted?tr("Zgłoszenie oznaczone jako zatwierdzone."):tr("Zgłoszenie odrzucone."));render()}catch(e){toast(errMsg(e))}
  }
  function adminPhotos(x){
    var g=galleryOf(x);if(!g.length&&!x.logoUrl)return "";
    return '<div class="gal adm">'+(x.logoUrl?'<span class="aph">'+logoHtml(x)+'</span>':'')+g.map(function(p){return '<span class="aph"><img src="'+esc(p.thumb||p.url)+'" alt="" loading="lazy"><button type="button" class="phdel" data-aphdel="'+esc(x.id)+'|'+esc(p.id)+'" aria-label="'+tr("Usuń zdjęcie")+'">×</button></span>'}).join("")+'</div>';
  }
  async function adminDelPhoto(sid,pid){
    var x=salons[sid];if(!isAdmin||!x)return;
    if(!window.confirm(tr("Usunąć to zdjęcie?")))return;
    var p=photosOf(x).filter(function(q){return q.id===pid})[0],list=photosOf(x).filter(function(q){return q.id!==pid});
    try{
      await db.doc("salons/"+sid).update({photos:list});
      salons[sid]=Object.assign({},x,{photos:list});
      if(p&&window.FLM_STORAGE)window.FLM_STORAGE.removeFiles([p.url,p.thumb]);
      toast(tr("Zdjęcie usunięte."));render();
    }catch(e){toast(errMsg(e))}
  }
  function slotCount(id){return allSlots().filter(function(x){return x.salonId===id}).length}
  /* --- administrator: aktywność salonów i przypomnienia --- */
  var adminAct={},adminActErr=false;
  function actDays(r){return r&&r.last_slot_change?Math.max(0,Math.floor((Date.now()-new Date(r.last_slot_change).getTime())/86400000)):0}
  function actAlerts(){var n=0;Object.keys(salons).forEach(function(k){var x=salons[k],r=adminAct[k];if(x.approved!==false&&k!==curId&&r&&actDays(r)>=3&&!(r.push_devices>0&&r.reminder_count<3))n++});return n}
  function appUrl(){return location.origin+location.pathname.replace(/index\.html$/,"")}
  function salonLink(s){return s&&s.slug?appUrl()+"#s/"+s.slug:""}
  function linkCardHtml(s){
    if(!s||!s.slug)return "";
    var url=salonLink(s),hid=!!s.hidden;
    function opt(val,title,desc){return '<label style="display:flex;gap:10px;align-items:flex-start;margin:10px 0;cursor:pointer"><input type="radio" name="vis" value="'+val+'"'+((val==="1")===hid?' checked':'')+' style="flex:none;width:20px;height:20px;margin:2px 0 0;accent-color:var(--accent)"><span style="min-width:0"><b>'+title+'</b><br><span class="meta">'+desc+'</span></span></label>'}
    return '<div class="card pad"><h3 style="margin-bottom:6px">'+tr("Twój link i kod QR dla klientów")+'</h3>'+
      '<p style="margin:0 0 6px"><span class="pill '+(hid?'booked':'free')+'" style="white-space:normal;display:inline-block;line-height:1.4;padding:5px 10px;height:auto;max-width:100%;box-sizing:border-box">'+(hid?ic(IC2_EYEOFF)+tr("Ukryty – tylko z Twojego linku i kodu QR"):ic(IC2_GLOBE)+tr("Publiczny – na wspólnej liście"))+'</span></p>'+
      '<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><div id="qrPrev" style="flex:none;width:132px;height:132px;background:#fff;border-radius:10px;padding:6px;box-sizing:border-box"></div>'+
      '<div style="flex:1 1 220px;min-width:0"><p style="margin:0 0 8px">'+tr("Otwórz stronę salonu:")+' <a href="'+esc(url)+'" target="_blank" rel="noopener" title="'+esc(url)+'"><b>'+esc(s.name||"")+'</b></a></p>'+
      (s.approved===false?'<p class="hint" style="margin:0 0 8px">'+tr("Link zacznie działać po zatwierdzeniu salonu.")+'</p>':'')+
      '<div class="btn-row"><button class="btn sm" type="button" id="lnkCopy">'+tr("Kopiuj link")+'</button>'+(navigator.share?'<button class="btn ghost sm" type="button" id="lnkShare">'+tr("Udostępnij")+'</button>':'')+'</div></div></div>'+
      '<h3 style="margin:18px 0 10px">'+tr("Etykieta z kodem QR do druku")+tipB(tr("Naklej ją przy wejściu albo przy kasie. Klient zeskanuje kod telefonem i od razu zobaczy Twoje wolne terminy."))+'</h3>'+
      '<div class="lblbox"><img id="lblPrev" class="lblprev" alt="'+tr("Podgląd etykiety")+'" width="92" height="132">'+
      '<div style="flex:1 1 200px;min-width:0"><p class="meta" style="margin:0 0 6px">'+tr("Tło etykiety:")+'</p><div class="btn-row" role="group" aria-label="'+tr("Tło etykiety:")+'"><button class="btn ghost sm lblsw" type="button" data-lbl="biale"><span class="lbldot" style="background:#fff"></span>'+tr("Białe")+'</button><button class="btn ghost sm lblsw" type="button" data-lbl="fiolet"><span class="lbldot" style="background:linear-gradient(135deg,#2A0D4C,#5A1A96)"></span>'+tr("Fioletowe")+'</button></div>'+
      '<div class="btn-row" style="margin-top:10px"><button class="btn sm" type="button" id="lblPdf">'+tr("Pobierz PDF – 4 na A4")+'</button><button class="btn ghost sm" type="button" id="lblPng">'+tr("Pobierz obrazek PNG")+'</button></div>'+
      '<p class="hint" style="margin:8px 0 0">'+ich(IC2_PRINT,tr("skala 100% · 9,2 × 13,2 cm"))+'</p></div></div>'+
      (s.hideAllowed?'<h3 style="margin:16px 0 4px">'+tr("Widoczność salonu")+'</h3><div role="radiogroup" aria-label="'+tr("Widoczność salonu")+'">'+
      opt("0",tr("Publiczny"),tr("Salon jest na wspólnej liście w aplikacji i pod Twoim linkiem."))+
      opt("1",tr("Tylko dla moich klientów"),tr("Salonu nie ma na wspólnej liście. Widzą go tylko osoby z Twoim linkiem lub kodem QR."))+
      '</div>':'')+'</div>';
  }
  /* biblioteka kodów QR ładowana dopiero, gdy jest potrzebna */
  var qrLib=null;
  function loadQr(){
    if(window.qrcode)return Promise.resolve(window.qrcode);
    if(qrLib)return qrLib;
    qrLib=new Promise(function(ok,bad){var sc=document.createElement("script");sc.src="qrcode.js?v=1.5.2";sc.onload=function(){window.qrcode?ok(window.qrcode):bad(new Error("qr"))};sc.onerror=function(){qrLib=null;bad(new Error("qr"))};document.head.appendChild(sc)});
    return qrLib;
  }
  function qrMake(q,url){var c=q(0,"M");c.addData(url);c.make();return c}
  function paintQrPrev(s){
    var box=$("qrPrev");if(!box||!s||!s.slug)return;
    loadQr().then(function(q){var c=qrMake(q,salonLink(s));box.innerHTML=c.createSvgTag({cellSize:4,margin:0,scalable:true});paintLblPrev(s);var sv=box.querySelector("svg");if(sv){sv.style.width="100%";sv.style.height="100%";sv.setAttribute("role","img");sv.setAttribute("aria-label","QR")}}).catch(function(){box.hidden=true});
  }
  /* etykieta do druku (naklejka 92×132 mm): wersja biała albo fioletowa; PDF 4 na A4 albo PNG */
  var LBL_W=92,LBL_H=132,lblFonts=null;
  function lblStyle(){var v;try{v=localStorage.getItem("flm_lbl")}catch(e){}return v==="fiolet"?"fiolet":"biale"}
  function loadLblFonts(){
    if(lblFonts)return lblFonts;
    if(!window.FontFace||!document.fonts){lblFonts=Promise.resolve();return lblFonts}
    var LAT="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",EXT="U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";
    var L=[["LblSans","font-poppins-latin-500.woff2","font-poppins-latin-ext-500.woff2",{weight:"500"}],["LblSans","font-poppins-latin-700.woff2","font-poppins-latin-ext-700.woff2",{weight:"700"}],
      ["LblSerif","font-playfair-latin-700-normal.woff2","font-playfair-latin-ext-700-normal.woff2",{weight:"700"}],["LblSerif","font-playfair-latin-700-italic.woff2","font-playfair-latin-ext-700-italic.woff2",{weight:"700",style:"italic"}]];
    var ps=[];L.forEach(function(f){[[f[1],LAT],[f[2],EXT]].forEach(function(u){var ff=new FontFace(f[0],"url("+u[0]+")",Object.assign({unicodeRange:u[1]},f[3]));ps.push(ff.load().then(function(x){document.fonts.add(x)}).catch(function(){}))})});
    lblFonts=Promise.all(ps);return lblFonts;
  }
  var LBL_IC={
    cal:'<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 12.5v5M9.5 15h5"/>',
    calok:'<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M9 15l2 2 4-4"/>',
    bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    chat:'<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    card:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18M7 15h3"/>',
    gift:'<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9C10 4.5 6 5 7 7.5 7.8 9 12 9 12 9ZM12 9c2-4.5 6-4 5-1.5C16.2 9 12 9 12 9Z"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    arrow:'<path d="M4 12h15M14 7l5 5-5 5"/>'
  };
  function lblIcon(inner,color,sw){
    return new Promise(function(ok){
      var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="'+color+'" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>';
      var im=new Image();im.onload=function(){ok(im)};im.onerror=function(){ok(null)};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
    });
  }
  function lblRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  /* rysuje jedną etykietę w (ox,oy); k = pikseli na mm */
  function drawLabel(g,ox,oy,k,s,sty,q,ic){
    var cats=catsOf(s).slice(0,4),gab=/^(masaz|stomatolog)$/.test(cats[0]),PL=gab?"gabinecie":"salonie",P=sty==="fiolet",DEEP="#2E0F52",GLOW="#5A1A96",GOLD="#FFC33D",LAV="#E4D8F2",TOPH=63,W=LBL_W,H=LBL_H;
    function X(v){return ox+v*k}function Y(v){return oy+v*k}
    function font(w,st,sz,fam){g.font=(st?st+" ":"")+w+" "+(sz*k)+"px "+(fam==="serif"?'LblSerif,Georgia,"Times New Roman",serif':'LblSans,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif')}
    function fit(t,max,w,st,sz,fam,min){font(w,st,sz,fam);while(g.measureText(t).width>max*k&&sz>min){sz-=.1;font(w,st,sz,fam)}if(g.measureText(t).width>max*k){while(t.length>1&&g.measureText(t+"…").width>max*k)t=t.slice(0,-1);t+="…"}return t}
    function img(im,x,y,sz){if(im)g.drawImage(im,X(x),Y(y),sz*k,sz*k)}
    g.save();g.beginPath();g.rect(X(0),Y(0),W*k,H*k);g.clip();
    /* tło */
    if(P){var gr=g.createLinearGradient(X(0),Y(0),X(W),Y(TOPH));gr.addColorStop(0,"#2A0D4C");gr.addColorStop(1,GLOW);g.fillStyle=gr;g.fillRect(X(0),Y(0),W*k,TOPH*k);g.fillStyle="#FAF6EF";g.fillRect(X(0),Y(TOPH),W*k,(H-TOPH)*k)}
    else{g.fillStyle="#fff";g.fillRect(X(0),Y(0),W*k,H*k);g.fillStyle="#F6F1FB";g.fillRect(X(0),Y(TOPH),W*k,(H-TOPH)*k)}
    var T1=P?"#fff":DEEP,T2=P?LAV:"#6B5B85",ACC=P?GOLD:GLOW;
    /* marka */
    var bn=brandName(cats[0]);
    font(700,"",4.3);var bw=g.measureText(bn).width/k;font(500,"",2.5);var sub="wolne terminy w Radomsku i okolicach",sw_=g.measureText(sub).width/k;
    var gw=9+3+Math.max(bw,sw_),gx=(W-gw)/2;
    g.fillStyle=GOLD;lblRR(g,X(gx),Y(5),9*k,9*k,2*k);g.fill();img(ic.brand,gx+1.6,6.6,5.8);
    g.textAlign="left";g.textBaseline="alphabetic";g.fillStyle=T1;font(700,"",4.3);g.fillText(bn,X(gx+12),Y(9.6));g.fillStyle=T2;font(500,"",2.5);g.fillText(sub,X(gx+12),Y(13.2));
    /* tytuł i nazwa salonu */
    g.textAlign="center";g.fillStyle=T1;font(700,"",5.4,"serif");g.fillText("Wolne terminy w "+PL,X(W/2),Y(23.5));
    var nm=String(s.name||"").trim()||"Salon",lines=[nm],fs=9.5;font(700,"italic",fs,"serif");
    while(g.measureText(nm).width>80*k&&fs>6.6){fs-=.1;font(700,"italic",fs,"serif")}
    if(g.measureText(nm).width>80*k){var wd=nm.split(/\s+/);if(wd.length>1){var best=null;for(var i=1;i<wd.length;i++){var a=wd.slice(0,i).join(" "),b=wd.slice(i).join(" "),m=Math.max(a.length,b.length);if(!best||m<best[0])best=[m,a,b]}lines=[best[1],best[2]];fs=7;font(700,"italic",fs,"serif");while(Math.max(g.measureText(lines[0]).width,g.measureText(lines[1]).width)>80*k&&fs>4.6){fs-=.1;font(700,"italic",fs,"serif")}}}
    g.fillStyle=ACC;var y=lines.length>1?31:33;
    lines.forEach(function(l,i){var t=fit(l,80,700,"italic",fs,"serif",4.5);g.fillText(t,X(W/2),Y(y+i*fs*1.05))});
    y+=(lines.length-1)*fs*1.05;
    g.fillStyle=GOLD;lblRR(g,X(W/2-7),Y(y+2.4),14*k,.8*k,.4*k);g.fill();
    var ad=withCity(s.address||"");g.fillStyle=T2;g.fillText(fit(ad,78,500,"",2.8,"",2.2),X(W/2),Y(y+7.6));
    /* branże salonu */
    var n=cats.length,step=n>1?Math.min(20,76/n):0,cx0=W/2-step*(n-1)/2,cy=y+16.5;
    cats.forEach(function(c,i){var cx=cx0+i*step;g.beginPath();g.arc(X(cx),Y(cy),4.2*k,0,Math.PI*2);g.lineWidth=.45*k;g.strokeStyle=GOLD;g.stroke();if(!P){g.fillStyle="#FFF8E6";g.fill()}img(ic.cats[i],cx-2.6,cy-2.6,5.2);g.fillStyle=T1;g.fillText(fit(catName(c),19,700,"",2.4,"",1.8),X(cx),Y(cy+8))});
    /* 3 kroki */
    var st=[[gab?"Gabinet dodaje":"Salon dodaje","wolny termin"],["Dostajesz","powiadomienie"],["Rezerwujesz","lub dzwonisz"]],sx=[16,46,76];
    st.forEach(function(t,i){g.beginPath();g.arc(X(sx[i]),Y(TOPH+6.2),3.4*k,0,Math.PI*2);g.fillStyle=P?"#EDE4F8":"#fff";g.fill();if(!P){g.lineWidth=.3*k;g.strokeStyle="#DCCDEE";g.stroke()}img(ic.steps[i],sx[i]-2.1,TOPH+4.1,4.2);
      g.fillStyle=DEEP;font(700,"",2.3);g.fillText(t[0],X(sx[i]),Y(TOPH+12.9));g.fillText(t[1],X(sx[i]),Y(TOPH+15.6))});
    img(ic.arrow,29.6,TOPH+4.8,2.8);img(ic.arrow,59.6,TOPH+4.8,2.8);
    /* kod QR */
    var bx=5.5,by=TOPH+18.8,bw2=36,bh=36;g.fillStyle="#fff";lblRR(g,X(bx),Y(by),bw2*k,bh*k,3*k);g.fill();g.lineWidth=.55*k;g.strokeStyle=GOLD;g.stroke();
    var nq=q.getModuleCount(),qs=27.6,cell=qs/nq,qx=bx+(bw2-qs)/2,qy=by+2.4;g.fillStyle="#000";
    for(var r=0;r<nq;r++)for(var c2=0;c2<nq;c2++)if(q.isDark(r,c2))g.fillRect(X(qx+c2*cell),Y(qy+r*cell),Math.ceil(cell*k),Math.ceil(cell*k));
    g.fillStyle=GLOW;font(700,"",2.6);g.fillText("SPRAWDŹ TERMINY",X(bx+bw2/2),Y(by+bh-2.3));
    /* opis obok kodu */
    var rx=45.5;g.textAlign="left";g.fillStyle=DEEP;g.fillText(fit("Zeskanuj telefonem",41,700,"",4.4,"serif",3.4),X(rx),Y(by+8));
    g.fillStyle="#3B2A55";font(500,"",2.7);g.fillText("albo wejdź na",X(rx),Y(by+13.5));
    g.fillStyle=DEEP;g.fillText(fit("radomskolastminute.pl",41,700,"",3.3,"",2.4),X(rx),Y(by+18.2));
    [[ic.chat,"Czat, telefon lub SMS"],[ic.card,"Potwierdzenie wizyty"]].forEach(function(b,i){img(b[0],rx,by+22.6+i*5.2,3.3);g.fillStyle="#3B2A55";g.fillText(fit(b[1],36.5,500,"",2.45,"",1.9),X(rx+4.6),Y(by+25.3+i*5.2))});
    /* pasek na dole */
    var py=H-11.8;g.fillStyle=GOLD;lblRR(g,X(5.5),Y(py),(W-11)*k,7.6*k,3.8*k);g.fill();
    g.textAlign="center";font(700,"",2.9);var pt="Terminy sprawdzisz bez logowania",pw=g.measureText(pt).width/k;img(ic.gift,W/2-(pw+4.4)/2,py+2.05,3.5);g.fillStyle=DEEP;g.fillText(pt,X(W/2+2.2),Y(py+4.9));
    if(s._wzor){g.save();g.translate(X(W/2),Y(H*0.42));g.rotate(-Math.PI/7);g.globalAlpha=.16;g.fillStyle="#D7263D";font(700,"",30);g.textAlign="center";g.fillText("WZÓR",0,10*k);g.restore()}
    g.restore();
    if(!P){g.lineWidth=Math.max(1,.25*k);g.strokeStyle="#D9CFE6";g.strokeRect(X(0)+g.lineWidth/2,Y(0)+g.lineWidth/2,W*k-g.lineWidth,H*k-g.lineWidth)}
  }
  function lblPrep(s,sty){
    return Promise.all([loadQr(),loadLblFonts()]).then(function(r){
      var P=sty==="fiolet",cats=catsOf(s).slice(0,4),DEEP="#2E0F52",GLOW="#5A1A96",GOLD="#FFC33D",ci=P?GOLD:GLOW;
      return Promise.all([lblIcon(catIc(cats[0]),DEEP,2.1),Promise.all(cats.map(function(c){return lblIcon(catIc(c),ci,1.8)})),
        Promise.all([LBL_IC.cal,LBL_IC.bell,LBL_IC.calok].map(function(x){return lblIcon(x,GLOW,1.9)})),lblIcon(LBL_IC.arrow,GOLD,2.2),lblIcon(LBL_IC.chat,GLOW,1.8),lblIcon(LBL_IC.calok,GLOW,1.8),lblIcon(LBL_IC.eye,DEEP,2)])
      .then(function(a){return{q:qrMakeH(r[0],s._qr||salonLink(s)),ic:{brand:a[0],cats:a[1],steps:a[2],arrow:a[3],chat:a[4],card:a[5],gift:a[6]}}});
    });
  }
  function qrMakeH(q,url){var c=q(0,"Q");c.addData(url);c.make();return c}
  function labelCanvas(s,sty,k){return lblPrep(s,sty).then(function(p){var cv=document.createElement("canvas");cv.width=Math.round(LBL_W*k);cv.height=Math.round(LBL_H*k);drawLabel(cv.getContext("2d"),0,0,k,s,sty,p.q,p.ic);return cv})}
  /* arkusz A4 z 4 etykietami (szerokie odstępy + znaczniki cięcia) */
  function sheetCanvas(s,sty){
    var k=300/25.4;
    return lblPrep(s,sty).then(function(p){
      var cv=document.createElement("canvas");cv.width=Math.round(210*k);cv.height=Math.round(297*k);var g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,cv.width,cv.height);
      var gx=(210-2*LBL_W)/3,gy=(297-2*LBL_H)/3;
      for(var i=0;i<4;i++){var x=gx+(i%2)*(LBL_W+gx),y=gy+Math.floor(i/2)*(LBL_H+gy);drawLabel(g,x*k,y*k,k,s,sty,p.q,p.ic);
        g.strokeStyle="#9a9a9a";g.lineWidth=.2*k;[[x,y],[x+LBL_W,y],[x,y+LBL_H],[x+LBL_W,y+LBL_H]].forEach(function(c){var dx=c[0]===x?-1:1,dy=c[1]===y?-1:1;g.beginPath();g.moveTo((c[0]+dx*1.5)*k,c[1]*k);g.lineTo((c[0]+dx*5)*k,c[1]*k);g.moveTo(c[0]*k,(c[1]+dy*1.5)*k);g.lineTo(c[0]*k,(c[1]+dy*5)*k);g.stroke()})}
      g.fillStyle="#9a9a9a";g.textAlign="center";g.font=(2.2*k)+"px LblSans,system-ui,sans-serif";g.fillText("Etykiety "+(s.name||"")+" · drukuj w skali 100% · tnij po znacznikach",105*k,293.5*k);
      return cv;
    });
  }
  /* prosty PDF z jednym obrazem JPEG na stronie A4 */
  function jpegPdf(b64,wpx,hpx){
    var bin=atob(b64),img=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
    var cs="q 595.28 0 0 841.89 0 0 cm /Im0 Do Q",enc=new TextEncoder(),parts=[],off=[],len=0;
    function add(x){var u=typeof x==="string"?enc.encode(x):x;parts.push(u);len+=u.length}
    add("%PDF-1.4\n%âã\n");
    var objs=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>",null,"<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream"];
    for(var n=0;n<objs.length;n++){off.push(len);if(objs[n]===null){add("4 0 obj\n<< /Type /XObject /Subtype /Image /Width "+wpx+" /Height "+hpx+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.length+" >>\nstream\n");add(img);add("\nendstream\nendobj\n")}else add((n+1)+" 0 obj\n"+objs[n]+"\nendobj\n")}
    var xref=len,x="xref\n0 6\n0000000000 65535 f \n";off.forEach(function(o){x+=("0000000000"+o).slice(-10)+" 00000 n \n"});add(x+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
    return new Blob(parts,{type:"application/pdf"});
  }
  function saveBlob(b,name){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
  function downloadLabel(s,kind,forceSty){
    if(!s||!s.slug){toast(tr("Ten salon nie ma jeszcze adresu (linku). Poproś go o zapisanie profilu."));return}var sty=forceSty||lblStyle(),nm="etykieta-qr-"+s.slug+"-"+(sty==="fiolet"?"fioletowa":"biala");
    toast(tr("Przygotowuję etykietę…"));
    (kind==="pdf"?sheetCanvas(s,sty):labelCanvas(s,sty,300/25.4)).then(function(cv){
      if(kind==="pdf"){var d=cv.toDataURL("image/jpeg",.92);saveBlob(jpegPdf(d.split(",")[1],cv.width,cv.height),nm+"-4-na-A4.pdf")}
      else cv.toBlob(function(b){if(!b){toast(tr("Nie udało się przygotować kodu QR."));return}saveBlob(b,nm+".png")},"image/png");
    }).catch(function(){toast(tr("Nie udało się przygotować kodu QR."))});
  }
  function paintLblPrev(s){
    var im=$("lblPrev");if(!im||!s||!s.slug)return;var sty=lblStyle();
    document.querySelectorAll("[data-lbl]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lbl")===sty?"true":"false")});
    labelCanvas(s,sty,4).then(function(cv){if(lblStyle()===sty)im.src=cv.toDataURL("image/png")}).catch(function(){im.hidden=true});
  }
  async function setVisibility(hidden){var pid=eid();
    var s=salons[pid];if(!s)return;
    try{
      await db.doc("salons/"+pid).update({hidden:hidden});
      salons[pid]=Object.assign({},s,{hidden:hidden});
      toast(hidden?tr("Zapisano: salon widoczny tylko przez Twój link."):tr("Zapisano: salon jest publiczny."));
    }catch(e){toast(tr("Nie udało się zapisać widoczności."))}
    var lc_=$("linkCard");if(lc_){lc_.innerHTML=linkCardHtml(salons[pid]);paintQrPrev(salons[pid])}
  }
  function actHtml(list,phone){
    if(adminActErr)return '<p class="note warn">'+tr("Dane o aktywności są niedostępne. Uruchom w Supabase plik supabase-przypomnienia.sql.")+'</p>';
    if(!list.length)return '<p class="empty">'+tr("Brak zatwierdzonych salonów.")+'</p>';
    var rows=list.slice().sort(function(a,b){return actDays(adminAct[b.id])-actDays(adminAct[a.id])||String(a.name).localeCompare(String(b.name),"pl")});
    var body=tr("Dzień dobry, tu Last Minute Radomsko. Przypominamy o dodaniu wolnych terminów w aplikacji – klienci szukają wizyt last minute. Wystarczy minuta: {0}",[appUrl()]);
    return rows.map(function(x){
      var r=adminAct[x.id]||{},d=actDays(r),stale=d>=3,dev=r.push_devices||0,cnt=r.reminder_count||0,p=(x.phone||"").trim();
      var free=allSlots().filter(function(y){return y.salonId===x.id&&!isTaken(y)&&!isPast(y)}).length;
      var last=r.last_slot_change?new Date(r.last_slot_change).toLocaleDateString(lc())+' ('+(d===0?tr("dziś"):d===1?tr("wczoraj"):tr("{0} dni temu",[d]))+')':'—';
      var note="";
      if(stale&&dev&&cnt>=3)note=tr("Automatyczne przypomnienia wstrzymane po 3 próbach. Zadzwoń albo wyślij SMS.");
      else if(stale&&!dev)note=tr("Ten salon nie dostaje przypomnień na telefon. Możesz wysłać SMS.");
      return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(x.name)+' '+(x.hidden?'<span class="pill">'+tr("ukryty")+'</span> ':'')+(stale?'<span class="pill booked">'+tr("bez zmian od {0} dni",[d])+'</span>':'<span class="pill free">'+tr("aktywny")+'</span>')+'</h3>'+
        '<div class="meta">'+tr("Ostatnia zmiana terminów:")+' '+last+' · '+tr("Wolne terminy w ofercie:")+' '+free+'</div>'+
        '<p style="margin:8px 0">'+tr("Przypomnienia na telefonie:")+' <b>'+(dev?tr("włączone ({0})",[dev]):tr("wyłączone"))+'</b>'+(cnt?' · '+tr("Wysłane przypomnienia: {0} z 3, ostatnie {1}.",[cnt,r.last_reminder_at?new Date(r.last_reminder_at).toLocaleDateString(lc()):"—"]):'')+'</p>'+
        '<p style="margin:0 0 8px">'+tr("Telefon:")+' '+phone(x)+'</p>'+
        (note?'<p class="hint" style="margin:0 0 8px">'+note+'</p>':'')+
        (p?'<div class="btn-row"><a class="btn'+(stale?'':' ghost')+' sm" href="'+esc(smsHref(p,body))+'">'+tr("Wyślij SMS")+'</a><a class="btn ghost sm" href="'+esc(telHref(p))+'">'+tr("Zadzwoń")+'</a></div>':'')+
        '</div>';
    }).join("");
  }
  /* ADMIN: statystyki (supabase-statystyki-klientow.sql) */
  var stat={data:null,t:0,busy:false,err:""};
  async function stLoad(force){
    if(!isAdmin||stat.busy||!window.FLM_ADMIN||!window.FLM_ADMIN.stats)return;
    if(!force&&stat.data&&Date.now()-stat.t<60000)return;
    stat.busy=true;
    try{stat.data=await window.FLM_ADMIN.stats();stat.err=""}catch(e){stat.err=tr("Nie udało się pobrać statystyk.")+(/admin_stats|function/i.test(String(e&&e.message))?' '+tr("Uruchom w Supabase plik supabase-statystyki-klientow.sql."):'')}
    if(window.FLM_ADMIN.ai){
      try{stat.ai=await window.FLM_ADMIN.ai()}catch(e){stat.ai=null}
      try{stat.aiOn=!!(window.FLM_AI&&(await window.FLM_AI({stan:1})).typ==="gotowe")}catch(e){stat.aiOn=null}
    }
    stat.t=Date.now();stat.busy=false;
    if(mode==="salon"&&sview==="adm-stat")keepFocus(render);
  }
  /* tryb asystenta: osobno dla panelu salonu i dla klientów */
  var AI_TRYBY=[["auto","Automat"],["mix","Automat + AI"],["ai","Najpierw AI"]],AI_OPIS={auto:"Bez AI. Nic nie trafia do Google.",mix:"AI pomaga tylko wtedy, gdy automat nie zrozumie.",ai:"AI czyta każde zdanie, a przy błędzie lub limicie działa automat."};
  function aiTrybHtml(t){
    if(!t)return "";
    return '<div class="card pad stcard"><h3>'+tr("Jak odpowiada Minutek")+'</h3>'+[["salony",tr("Salonom (panel)")],["klienci",tr("Klientom")]].map(function(w){
      return '<p style="margin:12px 0 6px;font-weight:600" id="ait-'+w[0]+'">'+w[1]+'</p><div class="seg aitryb" role="group" aria-labelledby="ait-'+w[0]+'">'+AI_TRYBY.map(function(x){return '<button type="button" data-aitryb="'+w[0]+'|'+x[0]+'" aria-pressed="'+(t[w[0]]===x[0])+'"'+(stat.aiBusy?' disabled':'')+'>'+tr(x[1])+'</button>'}).join("")+'</div><p class="meta" style="margin:6px 0 0">'+tr(AI_OPIS[t[w[0]]]||"")+'</p>'}).join("")+
      (stat.aiOn===false&&(t.salony!=="auto"||t.klienci!=="auto")?'<p class="note warn" style="margin-top:10px">'+tr("Brak klucza")+': '+tr("na razie wszędzie działa automat.")+'</p>':'')+'</div>';
  }
  async function aiTrybSet(v){
    var p=v.split("|"),t=stat.ai&&stat.ai.tryb;if(!t||stat.aiBusy||t[p[0]]===p[1])return;
    var n=Object.assign({},t);n[p[0]]=p[1];stat.aiBusy=true;keepFocus(render);
    try{stat.ai.tryb=await window.FLM_ADMIN.aiTryb(n.salony,n.klienci);toast(tr("Zapisano."))}catch(e){toast(tr("Nie udało się zapisać. Spróbuj ponownie."))}
    stat.aiBusy=false;keepFocus(render);
  }
  /* zużycie klucza AI asystenta: koszt liczony z tokenów według cennika Google dla gemini-3.1-flash-lite (USD za milion) */
  var AI_CENA=[0.25,1.5];
  function stAiHtml(){
    var a=stat.ai;if(!a)return "";
    var m=a.miesiac||{},r=a.razem||{},b=a.blad;
    function usd(x){var v=((x.tok_we||0)*AI_CENA[0]+(x.tok_wy||0)*AI_CENA[1])/1e6;return v>0&&v<0.01?"< 0,01 $":v.toLocaleString("pl-PL",{minimumFractionDigits:2,maximumFractionDigits:2})+" $"}
    function aiKafel(v,l){return '<div class="sttile"><b>'+v+'</b><span>'+l+'</span></div>'}
    function aiLiczba(v){return Number(v||0).toLocaleString(lc())}
    var sr=r.pytania?((r.tok_we||0)*AI_CENA[0]+(r.tok_wy||0)*AI_CENA[1])/1e6/r.pytania:0;
    var kod=b&&(b.kod===429?tr("skończyły się środki albo limit"):b.kod===400||b.kod===401||b.kod===403?tr("Google odrzuca klucz"):b.kod===404?tr("model AI jest niedostępny"):tr("chwilowy błąd Google"));
    return aiTrybHtml(a.tryb)+'<div class="card pad stcard"><h3>'+tr("Asystent AI: zużycie klucza")+'</h3>'+
      '<p style="margin:0 0 10px">'+(stat.aiOn?'<span class="pill free">'+tr("Klucz wpisany")+'</span>':stat.aiOn===false?'<span class="pill booked">'+tr("Brak klucza")+'</span>':'')+'</p>'+
      '<div class="stgrid">'+aiKafel(usd(m),tr("koszt w tym miesiącu"))+aiKafel(usd(r),tr("koszt od początku"))+aiKafel(aiLiczba(m.pytania),tr("pytania w tym miesiącu"))+aiKafel(aiLiczba(a.dzis),tr("pytania dziś"))+'</div>'+
      '<p class="meta" style="margin-top:8px">'+(sr?tr("5 $ wystarcza na ok.")+' '+aiLiczba(Math.floor(5/sr/100)*100||Math.floor(5/sr))+' '+tr("pytań")+'. ':'')+tr("Salony korzystające w 30 dni:")+' '+aiLiczba(a.salony)+'.</p>'+
      (b&&b.kiedy&&Date.now()-new Date(b.kiedy).getTime()<7*864e5?'<p class="note warn">'+tr("Ostatni błąd:")+' '+kod+' ('+new Date(b.kiedy).toLocaleString(lc(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+').</p>':'')+
      '<div class="btn-row"><a class="btn ghost sm" href="https://aistudio.google.com/billing" target="_blank" rel="noopener">'+tr("Ile zostało na koncie Google")+'</a></div></div>';
  }
  function stHtml(){
    stLoad();
    if(stat.err)return '<p class="note warn">'+esc(stat.err)+'</p>';
    var d=stat.data;if(!d)return '<p class="empty">'+tr("Wczytuję…")+'</p>';
    var c=d.clients||{},b=d.bookings||{},r=d.requests||{},s=d.salons||{};
    function n(v){return Number(v||0).toLocaleString(lc())}
    function tile(v,l){return '<div class="sttile"><b>'+n(v)+'</b><span>'+l+'</span></div>'}
    var pct=r.d30?Math.round(100*(r.offered_d30||0)/r.d30):0;
    var grp=["fryzjer","uroda","masaz","stomatolog"].map(function(g){return tile((r.by_grp||{})[g],esc(catName(g)))}).join("");
    var top=(r.top||[]).length?'<ol class="sttop">'+r.top.map(function(x){return '<li><span>'+esc(x.service)+' <span class="meta">· '+esc(catName(x.grp))+'</span></span><b>'+n(x.n)+'</b></li>'}).join("")+'</ol>':'<p class="meta">'+tr("Jeszcze nikt nie wysłał prośby.")+'</p>';
    return '<div class="card pad stcard"><h3>'+tr("Konta klientów")+'</h3><div class="stgrid">'+tile(c.total,tr("wszystkie konta"))+tile(c.d7,tr("nowe w 7 dni"))+tile(c.d30,tr("nowe w 30 dni"))+tile(c.push,tr("z powiadomieniami"))+'</div>'+(c.blocked?'<p class="meta">'+tr("Zablokowane konta:")+' '+n(c.blocked)+'</p>':'')+'</div>'+
      '<div class="card pad stcard"><h3>'+tr("Szukam terminu")+'</h3><div class="stgrid">'+tile(r.active,tr("aktywne teraz"))+tile(r.today,tr("wysłane dziś"))+tile(r.d7,tr("w 7 dni"))+tile(r.d30,tr("w 30 dni"))+'</div>'+
        '<p style="margin:10px 0 4px">'+tr("Z propozycją salonu (30 dni):")+' <b>'+n(r.offered_d30)+' / '+n(r.d30)+'</b>'+(r.d30?' ('+pct+'%)':'')+'</p>'+
        '<h4 style="margin:12px 0 6px">'+tr("Branże (30 dni)")+'</h4><div class="stgrid">'+grp+'</div>'+
        '<h4 style="margin:12px 0 6px">'+tr("Najczęściej szukane usługi (30 dni)")+'</h4>'+top+
        '<p class="meta" style="margin-top:8px">'+tr("Od początku:")+' '+n(r.all)+' '+tr("próśb")+'.</p></div>'+
      '<div class="card pad stcard"><h3>'+tr("Rezerwacje i salony")+'</h3><div class="stgrid">'+tile(b.d30,tr("rezerwacje w 30 dni"))+tile(b.confirmed,tr("potwierdzone teraz"))+tile(s.approved,tr("zatwierdzone salony"))+tile(s.push,tr("salony z powiadomieniami"))+'</div></div>'+
      stAiHtml()+
      '<p class="meta">'+tr("Stan na:")+' '+new Date(stat.t).toLocaleTimeString(lc(),{hour:"2-digit",minute:"2-digit"})+'</p>';
  }
  function renderAdmin(v){
    var L=adminLists(),nrep=L.nrep;
    function phone(x){var p=(x.phone||"").trim();return p?'<a class="phone" href="'+esc(telHref(p))+'">'+esc(p)+'</a>':'<b style="color:var(--danger)">'+tr("brak numeru telefonu")+'</b>'}
    function dt(t){return t?new Date(t).toLocaleDateString(lc()):"—"}
    var titles={"adm-pend":[tr("Czekają na zatwierdzenie"),tr("Zatwierdzaj po telefonie kontrolnym.")],
      "adm-req":[tr("Zgłoszenia od klientów"),tr("Salony zgłoszone przez klientów.")],
      "adm-msg":[tr("Wiadomości"),tr("Wiadomości od zalogowanych salonów i klientów. Przy każdej widać, czy pisze salon, czy klient.")],
      "adm-rep":[tr("Zgłoszenia nadużyć"),tr("Salony zgłoszone jako nieprawdziwe.")],
      "adm-ok":[tr("Zatwierdzone salony"),tr("Salony widoczne dla klientów.")],
      "adm-draft":[tr("Szkice salonów"),tr("Przygotuj profil salonu przed wizytą: dane, opis, cennik, zdjęcia, podgląd i etykieta WZÓR.")],
      "adm-ann":[tr("Komunikaty"),tr("Wiadomość do wszystkich, do salonów wybranych branż, do klientów (także bez konta) albo do jednego salonu lub klienta.")],
      "adm-act":[tr("Aktywność salonów"),tr("Kiedy salony ostatnio zmieniały terminy. Salonom bez przypomnień na telefonie możesz wysłać SMS.")],
      "adm-stat":[tr("Statystyki"),tr("Konta klientów, rezerwacje i „Szukam terminu”. Same liczby, bez danych klientów.")]};
    var ttl=titles[sview]||titles["adm-pend"];
    var h='<div class="btn-row" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">'+ttl[0]+'</h2><button class="btn ghost sm" type="button" id="aref">'+tr("Odśwież")+'</button></div><p class="sub">'+ttl[1]+'</p>';
    if(dr.list===null&&window.FLM_DRAFTS)drLoad();
    if(sview==="adm-stat"){
      h+=stHtml();
    }else if(sview==="adm-draft"){
      h+=drAdmHtml();
    }else if(sview==="adm-ann"){
      h+=annAdmHtml();
    }else if(sview==="adm-msg"){
      h+=admMsgHtml()+(adm.sel?'':apwClientHtml());
    }else if(sview==="adm-req"){
      h+=adminReq.length?adminReq.map(function(x){
        var p=(x.phone||"").trim();
        return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(x.salon_name)+'</h3><div class="meta">'+esc(x.address||tr("brak adresu"))+' · '+tr("zgłoszono")+' '+dt(x.created_at)+'</div>'+
          (p?'<p style="margin:8px 0">'+tr("Telefon:")+' <a class="phone" href="'+esc(telHref(p))+'">'+esc(p)+'</a></p>':'')+
          (x.note?'<p class="desc" style="-webkit-line-clamp:unset;display:block">'+esc(x.note)+'</p>':'')+
          '<div class="btn-row" style="margin-top:8px">'+(p?'<a class="btn ghost sm" href="'+esc(telHref(p))+'">'+tr("Zadzwoń")+'</a>':'')+'<button class="btn sm" type="button" data-areqok="'+esc(x.id)+'">'+tr("Zatwierdzone")+'</button><button class="btn danger sm" type="button" data-areqno="'+esc(x.id)+'">'+tr("Odrzucone")+'</button></div></div>';
      }).join(""):'<p class="empty">'+tr("Brak nowych zgłoszeń od klientów.")+'</p>';
    }else if(sview==="adm-rep"){
      h+=L.rep.length?L.rep.map(function(x){
        return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(x.name)+' <span class="pill booked">'+tr("Zgłoszenia:")+' '+nrep(x)+'</span></h3><div class="meta">'+esc(x.address?withCity(x.address):tr("brak adresu"))+' · '+(x.approved===false?tr("niezatwierdzony"):tr("zatwierdzony"))+(x.hidden?' · '+tr("ukryty"):'')+'</div>'+
          '<p style="margin:8px 0">'+tr("Telefon:")+' '+phone(x)+'</p>'+adminPhotos(x)+
          '<div class="btn-row">'+((x.phone||"").trim()?'<a class="btn ghost sm" href="'+esc(telHref(x.phone))+'">'+tr("Zadzwoń")+'</a>':'')+'<button class="btn danger sm" type="button" data-ahold="'+esc(x.id)+'">'+tr("Wstrzymaj")+'</button><button class="btn ghost sm" type="button" data-aclr="'+esc(x.id)+'">'+tr("Wyczyść zgłoszenia")+'</button></div></div>';
      }).join(""):'<p class="empty">'+tr("Brak zgłoszeń nadużyć.")+'</p>';
    }else if(sview==="adm-act"){
      h+=actHtml(L.ok,phone);
    }else if(sview==="adm-ok"){
      if(L.ok.length)h+='<div class="card pad actpick"><label class="f" for="actSel">'+ic(IC2_CAL)+tr("Dodaj termin za salon")+tipB(tr("Salon przysyła Ci SMS-a z wolnym terminem, a Ty wpisujesz go tutaj. Klienci widzą termin i dzwonią prosto do salonu."))+'</label><div class="btn-row"><select id="actSel">'+L.ok.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>'}).join("")+'</select><button class="btn sm" type="button" data-actgo="1">'+tr("Dalej")+'</button></div></div>';
      h+=L.ok.length?L.ok.map(function(x){
        var n=nrep(x);
        return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(x.name)+(x.hidden?' <span class="pill booked">'+tr("ukryty")+'</span>':'')+'</h3><div class="meta">'+esc(x.address?withCity(x.address):tr("brak adresu"))+' · '+tr("terminów:")+' '+slotCount(x.id)+'</div>'+
          '<div class="btn-row" style="margin:8px 0 4px"><button class="btn sm" type="button" data-actfor="'+esc(x.id)+'">'+ic(IC2_CAL)+tr("Dodaj termin za salon")+'</button><button class="btn ghost sm" type="button" data-actprof="'+esc(x.id)+'">'+ic(IC2_STORE2)+tr("Ustawienia salonu")+'</button><button class="btn ghost sm" type="button" data-qladm="'+esc(x.id)+'">'+ic(IC2_BOLT)+tr("Szybki link")+'</button>'+tipB(tr("Tworzy link do dodawania terminów bez logowania i pozwala wysłać go salonowi SMS-em. Poprzedni link salonu przestaje działać."))+'</div>'+admQlHtml(x)+
          '<p style="margin:8px 0">'+tr("Telefon:")+' '+phone(x)+(n?' · <span class="pill booked">'+tr("Zgłoszenia:")+' '+n+'</span>':'')+'</p>'+adminPhotos(x)+
          '<table style="border-collapse:collapse;margin:2px 0 10px;font-size:14px"><tr><td style="padding:3px 10px 3px 0;white-space:nowrap">'+tr("Widoczność dla klientów:")+'</td><td style="padding:3px 0"><span class="pill '+(x.hidden?'booked':'free')+'" style="white-space:normal;height:auto;line-height:1.4;padding:3px 9px">'+(x.hidden?tr("UKRYTY – tylko przez link / QR"):tr("PUBLICZNY – widzą go wszyscy"))+'</span></td></tr>'+
          '<tr><td style="padding:3px 10px 3px 0;white-space:nowrap">'+tr("Zgoda na ukrycie:")+'</td><td style="padding:3px 0"><span class="pill'+(x.hideAllowed?' booked':'')+'" style="white-space:normal;height:auto;line-height:1.4;padding:3px 9px'+(x.hideAllowed?'':';background:rgba(127,127,127,.14);color:inherit')+'">'+(x.hideAllowed?tr("NADANA – salon może sam wybrać"):tr("BRAK – salon nie może się ukryć"))+'</span></td></tr>'+
          '<tr><td style="padding:3px 10px 3px 0;white-space:nowrap">'+tr("SMS-y od klientów:")+'</td><td style="padding:3px 0"><span class="pill '+(x.smsOff?'booked':'free')+'" style="white-space:normal;height:auto;line-height:1.4;padding:3px 9px">'+(x.smsOff?tr("WYŁĄCZONE – tylko telefon"):tr("WŁĄCZONE"))+'</span></td></tr></table>'+
          '<div class="btn-row admlbl"><span class="meta">'+tr("Etykieta QR do druku:")+'</span><button class="btn ghost sm" type="button" data-albl="'+esc(x.id)+'" data-sty="biale">'+tr("PDF biała")+'</button><button class="btn ghost sm" type="button" data-albl="'+esc(x.id)+'" data-sty="fiolet">'+tr("PDF fioletowa")+'</button></div>'+
          '<div class="btn-row"><button class="btn ghost sm" type="button" data-ahide="'+esc(x.id)+'">'+(x.hideAllowed?tr("Odbierz zgodę na ukrycie"):tr("Nadaj zgodę na ukrycie"))+'</button><button class="btn ghost sm" type="button" data-asms="'+esc(x.id)+'">'+(x.smsOff?tr("Włącz SMS-y"):tr("Wyłącz SMS-y"))+'</button><button class="btn danger sm" type="button" data-ahold="'+esc(x.id)+'">'+tr("Wstrzymaj")+'</button></div>'+apwSalonHtml(x)+'</div>';
      }).join(""):'<p class="empty">'+tr("Brak zatwierdzonych salonów.")+'</p>';
    }else{
      h+=L.pend.length?L.pend.map(function(x){
        var hasP=!!(x.phone||"").trim();
        return '<div class="card pad" style="margin-bottom:10px"><h3>'+esc(x.name)+'</h3><div class="meta">'+esc(x.address?withCity(x.address):tr("brak adresu"))+' · '+tr("założono")+' '+dt(x.createdAt)+' · '+tr("terminów:")+' '+slotCount(x.id)+'</div>'+
          '<p style="margin:8px 0">'+tr("Telefon:")+' '+phone(x)+'</p>'+adminPhotos(x)+
          '<div class="btn-row">'+(hasP?'<a class="btn ghost sm" href="'+esc(telHref(x.phone))+'">'+tr("Zadzwoń")+'</a>':'')+'<button class="btn sm" type="button" data-aok="'+esc(x.id)+'"'+(hasP?'':' disabled')+'>'+tr("Zatwierdź")+'</button><button class="btn danger sm" type="button" data-arej="'+esc(x.id)+'">'+tr("Odrzuć")+'</button></div>'+
          '<p class="hint">'+(hasP?tr("Najpierw zadzwoń i potwierdź salon."):tr("Bez numeru nie da się zweryfikować."))+'</p>'+drMoveHtml(x)+'<div class="btn-row admlbl"><span class="meta">'+tr("Etykieta QR do druku:")+'</span><button class="btn ghost sm" type="button" data-albl="'+esc(x.id)+'" data-sty="biale">'+tr("PDF biała")+'</button><button class="btn ghost sm" type="button" data-albl="'+esc(x.id)+'" data-sty="fiolet">'+tr("PDF fioletowa")+'</button></div>'+apwSalonHtml(x)+'</div>';
      }).join(""):'<p class="empty">'+tr("Brak salonów do zatwierdzenia.")+'</p>';
    }
    v.innerHTML=h;
  }
  async function setApproved(id,val){
    if(!isAdmin)return;
    try{
      await db.doc("salons/"+id).update({approved:val});
      if(salons[id])salons[id]=Object.assign({},salons[id],{approved:val});
      toast(val?tr("Salon zatwierdzony. Klienci już go widzą."):tr("Salon wstrzymany. Klienci go nie widzą."));render();
    }catch(e){toast(errMsg(e))}
  }
  async function setHideAllowed(id,val){
    if(!isAdmin)return;
    try{
      await db.doc("salons/"+id).update({hideAllowed:val});
      if(salons[id])salons[id]=Object.assign({},salons[id],val?{hideAllowed:true}:{hideAllowed:false,hidden:false});
      toast(val?tr("Zgoda nadana. Salon może teraz wybrać „Tylko dla moich klientów” w swoim profilu."):tr("Zgoda cofnięta. Salon jest publiczny."));render();
    }catch(e){toast(errMsg(e))}
  }
  async function setSmsOff(id,val){
    if(!isAdmin)return;
    try{
      await db.doc("salons/"+id).update({smsOff:val});
      if(salons[id])salons[id]=Object.assign({},salons[id],{smsOff:val});
      toast(val?tr("SMS-y wyłączone. Klienci widzą przy tym salonie tylko „Zadzwoń”."):tr("SMS-y włączone. Klienci znowu widzą przycisk „SMS”."));render();
    }catch(e){toast(/sms_off/.test(String(e&&e.message||""))?tr("Najpierw uruchom w Supabase plik supabase-sms-wylacznik.sql."):errMsg(e))}
  }
  async function rejectSalon(id){
    if(!isAdmin)return;
    try{
      await db.doc("salons/"+id).delete();
      delete salons[id];
      toast(tr("Salon odrzucony i usunięty z listy."));render();
    }catch(e){toast(errMsg(e))}
  }
  async function clearReports(id){
    try{await window.FLM_ADMIN.clearReports(id);delete adminReports[id];toast(tr("Zgłoszenia wyczyszczone."));render()}catch(e){toast(errMsg(e))}
  }
  async function reportSalon(id){
    if(reported[id]){toast(tr("Ten salon został już przez Ciebie zgłoszony."));return}
    if(!window.confirm(tr("Zgłosić ten salon administratorowi (np. gdy to nie jest jego salon albo dane są nieprawdziwe)?")))return;
    try{await window.FLM_STATS.report(id);reported[id]=true;toast(tr("Dziękujemy. Zgłoszenie trafi do administratora."))}
    catch(e){toast(tr("Nie udało się wysłać zgłoszenia. Spróbuj później."))}
  }
  /* --- hasło: „Zmień hasło” dla zalogowanych i hasło tymczasowe od administratora --- */
  var pw={open:false,temp:false,done:false,checked:""};
  var apw={key:"",pw:"",who:"",busy:""};
  function pwPaint(){
    var el=$("pwSheet");
    if(!pw.open){if(el){el.remove();if(!$("bkSheet"))document.body.classList.remove("bk-open")}return}
    if(!el){el=document.createElement("div");el.id="pwSheet";el.className="bksheet";document.body.appendChild(el);document.body.classList.add("bk-open")}
    var body=pw.done?'<p><b>'+tr("Hasło zmienione.")+'</b> '+tr("Od teraz loguj się nowym hasłem.")+'</p><div class="btn-row"><button class="btn" type="button" data-pwclose="1">'+tr("Zamknij")+'</button></div>':
      (pw.temp?'<p class="note">'+tr("Zalogowano hasłem tymczasowym od administratora. Ustaw teraz własne hasło.")+'</p>':'')+
      '<form id="pwForm" novalidate>'+
      '<div class="field"><label class="f" for="pw1">'+tr("Nowe hasło")+'</label><span class="pw"><input id="pw1" type="password" autocomplete="new-password" maxlength="72"><button type="button" class="pwb" data-pw="pw1" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>'+
      '<div class="field"><label class="f" for="pw2">'+tr("Powtórz nowe hasło")+'</label><span class="pw"><input id="pw2" type="password" autocomplete="new-password" maxlength="72"><button type="button" class="pwb" data-pw="pw2" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>'+
      '<p class="err" id="pwErr" role="alert" hidden></p>'+
      '<div class="btn-row"><button class="btn" type="submit" id="pwSave">'+tr("Zapisz hasło")+'</button><button class="btn ghost" type="button" data-pwclose="1">'+(pw.temp?tr("Później"):tr("Anuluj"))+'</button></div>'+
      '<p class="hint">'+tr("Co najmniej 6 znaków (lepiej 8 lub więcej). Zapamiętaj je albo zapisz w menedżerze haseł.")+'</p></form>';
    el.innerHTML='<div class="bkback" data-pwclose="1"></div><div class="bkbox card pad" role="dialog" aria-modal="true" aria-labelledby="pwTitle"><div class="bktop"><h2 id="pwTitle">'+(pw.temp?tr("Ustaw własne hasło"):tr("Zmień hasło"))+'</h2><button class="bkx" type="button" data-pwclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+body+'</div>';
    var f=el.querySelector("#pw1")||el.querySelector(".btn[data-pwclose]");if(f)try{f.focus()}catch(e){}
  }
  function pwOpen(temp){pw.open=true;pw.temp=!!temp;pw.done=false;pwPaint()}
  function pwClose(){pw.open=false;pwPaint()}
  async function pwSubmit(){
    var a=$("pw1").value,b=$("pw2").value,e=$("pwErr"),btn=$("pwSave");
    function bad(m){e.textContent=m;e.hidden=false}
    if(a.length<6)return bad(tr("Hasło musi mieć co najmniej 6 znaków."));
    if(a!==b)return bad(tr("Hasła nie są takie same."));
    btn.disabled=true;e.hidden=true;
    try{await window.FLM_PW.change(a);pw.done=true;pw.temp=false;pwPaint()}
    catch(x){
      btn.disabled=false;var m=String(x&&x.message||"").toLowerCase();
      bad(m.indexOf("different")>=0||m.indexOf("same")>=0?tr("Nowe hasło musi być inne niż obecne."):
        m.indexOf("reauth")>=0||m.indexOf("nonce")>=0||m.indexOf("session")>=0?tr("Ze względów bezpieczeństwa wyloguj się, zaloguj ponownie i wtedy zmień hasło."):
        m.indexOf("password")>=0||m.indexOf("weak")>=0?tr("Hasło jest za słabe. Użyj dłuższego hasła."):errMsg(x));
    }
  }
  async function pwCheck(){
    if(!window.FLM_PW||!window.FLM_AUTH)return;
    try{
      var u=await window.FLM_AUTH.current();if(!u||pw.checked===u.id)return;pw.checked=u.id;
      if(await window.FLM_PW.isTemp())pwOpen(true);
    }catch(e){}
  }
  function pwLinkHtml(){return '<button class="btn ghost sm" type="button" data-pwopen="1">'+tr("Zmień hasło")+'</button>'}
  function forgotHtml(who){
    return '<details class="hint forgot"><summary>'+tr("Nie pamiętam hasła")+'</summary><p class="hint">'+(who==="salon"?tr("Napisz do nas i podaj nazwę salonu (oraz login, jeśli go pamiętasz). Oddzwonimy na numer z profilu salonu i nadamy nowe hasło:"):tr("Napisz do nas i podaj pseudonim oraz salon i dzień ostatniej rezerwacji – po tym rozpoznamy Twoje konto i nadamy nowe hasło:"))+
      (CT_MAIL?' <a href="mailto:'+esc(CT_MAIL)+'">'+esc(CT_MAIL)+'</a>':'')+'</p></details>';
  }
  /* administrator: przycisk przy salonie i okienko dla klienta */
  function apwResHtml(key){
    if(apw.key!==key||!apw.pw)return '';
    return '<div class="pwres" role="status"><p>'+tr("Nowe hasło dla")+' <b>'+esc(apw.who)+'</b>:</p><p class="pwcode"><code>'+esc(apw.pw)+'</code><button class="btn ghost sm" type="button" data-apwcopy="1">'+tr("Kopiuj")+'</button></p>'+
      '<p class="hint">'+tr("Podaj je przez telefon. Pokazuje się tylko teraz – po odświeżeniu zniknie. Stare hasło już nie działa, a konto zostało wylogowane na wszystkich urządzeniach. Po zalogowaniu aplikacja poprosi o ustawienie własnego hasła.")+'</p></div>';
  }
  function apwSalonHtml(x){
    return '<div class="btn-row admpw"><button class="btn ghost sm" type="button" data-apw="'+esc(x.id)+'"'+(apw.busy===x.id?' disabled':'')+'>'+tr("Nadaj nowe hasło")+'</button></div>'+apwResHtml(x.id);
  }
  function apwClientHtml(){
    return '<div class="card pad apwcli"><h3>'+tr("Klient zapomniał hasła")+'</h3><p class="sub">'+tr("Wpisz pseudonim klienta. Najpierw upewnij się, że to ta osoba, np. zapytaj o salon i dzień ostatniej rezerwacji.")+'</p>'+
      '<div class="btn-row"><input id="apwNick" type="text" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="'+tr("pseudonim")+'" aria-label="'+tr("Pseudonim klienta")+'"><button class="btn sm" type="button" id="apwCli"'+(apw.busy==="nick"?' disabled':'')+'>'+tr("Nadaj nowe hasło")+'</button></div>'+apwResHtml("nick")+'</div>';
  }
  async function apwRun(o,key,label){
    if(!isAdmin||!window.FLM_PW)return;
    if(!window.confirm(tr("Nadać nowe hasło dla:")+" "+label+"?\n\n"+tr("Stare hasło przestanie działać, a konto zostanie wylogowane na wszystkich urządzeniach.")+(o.salon?"\n"+tr("Zrób to dopiero po rozmowie na numer telefonu z profilu salonu."):"")))return;
    apw={key:key,pw:"",who:"",busy:key};render();
    try{var r=await window.FLM_PW.adminTemp(o);apw={key:key,pw:String(r&&r.password||""),who:String(r&&r.who||label),busy:""}}
    catch(e){apw.busy="";var m=String(e&&e.message||"");toast(m.indexOf("pw_not_found")>=0?tr("Nie znaleziono takiego konta."):m.indexOf("pw_admin_account")>=0?tr("To konto administratora – jego hasła nie zmienia się tutaj."):errMsg(e))}
    render();
  }
  document.addEventListener("click",function(e){
    var t=e.target;if(!t.closest)return;
    if(t.closest("[data-pwopen]")){pwOpen(false);return}
    if(t.closest("[data-pwclose]")){pwClose();return}
    var a=t.closest("[data-apw]");if(a){var s=salons[a.dataset.apw];apwRun({salon:a.dataset.apw},a.dataset.apw,s?s.name:"salon");return}
    if(t.closest("#apwCli")){var n=($("apwNick")||{}).value||"";n=n.trim();if(n.length<3){toast(tr("Wpisz pseudonim klienta."));return}apwRun({nick:n},"nick",n);return}
    if(t.closest("[data-apwcopy]")){try{navigator.clipboard.writeText(apw.pw).then(function(){toast(tr("Skopiowano."))})}catch(x){}return}
  });
  document.addEventListener("submit",function(e){if(e.target&&e.target.id==="pwForm"){e.preventDefault();pwSubmit()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&pw.open)pwClose();if(e.key==="Enter"&&e.target&&e.target.id==="apwNick"){e.preventDefault();var b=$("apwCli");if(b)b.click()}});
  setTimeout(pwCheck,2500);
  /* krótki film dla salonów obok logowania: odtwarza się dopiero po dotknięciu (z dźwiękiem) */
  /* --- strona „Dla salonów” (niezalogowany): korzyści, kroki, FAQ, formularz na dole --- */
  function slT(p,e){return LANG==="en"?e:p}
  /* licznik „ile osób szukało terminu” (public_request_counts, same liczby) */
  var pubCnt=null,pubCntT=0,pubCntBusy=false;
  async function loadPubCnt(){
    if(pubCntBusy||(pubCnt&&Date.now()-pubCntT<600000)||!window.FLM_BOOK||!window.FLM_BOOK.publicCounts)return;
    pubCntBusy=true;var had=!!pubCnt;
    try{pubCnt=await window.FLM_BOOK.publicCounts()}catch(e){pubCnt={d7:0}}
    pubCntT=Date.now();pubCntBusy=false;
    if(!had&&pubCnt&&mode==="salon"&&!curId)keepFocus(render);
  }
  function slDemandHtml(){
    loadPubCnt();
    if(!pubCnt||!(pubCnt.d7>=3))return "";
    var g=pubCnt.by_grp||{},parts=["fryzjer","uroda","masaz","stomatolog"].filter(function(k){return g[k]}).map(function(k){return esc(catName(k))+': '+g[k]});
    return '<p class="sl-demand"><b>'+slT(pubCnt.d7+" osób",pubCnt.d7+" people")+'</b> '+slT("szukało w ostatnich 7 dniach terminu przez aplikację","looked for an appointment in the app in the last 7 days")+(parts.length?' ('+parts.join(", ")+')':'')+'. '+slT("Po rejestracji zobaczysz ich prośby i zaproponujesz godzinę.","After signing up you will see their requests and can suggest a time.")+'</p>';
  }
  /* kafelek „Klienci w aplikacji”: liczby dopiero od 10 kont i 5 próśb w 30 dni, inaczej sam opis */
  function slBaseHtml(){
    var c=pubCnt||{},show=c.clients>=10&&c.d30>=5,h='<article class="sl-base card"><h4>'+slIc("users")+slT("Klienci, którzy szukają Twojej usługi","Clients looking for your service")+'</h4>';
    if(show){
      var g=c.by_grp30||{},parts=["fryzjer","uroda","masaz","stomatolog"].filter(function(k){return g[k]}).map(function(k){return esc(catName(k))+' <b>'+g[k]+'</b>'});
      h+='<div class="sl-stats"><div><b>'+c.clients+'</b><span>'+slT("klientów z kontem w aplikacji","clients with an account")+'</span></div><div><b>'+c.d30+'</b><span>'+slT("próśb o termin w ostatnich 30 dniach","appointment requests in the last 30 days")+'</span></div>'+
        (c.urgent30>0?'<div><b>'+c.urgent30+'</b><span>'+slT("w tym pilnych (dziś lub jutro)","of them urgent (today or tomorrow)")+'</span></div>':'')+'</div>'+
        (parts.length?'<p class="sl-grps">'+parts.join(" · ")+'</p>':'');
    }else h+='<p>'+slT("Klienci piszą, czego szukają: pilnie, na dzień albo elastycznie.","Clients say what they need: urgently, on a given day or flexibly.")+'</p>';
    return h+'<p>'+slT("Prośby zobaczysz w zakładce „Klienci szukają” – bez danych klientów.","You'll see requests in the “Clients looking” tab – no client details.")+'</p></article>';
  }
  var SL_IC={
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
    chair:'<path d="M7 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6"/><path d="M5 11h14v4H5z"/><path d="M7 15v5M17 15v5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
    chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
  };
  function slIc(k){return '<svg class="sl-ic" viewBox="0 0 24 24" aria-hidden="true">'+SL_IC[k]+'</svg>'}
  function slCta(){return '<div class="sl-cta"><button class="btn" type="button" data-slgo="register">'+slT("Załóż konto za darmo","Create a free account")+'</button></div>'}
  function slLandHtml(){
    var ben=[
      ["chair",slT("Puste okienko zamienia się w zarobek","An empty slot turns into income"),slT("Wpisz wolne okienko – ktoś z okolicy weźmie je jeszcze dziś.","Add a free slot – someone nearby can take it today."),"sl-lista.jpg?v=3",slT("Lista wolnych terminów widziana przez klienta","The list of free slots as clients see it")],
      ["clock",slT("30 sekund i gotowe","Done in 30 seconds"),slT("Usługa z ceną albo „wolne godziny”, do 14 dni naprzód.","A service with a price or “free hours”, up to 14 days ahead."),"sl-dodaj.jpg?v=3",slT("Formularz dodawania terminu","The add-slot form")],
      ["bell",slT("Klienci dostają powiadomienie","Clients get a notification"),slT("Obserwujący dostają powiadomienie w ok. minutę (8–21).","Followers get a notification in about a minute (8–21)."),"",""],
      ["qr",slT("Twoi klienci zostają u Ciebie","Your clients stay with you"),slT("Etykieta QR przy kasie – telefon klienta zapamięta Twój salon.","A QR label at the till – the client's phone remembers your salon."),"sl-etykieta.jpg",slT("Etykieta z kodem QR do druku","Printable QR label")],
      ["chat",slT("Rozmowa bez wymiany numerów","Chat without sharing numbers"),slT("Czat przy każdej rezerwacji – możesz też dyktować.","A chat with every booking – you can also dictate."),"sl-czat.jpg?v=3",slT("Czat z klientem z przyciskiem mikrofonu","Client chat with the microphone button")],
      ["chart",slT("Widzisz, że to działa","You can see it works"),slT("Wyświetlenia oraz kliknięcia „Zadzwoń” i „SMS”: dziś, 7 i 30 dni.","Views and “Call” and “SMS” taps: today, 7 and 30 days."),"sl-statystyki.jpg?v=3",slT("Statystyki kontaktu od klientów","Client contact statistics")]
    ];
    var steps=[
      [slT("Załóż konto","Create an account"),slT("Wystarczy nazwa salonu, login i hasło – bez e-maila.","Salon name, login and password – no e-mail needed.")],
      [slT("Uzupełnij profil","Complete your profile"),slT("Aplikacja prowadzi krok po kroku. Zatwierdzamy salon po krótkim telefonie.","The app guides you step by step. We approve the salon after a short phone call.")],
      [slT("Dodaj pierwszy termin","Add your first slot"),slT("I wydrukuj etykietę z kodem QR na ladę.","And print the QR label for your counter.")]
    ];
    var fn=[
      [slT("Wolne terminy","Free slots"),slT("usługa z ceną albo „wolne godziny”","a service with a price or “free hours”")],
      [slT("Kalendarz na 14 dni","14-day calendar"),slT("planujesz z wyprzedzeniem","plan ahead")],
      [slT("Dni wolne","Days off"),slT("nikt nie dzwoni, gdy salon jest zamknięty","nobody calls when you are closed")],
      [slT("Powiadomienia dla klientów","Client notifications"),slT("informacja o wolnym miejscu dociera sama","news of a free slot travels by itself")],
      [slT("Kod QR i etykieta do druku","QR code and printable label"),slT("PDF 4 na A4, biała albo fioletowa","PDF 4 per A4, white or purple")],
      [slT("„Tylko dla moich klientów”","“Only my clients”"),slT("salon ukryty na wspólnej liście, włączamy na prośbę","salon hidden from the shared list, on request")],
      [slT("Rezerwacje z potwierdzeniem (opcjonalnie)","Bookings with confirmation (optional)"),slT("klient prosi o termin, Ty potwierdzasz","the client asks, you confirm")],
      [slT("Czat przy rezerwacji","Booking chat"),slT("bez wymiany numerów, z dyktowaniem","no number sharing, with dictation")],
      [slT("„Przyjmuję od ręki”","“Walk-ins welcome”"),slT("widoczny w dni otwarcia, nawet bez terminów","visible on open days, even without slots")],
      [slT("Wizytówka salonu","Salon profile"),slT("opis, adres, mapa, godziny, cennik, zdjęcia","description, address, map, hours, prices, photos")],
      [slT("Statystyki","Statistics"),slT("wyświetlenia oraz kliknięcia „Zadzwoń” i „SMS”","views and “Call” and “SMS” taps")],
      [slT("Działa w przeglądarce","Works in the browser"),slT("telefon i komputer, bez sklepu z aplikacjami","phone and computer, no app store")],
      [slT("Za darmo","Free"),slT("bez prowizji, abonamentu, umów i reklam","no commission, subscription, contract or ads")],
      [slT("Płatność w salonie","Payment in the salon"),slT("aplikacja nie pośredniczy w pieniądzach","the app never handles money")],
      [slT("Działa obok Booksy i zapisów telefonicznych","Works alongside Booksy and phone bookings"),slT("służy do zapełniania okienek last minute","for filling last-minute gaps")]
    ];
    var sec=[
      [slT("Prawdziwe salony.","Real salons."),slT("Każde konto zatwierdzamy po telefonie kontrolnym.","Every account is approved after a verification call.")],
      [slT("Minimum danych.","Minimal data."),slT("Klienci używają pseudonimów, a w aplikacji nie ma płatności.","Clients use nicknames and there are no payments in the app.")],
      [slT("Ochrona przed botami.","Bot protection."),slT("Logowanie i zakładanie kont chroni Cloudflare Turnstile.","Sign-in and sign-up are protected by Cloudflare Turnstile.")],
      [slT("Dbamy o zabezpieczenia.","We look after security."),slT("Regularnie sprawdzamy aplikację i od razu poprawiamy znalezione błędy.","We check the app regularly and fix issues right away.")],
      [slT("Twoje dane, Twoja decyzja.","Your data, your choice."),slT("Na Twoją prośbę usuniemy konto razem z danymi salonu.","On request we delete the account together with the salon's data.")]
    ];
    var faq=[
      [slT("Ile to kosztuje?","How much does it cost?"),slT("Nic. Nie ma prowizji od wizyt, abonamentu, umów ani reklam.","Nothing. No commission, subscription, contract or ads.")],
      [slT("Czy muszę coś instalować?","Do I need to install anything?"),slT("Nie. Aplikacja działa w przeglądarce telefonu i komputera. Możesz dodać skrót na ekran główny i otwierać ją jak zwykłą aplikację.","No. It works in the phone or computer browser. You can add a home-screen shortcut and open it like a normal app.")],
      [slT("Nie mam czasu na kolejną aplikację.","I have no time for another app."),slT("Dodanie terminu trwa około 30 sekund. Jeśli przyjmujesz od ręki, możesz tylko uzupełnić godziny otwarcia i zaznaczyć „Przyjmuję od ręki”.","Adding a slot takes about 30 seconds. If you take walk-ins, just fill in your opening hours and tick “Walk-ins welcome”.")],
      [slT("Mam już Booksy albo zapisy przez telefon.","I already use Booksy or phone bookings."),slT("Aplikacja nie zastępuje grafiku. Służy do szybkiego zapełniania okienek last minute i działa obok innych systemów.","The app does not replace your schedule. It fills last-minute gaps and works alongside other systems.")],
      [slT("Czy moi klienci nie trafią do konkurencji?","Won't my clients go to competitors?"),slT("Na Twoją prośbę włączymy tryb „Tylko dla moich klientów”. Wtedy Twoje terminy widzą wyłącznie osoby, które zeskanowały Twój kod QR.","On request we turn on “Only my clients”. Then only people who scanned your QR code see your slots.")],
      [slT("Jak klient umawia wizytę?","How does a client book?"),slT("Dzwoni albo pisze SMS jednym kliknięciem. Jeśli włączysz rezerwacje, prosi o termin w aplikacji, a Ty potwierdzasz. Płaci w salonie, jak zawsze.","They call or text with one tap. If you turn on bookings, they request the slot in the app and you confirm. They pay in the salon as always.")],
      [slT("Ile salonów już korzysta?","How many salons use it?"),slT("Aplikacja dopiero startuje w Radomsku. Pierwsze salony są najbardziej widoczne.","The app is just starting in Radomsko. The first salons are the most visible.")],
      [slT("Czy mogę zrezygnować?","Can I quit?"),slT("Tak, w każdej chwili. Na Twoją prośbę usuniemy konto razem z danymi salonu.","Yes, any time. On request we delete the account together with the salon's data.")],
      [slT("Kto może dołączyć?","Who can join?"),slT("Fryzjerzy i barberzy, kosmetyczki, stylistki paznokci, brwi i rzęs, gabinety masażu i gabinety stomatologiczne z Radomska i okolic.","Hairdressers and barbers, beauticians, nail, brow and lash stylists, massage and dental practices from Radomsko and the area.")]
    ];
    var h='<section class="sl-hero"><p class="sl-kick">'+slT("Dla salonów z Radomska i okolic","For salons in Radomsko and the area")+'</p>'+
      '<h2>'+slT("Pusty fotel? Zapełnij go w 30 sekund","Empty chair? Fill it in 30 seconds")+'</h2>'+
      '<p class="sl-sub">'+slT("Wpisz wolny termin – klienci z okolicy od razu dostaną powiadomienie.","Add a free slot – nearby clients get a notification right away.")+'</p>'+
      slDemandHtml()+'<div class="sl-btns"><button class="btn ghost sl-sec" type="button" data-slgo="film">'+slT("Zobacz, jak to działa","See how it works")+'</button></div>'+
      '<ul class="sl-checks"><li>'+slT("0 zł prowizji","0 commission")+'</li><li>'+slT("bez umowy","no contract")+'</li><li>'+slT("bez reklam","no ads")+'</li><li>'+slT("klient płaci w salonie","client pays in the salon")+'</li></ul></section>';
    h+='<section class="sl-sec-b"><h3 class="sl-h">'+slT("Co zyskuje Twój salon","What your salon gets")+'</h3>'+slBaseHtml()+'<div class="sl-ben">'+ben.map(function(b){
      return '<article class="sl-card card">'+(b[3]?'<div class="sl-shot"><img src="'+b[3]+'" alt="'+esc(b[4])+'" loading="lazy" width="600" height="450"></div>':'<div class="sl-shot sl-noimg">'+slIc(b[0])+'</div>')+
        '<div class="sl-txt"><h4>'+(b[3]?slIc(b[0]):'')+esc(b[1])+'</h4><p>'+esc(b[2])+'</p></div></article>'}).join("")+'</div>'+slCta()+'</section>';
    h+='<section class="sl-sec-b sl-start" id="slFilm"><div class="sl-steps card pad"><h3 class="sl-h">'+slT("Jak zacząć w 3 krokach","Get started in 3 steps")+'</h3><ol>'+steps.map(function(s){return '<li><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></li>'}).join("")+'</ol>'+
      (CT_MAIL?'<p class="meta">'+slT("Pomożemy założyć konto w Twoim salonie:","We can set it up with you in the salon:")+' <a href="mailto:'+esc(CT_MAIL)+'">'+esc(CT_MAIL)+'</a></p>':'')+slCta()+'</div>'+promoHtml()+(FILMS?'<div class="sl-films">'+zgTileHtml()+'</div>':'')+'</section>';
    h+='<section class="sl-sec-b sl-more"><details class="card pad"><summary>'+slT("Wszystkie funkcje","All features")+'</summary><ul class="sl-fn">'+fn.map(function(f){return '<li><b>'+esc(f[0])+'</b> – '+esc(f[1])+'</li>'}).join("")+'</ul>'+
      '<p class="meta">'+slT("Dla Twoich klientów: przeglądają terminy bez logowania, rezerwują na pseudonim (bez telefonu i e-maila), dzwonią lub piszą SMS jednym kliknięciem.","For your clients: they browse without signing in, book under a nickname (no phone or e-mail) and call or text with one tap.")+'</p></details>'+
      '<details class="card pad"><summary>'+slIc("shield")+slT("Bezpieczeństwo i dane","Security and data")+'</summary><ul class="sl-fn">'+sec.map(function(s){return '<li><b>'+esc(s[0])+'</b> '+esc(s[1])+'</li>'}).join("")+'</ul></details>'+
      '<details class="card pad"><summary>'+slT("Najczęstsze pytania","FAQ")+'</summary><div class="sl-faq">'+faq.map(function(q){return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>'}).join("")+'</div></details></section>';
    return h;
  }
  function slGo(k){
    if(k==="film"){var f=$("slFilm");if(f)f.scrollIntoView({behavior:"smooth",block:"start"});return}
    var want=k==="register"?"register":"login";
    if(loginMode!==want||!slOpen){loginMode=want;slOpen=true;renderLogin()}
    var el=$("slTop");if(el){el.scrollIntoView({behavior:"smooth",block:"start"});var i=$(want==="register"?"ln":"le");if(i)try{i.focus({preventScroll:true})}catch(e){}}
  }
  /* v196: dwa przyciski zaraz nad asystentem; formularz otwiera się pod nimi (osobny pojemnik przed #kotSalon) */
  function slAccSet(h){var el=$("slAcc"),k=$("kotSalon")||$("app");if(!el){if(!h)return;el=document.createElement("div");el.id="slAcc";k.parentNode.insertBefore(el,k)}el.innerHTML=h;el.hidden=!h}
  var slOpen=false,slHash=false;
  function slTopHtml(){
    function b(k,t){var on=slOpen&&loginMode===k;return '<button class="btn'+((slOpen?on:k==="register")?'':' ghost')+'" type="button" data-slgo="'+k+'" aria-expanded="'+on+'" aria-controls="slForm">'+t+'</button>'}
    return '<div class="sl-top" id="slTop">'+b("register",tr("Załóż konto"))+b("login",tr("Zaloguj się"))+'</div>';
  }
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-slgo]");if(b)slGo(b.dataset.slgo)});
  function promoHtml(){
    if(!FILMS)return "";
    return '<aside class="promo card pad"><h3>'+tr("Zobacz, jak to działa")+' <span class="meta">(25 s)</span></h3>'+
      '<button type="button" class="promobtn" id="promoPlay" aria-label="'+tr("Odtwórz film o aplikacji dla salonów")+'"><img src="film-dla-salonow.jpg?v=2" alt="" width="360" height="640" loading="lazy"><span class="promoplay" aria-hidden="true">▶</span></button>'+'</aside>';
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("#promoPlay");if(!b)return;
    var v=document.createElement("video");v.src="film-dla-salonow.mp4";v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");v.poster="film-dla-salonow.jpg?v=2";v.className="promovid";
    b.replaceWith(v);v.addEventListener("ended",function(){if(v.isConnected)v.replaceWith(b)});var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
  });
  /* ---------- KREATOR PROFILU (v195): po założeniu konta prowadzi krok po kroku; telefon, adres i branża wymagane, reszta „Zrobię później”.
     Osobne okno poza #app, więc odświeżanie danych w tle nie kasuje wpisanego tekstu. Każdy krok zapisuje się po „Dalej”. ---------- */
  var WZ=["tel","adr","bran","godz","usl","zdj"],wz={open:false,i:0,fresh:false,busy:false,cat:false};
  var WZ_SVC={fryzjer:["Strzyżenie damskie","Strzyżenie męskie","Koloryzacja","Modelowanie"],barber:["Strzyżenie męskie","Strzyżenie i broda","Trymowanie brody"],kosmetyka:["Oczyszczanie twarzy","Masaż twarzy","Depilacja"],paznokcie:["Manicure hybrydowy","Pedicure","Przedłużanie paznokci"],brwi:["Henna brwi","Laminacja brwi","Przedłużanie rzęs"],masaz:["Masaż relaksacyjny","Masaż leczniczy","Masaż pleców"],stomatolog:["Przegląd","Higienizacja","Leczenie zęba"]};
  function wzTown(){return withCity("x").split(", ").pop()}
  /* znacznik na tym telefonie: branża nie została jeszcze wybrana (w bazie jest wtedy domyślny „fryzjer”) */
  function wzPend(v){try{var k="flm_wz_"+curId;if(v===true)localStorage.setItem(k,"1");else if(v===false)localStorage.removeItem(k);return localStorage.getItem(k)==="1"}catch(e){return false}}
  function wzS(){return curId&&salons[curId]}
  function wzTelOk(v){var d=String(v||"").replace(/\D/g,"");if(d.length===11&&d.indexOf("48")===0)d=d.slice(2);return d.length>=9&&d.length<=15}
  function wzMaybe(){
    var s=wzS();if(wz.open||!s||isAdmin||mode!=="salon"||qmode()||ntAdmDone!==curId||s.approved!==false)return;
    var t=(s.phone||"").trim(),a=(s.address||"").trim();if(t&&a&&!wzPend())return;
    wzOpen(!t?0:!a?1:2,false);
  }
  function wzOpen(i,fresh){
    if(!wzS()||isAdmin)return;
    if(sview==="profil"){sview=sHome();render()}
    if(fresh)wzPend(true);var pe=wzPend();wz={open:true,i:i||0,fresh:pe,busy:false,cat:!pe};wzPaint();
  }
  /* klawiatura telefonu: okno zajmuje tylko widoczną część ekranu nad klawiaturą, a wpisywane pole zostaje na widoku */
  function wzFit(){
    var el=$("wzSheet"),v=window.visualViewport;if(!el||!v||v.scale>1.05)return;
    var kb=window.innerHeight-v.height>120||v.height<430;
    el.style.top=v.offsetTop+"px";el.style.height=v.height+"px";el.style.bottom="auto";el.classList.toggle("kb",kb);
    var f=document.activeElement,b=el.querySelector(".wzbox"),ft=el.querySelector(".wzfoot");
    if(!kb||!f||!b||!b.contains(f)||!/^(INPUT|TEXTAREA)$/.test(f.tagName))return;
    var r=f.getBoundingClientRect(),q=b.getBoundingClientRect(),lo=ft?ft.getBoundingClientRect().top:q.bottom,up=q.top+34;
    if(r.bottom+10>lo)b.scrollTop+=r.bottom+10-lo;else if(r.top<up)b.scrollTop-=up-r.top;
  }
  if(window.visualViewport){window.visualViewport.addEventListener("resize",wzFit);window.visualViewport.addEventListener("scroll",wzFit)}
  document.addEventListener("focusin",function(e){if(wz.open&&e.target.closest&&e.target.closest("#wzForm")){wzFit();setTimeout(wzFit,350)}});
  function wzClose(){if(!wz.open)return;wz.open=false;var el=$("wzSheet");if(el)el.remove();if(!document.querySelector(".bksheet"))document.body.classList.remove("bk-open")}
  function wzHrs(s){return s.hours&&s.hours.length===7?s.hours:WD.map(function(_,k){return {closed:k>=6,from:"09:00",to:"17:00"}})}
  function wzD(k){var x=tr(["pon","wt","śr","czw","pt","sob","nd"][k]);return x.charAt(0).toUpperCase()+x.slice(1)}
  function wzHr(k,h){var d=WD[k];return '<div class="wzhr'+(h.closed?' wzoff':'')+'"><label for="wzo'+k+'"><input type="checkbox" id="wzo'+k+'" data-wzday="'+k+'" aria-label="'+d+'"'+(h.closed?'':' checked')+'><b>'+wzD(k)+'</b></label>'+
    ''+timeSel('id="wzf'+k+'" aria-label="'+d+' '+tr("od")+'"',h.from)+'<i aria-hidden="true">–</i>'+timeSel('id="wzt'+k+'" aria-label="'+d+' '+tr("do")+'"',h.to)+'<span>'+tr("zamknięte")+'</span></div>'}
  function wzSvcList(s){var l=s.services||[];return l.length?l.map(function(x){return '<div class="wzsv"><span>'+esc(x.name)+(noPrice(s)?'':' <b>'+priceLabel(x)+'</b>')+'</span><button class="link" type="button" data-wzdel="'+esc(x.id)+'" aria-label="'+tr("Usuń")+' '+esc(x.name)+'">'+tr("Usuń")+'</button></div>'}).join(""):''}
  function wzChips(s){var o=[];catsOf(s).forEach(function(c){(WZ_SVC[c]||[]).forEach(function(n){if(o.indexOf(n)<0&&!(s.services||[]).some(function(x){return x.name===n}))o.push(n)})});return o.slice(0,6).map(function(n){return '<button type="button" class="wzchip" data-wzsvc="'+esc(n)+'"><b aria-hidden="true">+</b> '+esc(n)+'</button>'}).join("")}
  function wzBody(k,s){
    if(k==="tel")return [tr("Numer telefonu salonu"),tr("Zadzwonimy na niego, żeby potwierdzić salon. Klienci też będą na niego dzwonić."),
      '<label class="f" for="wzTel">'+tr("Telefon")+'</label><input id="wzTel" class="wzin" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" value="'+esc(s.phone||"")+'">'];
    if(k==="adr"){var a=(s.address||"").trim(),j=a.lastIndexOf(","),t=j>0?a.slice(j+1).trim():wzTown();if(j>0)a=a.slice(0,j).trim();
      return [tr("Adres salonu"),tr("Dzięki niemu klient trafi do Ciebie z mapą."),
      '<label class="f" for="wzUl">'+tr("Ulica i numer")+'</label><input id="wzUl" class="wzin" autocomplete="street-address" maxlength="150" value="'+esc(a)+'"><label class="f" for="wzMi" style="margin-top:14px">'+tr("Miejscowość")+'</label><input id="wzMi" class="wzin" autocomplete="address-level2" maxlength="45" value="'+esc(t)+'">']}
    if(k==="bran"){var c=wz.cat?catsOf(s):[];return [tr("Czym się zajmujecie?"),tr("Zaznacz wszystko, co oferuje salon."),
      '<div class="wzcats" role="group" aria-label="'+tr("Rodzaj usług")+'">'+CATS.map(function(x){return '<label for="wzc_'+x.k+'"><input type="checkbox" id="wzc_'+x.k+'"'+(c.indexOf(x.k)>=0?' checked':'')+'><i class="wzic">'+ic(catIc(x.k))+'</i><span>'+esc(catName(x.k))+'</span><i class="wzok" aria-hidden="true">'+ic(IC2_OK)+'</i></label>'}).join("")+'</div>']}
    if(k==="godz"){return [tr("Godziny otwarcia"),tr("Każdy dzień może mieć inne godziny. Odznacz dni, gdy salon jest zamknięty."),'<div class="wzdays">'+wzHrs(s).map(function(h,x){return wzHr(x,h)}).join("")+'</div><p style="margin:10px 0 0"><button class="btn ghost sm" type="button" data-wz="copy">'+tr("Skopiuj poniedziałek na wt.–pt.")+'</button></p>']}
    if(k==="usl")return [noPrice(s)?tr("Usługi"):tr("Usługi i ceny"),tr("Dodaj kilka najważniejszych. Dotknij podpowiedzi albo wpisz własną."),
      '<div class="wzchips">'+wzChips(s)+'</div><div class="wzadd'+(noPrice(s)?' np':'')+'"><div><label class="f" for="wzSn">'+tr("Nazwa usługi")+'</label><input id="wzSn" class="wzin" maxlength="80"></div>'+(noPrice(s)?'':'<div><label class="f" for="wzSp">'+tr("Cena (zł)")+'</label><input id="wzSp" class="wzin" inputmode="decimal"></div>')+'</div>'+
      (noPrice(s)?'':'<p class="hint" style="margin:6px 0 0">'+tr("Bez ceny pokażemy „cena w salonie”.")+'</p>')+'<p style="margin:10px 0 0"><button class="btn ghost sm" type="button" data-wz="svc">+ '+tr("Dodaj usługę")+'</button></p><div class="wzlist">'+wzSvcList(s)+'</div>'];
    if(k==="zdj")return [tr("Logo i zdjęcia"),tr("Salon ze zdjęciami łatwiej zauważyć."),logoBoxHtml(s)+photoBoxHtml(s)];
    return ["","",""];
  }
  function wzPaint(){
    var s=wzS();if(!wz.open||!s)return;
    var el=$("wzSheet"),n=WZ.length,end=wz.i>=n,k=WZ[wz.i],b=end?null:wzBody(k,s),opt=wz.i>=3;
    if(!el){el=document.createElement("div");el.id="wzSheet";el.className="bksheet wzsheet";document.body.appendChild(el)}
    document.body.classList.add("bk-open");
    el.innerHTML='<div class="bkback"></div><div class="bkbox card pad wzbox" role="dialog" aria-modal="true" aria-labelledby="wzT">'+(end?
      '<div class="wzend"><div class="ntbig">'+ic(IC2_OK)+'</div><h2 id="wzT" tabindex="-1">'+tr("Gotowe!")+'</h2><p>'+tr("Zadzwonimy na numer {0}, żeby potwierdzić salon. Potem zobaczą go klienci.",['<b>'+esc(s.phone||"")+'</b>'])+'</p><p>'+tr("Możesz już dodać pierwszy wolny termin. Pokaże się po zatwierdzeniu salonu.")+'</p>'+
      '<div class="wzbtns"><button class="btn" type="button" data-wz="add">'+tr("Dodaj wolny termin")+'</button><button class="btn ghost" type="button" data-wz="prof">'+tr("Zobacz profil salonu")+'</button><button class="link" type="button" data-wz="close">'+tr("Zamknij")+'</button></div></div>':
      '<div class="wztop"><span>'+tr("Krok {0} z {1}",[wz.i+1,n])+'</span><button class="link" type="button" data-wz="'+(wz.i>=2&&!wz.fresh||opt?'close':'out')+'">'+(wz.i>=2&&!wz.fresh||opt?tr("Zamknij"):tr("Wyloguj"))+'</button></div>'+
      '<div class="wzbar" role="progressbar" aria-valuemin="1" aria-valuemax="'+n+'" aria-valuenow="'+(wz.i+1)+'"><i style="width:'+Math.round((wz.i+1)/n*100)+'%"></i></div>'+
      '<form id="wzForm" novalidate><h2 id="wzT" tabindex="-1">'+b[0]+'</h2><p class="sub">'+b[1]+'</p>'+b[2]+'<p class="err" id="wzErr" role="alert" hidden></p>'+
      '<div class="wzbtns wzfoot"><button class="btn" type="submit" id="wzNext">'+tr("Dalej")+'</button>'+(opt?'<button class="btn ghost" type="button" data-wz="skip">'+tr("Zrobię później")+'</button>':'')+(wz.i?'<button class="btn ghost wzback" type="button" data-wz="back" aria-label="'+tr("Wstecz")+'">←'+(opt?'':' '+tr("Wstecz"))+'</button>':'')+'</div></form>')+'</div>';
    var f=$(k==="tel"?"wzTel":k==="adr"?"wzUl":"wzT")||$("wzT");el.querySelector(".wzbox").scrollTop=0;if(f)try{f.focus({preventScroll:true})}catch(e){}wzFit();
  }
  function wzGo(i){wz.i=Math.max(0,i);wz.busy=false;if(wz.i>=WZ.length){keepFocus(render)}wzPaint()}
  async function wzSave(upd){
    if(!needWrite())return false;var id=curId;
    await db.doc("salons/"+id).update(upd);salons[id]=Object.assign({},salons[id],upd);return true;
  }
  /* położenie na mapie ustalamy w tle, żeby nie wstrzymywać kolejnego kroku */
  function wzGeo(a){var id=curId;geocode(a).then(function(g){if(!g||curId!==id||!salons[id]||salons[id].address!==a)return;var u={lat:g.lat,lng:g.lng};return db.doc("salons/"+id).update(u).then(function(){salons[id]=Object.assign({},salons[id],u)})}).catch(function(){})}
  function wzSvcRead(s){
    var n=$("wzSn").value.trim(),raw=$("wzSp")?$("wzSp").value.trim():"",pr=raw?num(raw):null;
    if(!n)return raw?{err:tr("Wpisz nazwę usługi.")}:null;
    if(raw&&(pr==null||pr<=0))return {err:tr("Podaj kwotę w złotych, np. 90, albo zostaw puste.")};
    return {x:{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:n,dur:DEFAULT_SVC.dur,price:pr,pm:pr==null?"ask":"exact"}};
  }
  async function wzNext(only){
    if(wz.busy||!wz.open)return;
    var s=wzS(),k=WZ[wz.i],er=$("wzErr"),btn=$("wzNext"),upd=null,geo="",i;
    function bad(m,id){er.textContent=m;er.hidden=false;var f=id&&$(id);if(f)try{f.focus()}catch(e){}}
    er.hidden=true;
    if(k==="tel"){var t=$("wzTel").value.trim();if(!wzTelOk(t))return bad(tr("Wpisz numer telefonu, co najmniej 9 cyfr."),"wzTel");if(t!==s.phone)upd={phone:t}}
    else if(k==="adr"){
      var u=$("wzUl").value.trim().replace(/[,\s]+$/,""),m=$("wzMi").value.trim().replace(/,/g," ").trim();
      if(u.length<3)return bad(tr("Wpisz ulicę i numer, np. Główna 5."),"wzUl");
      if(m.length<2)return bad(tr("Wpisz miejscowość."),"wzMi");
      var a=(m.toLowerCase()===wzTown().toLowerCase()&&u.indexOf(",")<0)?u:u+", "+m;
      if(a!==(s.address||"").trim()){upd={address:a,mapUrl:mapLink(a),lat:null,lng:null};geo=a}
    }
    else if(k==="bran"){var c=readCats("wzc_");if(!c.length)return bad(tr("Wybierz co najmniej jeden rodzaj usług."));if(c.join(",")!==s.category)upd={category:c.join(",")}}
    else if(k==="godz"){
      var h=wzHrs(s).map(function(_,d){return {closed:!$("wzo"+d).checked,from:$("wzf"+d).value||"09:00",to:$("wzt"+d).value||"17:00"}}),zl=-1;
      h.forEach(function(x,d){if(zl<0&&!x.closed&&toMin(x.to)<=toMin(x.from))zl=d});
      if(zl>=0)return bad(WD[zl]+": "+tr("godzina zamknięcia musi być późniejsza niż otwarcia."),"wzt"+zl);
      upd={hours:h};
    }
    else if(k==="usl"){var r=wzSvcRead(s);if(r&&r.err)return bad(r.err,"wzSn");if(!r&&only)return bad(tr("Wpisz nazwę usługi."),"wzSn");if(r)upd={services:(s.services||[]).concat([r.x])}}
    else if(k==="zdj"&&(photoBusy||logoBusy))return bad(tr("Poczekaj, zdjęcie jeszcze się wgrywa."));
    var id=curId;wz.busy=true;btn.disabled=true;if(upd)btn.innerHTML='<span class="spin" aria-hidden="true"></span>'+tr("Zapisuję…");
    try{
      if(upd&&!await wzSave(upd))throw 0;
      if(!wz.open||curId!==id)return;
      if(k==="bran"){wz.cat=true;wz.fresh=false;wzPend(false)}
      if(geo)wzGeo(geo);
      if(only){wz.busy=false;wzPaint();var f=$("wzSn");if(f)f.focus();return}
      wzGo(wz.i+1);
    }catch(e){wz.busy=false;if($("wzNext")){$("wzNext").disabled=false;$("wzNext").textContent=tr("Dalej")}if(e&&$("wzErr")){er=$("wzErr");bad(errMsg(e))}}
  }
  document.addEventListener("submit",function(e){if(e.target.id==="wzForm"){e.preventDefault();wzNext(WZ[wz.i]==="usl"&&document.activeElement&&/^wzS[np]$/.test(document.activeElement.id)&&!!$("wzSn").value.trim())}});
  document.addEventListener("change",function(e){if(e.target.closest&&e.target.closest("#wzForm")&&$("wzErr"))$("wzErr").hidden=true;var d=e.target.getAttribute&&e.target.getAttribute("data-wzday");if(d)e.target.closest(".wzhr").classList.toggle("wzoff",!e.target.checked)});
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-wz],[data-wzsvc],[data-wzdel]");if(!t)return;
    if(t.hasAttribute("data-wzsvc")){$("wzSn").value=t.getAttribute("data-wzsvc");var f=$("wzSp")||$("wzSn");f.focus();return}
    if(t.hasAttribute("data-wzdel")){if(wz.busy)return;wz.busy=true;var d=t.getAttribute("data-wzdel");wzSave({services:(wzS().services||[]).filter(function(x){return String(x.id)!==d})}).then(function(){wz.busy=false;wzPaint()},function(x){wz.busy=false;toast(errMsg(x))});return}
    var a=t.getAttribute("data-wz");
    if(a==="open")wzOpen(0,false);
    else if(wz.busy)return;
    else if(a==="skip")wzGo(wz.i+1);
    else if(a==="back")wzGo(wz.i-1);
    else if(a==="svc")wzNext(true);
    else if(a==="copy"){for(var c=1;c<5;c++){$("wzo"+c).checked=$("wzo0").checked;timeSet($("wzf"+c),$("wzf0").value);timeSet($("wzt"+c),$("wzt0").value);$("wzo"+c).closest(".wzhr").classList.toggle("wzoff",!$("wzo0").checked)}$("wzErr").hidden=true;toast(tr("Skopiowano na wt.–pt."))}
    else if(a==="out"){salonLogout();render()}
    else if(a==="close"||a==="add"||a==="prof"){wzClose();if(a!=="close")sview=a==="add"?"add":"profil";render();window.scrollTo(0,0)}
  });
  function renderLogin(){
    /* wejście z linku „Załóż konto salonu” (#add) albo z powiadomienia od razu otwiera właściwy formularz */
    if(!slHash&&pendingS&&pendingS!=="kontakt"){slHash=true;slOpen=true;loginMode=pendingS==="add"?"register":"login"}
    var reg=loginMode==="register";
    slAccSet(slTopHtml()+'<div class="loginwrap" id="slForm"'+(slOpen?'':' hidden')+'><div class="login card pad"><h2>'+(reg?tr("Załóż konto salonu"):tr("Zaloguj się"))+'</h2>'+
      '<p class="sub">'+(reg?tr("Aplikacja jest bezpłatna. Podaj nazwę salonu, login i hasło. Resztę uzupełnisz krok po kroku."):tr("Zaloguj się loginem i hasłem."))+'</p>'+
      '<form id="loginForm" novalidate>'+
      (reg?'<div class="field"><label class="f" for="ln">'+tr("Nazwa salonu")+'</label><input id="ln" autocomplete="organization"></div>':'')+
      '<div class="field"><label class="f" for="le">'+tr("Login")+'</label><input id="le" type="text" inputmode="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"></div>'+
      '<div class="field"><label class="f" for="lp">'+tr("Hasło")+'</label><span class="pw"><input id="lp" type="password" autocomplete="'+(reg?"new-password":"current-password")+'"><button type="button" class="pwb" data-pw="lp" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>'+
      (reg?'<div class="field"><label class="f" for="lp2">'+tr("Powtórz hasło")+'</label><span class="pw"><input id="lp2" type="password" autocomplete="new-password"><button type="button" class="pwb" data-pw="lp2" aria-pressed="false">'+tr("Pokaż")+'</button></span></div>':'')+
      '<p class="err" id="lerr" hidden></p>'+
      (loginInfo?'<p class="note">'+esc(loginInfo)+'</p>':'')+
      '<div class="btn-row"><button class="btn" type="submit" id="lsub">'+(reg?tr("Załóż konto"):tr("Zaloguj"))+'</button><button class="link" type="button" id="switchMode">'+(reg?tr("Mam już konto"):tr("Załóż konto"))+'</button>'+'</div></form>'+
      (reg?'':forgotHtml("salon"))+(reg?'<p class="hint">'+tr("Login: 3–30 znaków, małe litery bez polskich znaków, cyfry lub . _ - (np. salon-uroda). Hasło: min. 6 znaków. Zapisz je – gdy je zapomnisz, nowe nada administrator po telefonie.")+'</p>':'')+'</div></div>');
    $("app").innerHTML=uLog()?'<details class="card uland"><summary>'+tr("Co zyskuje Twój salon?")+'</summary><div class="sland">'+slLandHtml()+'</div></details>'+addHomeHtml():'<div class="sland">'+slLandHtml()+'<div class="sl-home">'+addHomeHtml()+'</div></div>';
  }
  function authMsg(e){
    var m=String(e&&e.message||"").toLowerCase(),c=e&&e.code;
    if(c==="name_taken")return tr("Salon o takiej nazwie już istnieje. Wybierz inną nazwę.");
    if(isCapErr(e))return tr("Nie udało się potwierdzić, że nie jesteś robotem. Spróbuj ponownie.");
    if(m.indexOf("invalid login")>=0)return tr("Nieprawidłowy login lub hasło.");
    if(m.indexOf("already registered")>=0||m.indexOf("already been registered")>=0)return tr("Konto z tym loginem już istnieje. Wybierz inny login albo zaloguj się.");
    if(m.indexOf("not confirmed")>=0)return tr("Konto nie jest potwierdzone. Administrator musi wyłączyć opcję Confirm email w Supabase.");
    if(m.indexOf("rate limit")>=0||m.indexOf("too many")>=0)return tr("Za dużo prób. Spróbuj ponownie za kilka minut.");
    if(m.indexOf("password")>=0)return tr("Hasło jest za słabe. Użyj co najmniej 6 znaków.");
    if(m.indexOf("valid email")>=0||m.indexOf("invalid email")>=0||m.indexOf("is invalid")>=0)return tr("Serwer odrzucił ten login. Spróbuj innego albo zgłoś problem administratorowi.");
    if(m.indexOf("fetch")>=0||m.indexOf("network")>=0)return tr("Brak połączenia z internetem. Spróbuj ponownie.");
    return tr("Nie udało się zalogować. Spróbuj ponownie.");
  }
  async function ensureSalon(user,nameOpt,catsOpt){
    var ex=await db.doc("salons/"+user.id).get();
    if(ex.exists){salons[user.id]=Object.assign({id:user.id},ex.data());return}
    var n=(nameOpt||(user.user_metadata&&user.user_metadata.name)||"").trim();
    if(n.length<2)n="Mój salon";
    var doc={name:n,nameKey:nameKey(n),address:"",phone:"",desc:"",mapUrl:"",placeKey:"centrum",lat:null,lng:null,services:[],category:(catsOpt&&catsOpt.length?catsOpt:["fryzjer"]).join(","),
      hours:WD.map(function(_,k){return {closed:k>=6,from:"09:00",to:"17:00"}})};
    if(CITY!=="radomsko")doc.city=CITY;
    await db.doc("salons/"+user.id).set(doc);
    salons[user.id]=Object.assign({id:user.id,approved:false},doc);
    return true;
  }
  async function doLogin(){
    var reg=loginMode==="register",n=reg?$("ln").value.trim():"",lg=$("le").value.trim().toLowerCase(),em="",p=$("lp").value,err=$("lerr"),btn=$("lsub");
    function bad(m){err.textContent=m;err.hidden=false}
    err.hidden=true;loginInfo="";
    if(reg&&n.length<2)return bad(tr("Wpisz nazwę salonu."));
    if(!lg||!p)return bad(tr("Wpisz login i hasło."));
    if(reg&&!LOGIN_RE.test(lg))return bad(tr("Login ma mieć 3–30 znaków: małe litery bez polskich znaków, cyfry oraz . _ - (bez spacji i bez @)."));
    em=toEmail(lg);
    if(!db||!window.FLM_AUTH)return bad(tr("Baza danych jest niedostępna."));
    if(reg){
      if(p.length<6)return bad(tr("Hasło musi mieć co najmniej 6 znaków."));
      if(p!==$("lp2").value)return bad(tr("Hasła nie są takie same."));
    }
    var bz=busyBtn(btn,capKey()?tr("Sprawdzam zabezpieczenie…"):(reg?tr("Zakładam konto…"):tr("Loguję…")));
    try{
      if(reg){
        var found=await db.collection("salons").where("nameKey","==",nameKey(n)).limit(1).get();
        if(!found.empty)return bad(tr("Salon o takiej nazwie już istnieje. Wybierz inną nazwę."));
        var ctk=await capToken();bz.step(tr("Zakładam konto…"));
        var r=await window.FLM_AUTH.signUp(em,p,n,ctk);
        if(!r.hasSession){
          loginMode="login";loginInfo=tr("Konto zostało założone, ale wymaga potwierdzenia, a ta aplikacja nie wysyła e-maili. Administrator musi wyłączyć opcję Confirm email w Supabase.");
          render();return;
        }
        await ensureSalon(r.user,n);
        curId=r.user.id;sview=sHome();psOpen={};loginMode="login";slOpen=false;me={st:"salon",nick:""};salBk=null;salVis=[];
        
      }else{
        var ltk=await capToken();bz.step(tr("Loguję…"));
        var u=await window.FLM_AUTH.signIn(em,p,ltk);
        bz.step(tr("Wczytuję salon…"));
        await ensureSalon(u);
        curId=u.id;sview=pendingS||sHome();pendingS="";me={st:"salon",nick:""};salBk=null;salVis=[];
        pruneOld(u.id);
      }
      addState={day:0,calM:0,time:"",to:"",kind:"range",svc:"",promo:""};render();maybeGeo();checkAdmin();if(reg)wzOpen(0,true);else openInstallCard();
    }catch(e){bad(authMsg(e))}
    finally{bz.done();var b=$("lsub");if(b)b.disabled=false}
  }
  async function pruneOld(id){
    if(canWrite===false||!db)return;
    /* minione terminy nie są już pobierane, więc usuwamy je jednym zapytaniem w bazie */
    if(db.pruneOldSlots){try{await db.pruneOldSlots(id)}catch(e){}return}
    var old=allSlots().filter(function(x){return x.salonId===id&&slotOff(x)<0}).slice(0,20);
    for(var i=0;i<old.length;i++){try{await db.doc("slots/"+old[i].id).delete()}catch(e){break}}
  }

  /* --- dodaj termin --- */
  /* v200: pole godziny jako lista co 15 minut. Okno zegara Androida przy większej czcionce nie mieści przycisku „Ustaw”.
     Zapisana wcześniej inna godzina (np. 9:10) zostaje na liście. */
  function timeSel(at,v){v=String(v||"").slice(0,5);var l=[];for(var m=5*60;m<=23*60+45;m+=15)l.push(fromMin(m));if(v&&l.indexOf(v)<0){l.push(v);l.sort()}
    return '<select class="tsel" '+at+'>'+(v?'':'<option value="" selected>--:--</option>')+l.map(function(t){return '<option value="'+esc(t)+'"'+(t===v?' selected':'')+'>'+esc(t)+'</option>'}).join("")+'</select>'}
  function timeSet(el,v){if(v&&![].some.call(el.options,function(o){return o.value===v})){var o=document.createElement("option"),i=0;o.value=o.textContent=v;while(i<el.options.length&&el.options[i].value<v)i++;el.insertBefore(o,el.options[i]||null)}el.value=v}
  function timeOpts(sel){var o="";for(var m=6*60;m<=23*60+45;m+=15){var t=fromMin(m);o+='<option value="'+t+'"'+(t===sel?' selected':'')+'>'+t+'</option>'}return o}
  /* kalendarz w formularzu "Dodaj termin": wybór dnia + dni zamknięte (święta, urlop) */
  function calPg(){var k=addState.calM!=null&&addState.calD===addState.day?addState.calM:(addState.day||0)<NDAYS?0:monOf(dateOf(addState.day));return Math.max(0,Math.min(CAL_MONTHS-1,k))}
  function calSees(day){if(pr()&&!addState.cal)return true;var pg=calPg();return monOf(dateOf(day))===pg||pg===0&&day<NDAYS}
  function calHtml(s){
    if(pr()&&!addState.cal)return addState.multi?uDni(s):uKtory(s)+(addState.inny||addState.day>1?uDni(s):"");
    if(pr())return '<p class="ulink"><button class="link" type="button" data-calall="1">← '+tr("Najbliższe 14 dni")+'</button></p>'+calHtml0(s);
    return calHtml0(s);
  }
  function calHtml0(s){
    /* jeden miesiąc; w bieżącym bez tygodni, które już minęły. Bez użycia strzałek otwiera się miesiąc wybranego dnia */
    var pg=calPg(),mp=monPage(pg),now=new Date(),mine={},od=pg===0?Math.max(0,Math.floor((mp.pre+now.getDate()-1)/7)*7):0;
    /* v198: pod koniec miesiąca pierwsza strona sięga w następny miesiąc, żeby było widać całe 14 dni */
    var end=pg===0?Math.max(mp.pre+mp.len,mp.pre+now.getDate()-1+NDAYS):mp.pre+mp.len,ti=mp.ti;
    if(end>mp.pre+mp.len){var nx=monPage(1).ti,m0=mp.ti.split(" ");ti=m0[0]+" – "+nx.charAt(0).toLowerCase()+nx.slice(1);if(LANG==="en")ti=ti.replace(/– ./,function(c){return c.toUpperCase()})}
    ownSlots().forEach(function(x){if(!isTaken(x)&&!isPast(x))mine[x.date]=(mine[x.date]||0)+1});
    var h='<div class="cal"><div class="calhead"><button type="button" class="calnav" data-calnav="-1" aria-label="'+tr("Poprzedni miesiąc")+'"'+(pg<=0?' disabled':'')+'>‹</button><b style="text-align:center">'+esc(ti)+'</b><button type="button" class="calnav" data-calnav="1" aria-label="'+tr("Następny miesiąc")+'"'+(pg>=CAL_MONTHS-1?' disabled':'')+'>›</button></div><div class="calgrid">';
    for(var w=0;w<7;w++){var wd=new Date(2024,0,1+w).toLocaleDateString(lc(),{weekday:"short"}).replace(".","");h+='<span class="cwd'+(w>=5?' we':'')+'">'+esc(wd.charAt(0).toUpperCase()+wd.slice(1,3))+'</span>'}
    for(var i=od;i<end;i++){
      if(i<mp.pre){h+='<span aria-hidden="true"></span>';continue}
      var dd=new Date(mp.y,mp.m,i-mp.pre+1);
      var ds=ymd(dd),off=offsetOf(ds),hol=holidayName(ds),cl=closedOn(s,ds),cls="cd",num=String(dd.getDate());
      if(off<0)cls+=" past";if(off===0)cls+=" today";var on=addState.multi?!!(addState.days||{})[ds]:off===addState.day;if(on)cls+=" sel";if(off>=0&&off<NDAYS)cls+=" win";if(cl)cls+=" closed";else if(hol)cls+=" hol";if(i%7>=5)cls+=" we";
      h+='<button type="button" class="'+cls+'" data-cal="'+ds+'"'+(off<0?' disabled':'')+(hol?' title="'+esc(hol)+'"':'')+' aria-label="'+esc(dayDate(off)+(hol?", "+hol:""))+'" aria-pressed="'+on+'"><span class="dn">'+num+'</span>'+
        (cl?'<span class="dt">'+tr("zamkn.")+'</span>':hol?'<span class="dt">'+tr("święto")+'</span>':mine[ds]?'<span class="dc">'+mine[ds]+'</span>':'')+'</button>';
    }
    return h+'</div></div>';
  }
  /* godziny otwarcia salonu danego dnia w minutach (null = brak godzin w profilu) */
  function hoursOn(s,ds){
    if(!s||!Array.isArray(s.hours)||s.hours.length!==7)return null;
    var p=String(ds).split("-"),h=s.hours[(new Date(+p[0],+p[1]-1,+p[2]).getDay()+6)%7];
    return h&&h.from&&h.to&&toMin(h.to)>toMin(h.from)?{a:toMin(h.from),b:toMin(h.to)}:null;
  }
  /* podpowiadany czas: w godzinach otwarcia, dziś najwcześniej za godzinę, z pominięciem już dodanych terminów */
  function defTimes(s,day){
    var ds=dateOf(day),h=hoursOn(s,ds)||{a:540,b:1080},now=nowMin(),a=Math.ceil((day===0?Math.max(h.a,now+60):h.a)/15)*15,b=Math.floor(h.b/15)*15;
    var own=ownBusy().filter(function(x){return x.date===ds}).sort(sortSlots);
    own.forEach(function(x){var p=toMin(x.time),k=p+(+x.dur||0);if(a<k&&p<a+30)a=Math.ceil(k/15)*15});
    if(b-a<30){a=day===0?Math.max(360,Math.ceil((now+15)/15)*15):h.a;b=a+120}
    own.forEach(function(x){var p=toMin(x.time);if(p>=a+30&&p<b)b=Math.floor(p/15)*15});
    a=Math.min(a,23*60+15);b=Math.min(b,a+120,23*60+45);
    return {time:fromMin(a),to:fromMin(b)};
  }
  /* po zamknięciu salonu (albo w dzień wolny) formularz otwiera się od razu na najbliższym dniu pracy */
  function autoDay(s){
    for(var o=0;o<NDAYS;o++){var ds=dateOf(o),h=hoursOn(s,ds);if(closedOn(s,ds))continue;if(!h)return o;if(o>0||nowMin()<=h.b-60)return o}
    return 0;
  }
  /* przełącznik „od ręki” nad kalendarzem; to samo ustawienie co w Profilu (salons.walkin), zapis od razu */
  function walkRow(s){
    if(qmode()||!curId||s.id&&s.id!==sid())return "";
    var wl=acting()?tr("Salon przyjmuje od ręki"):tr("Przyjmuję klientów od ręki");
    return '<div class="card walkrow"><div class="nttx"><b>'+wl+'</b><small>'+tr("Klienci widzą salon w godzinach otwarcia, nawet bez wolnych terminów.")+'</small></div><button type="button" class="ntsw" role="switch" id="walkSw" aria-checked="'+(s.walkin?"true":"false")+'" aria-label="'+wl+'"><span></span></button></div>';
  }
  var walkBusy=false;
  async function walkSet(){
    /* administrator w trybie „za salon” zmienia ustawienie tego salonu, nie swojego */
    var id=sid(),adm=acting(),s=salons[id];if(!s||walkBusy||!needWrite())return;var on=!s.walkin,hrs=Array.isArray(s.hours)&&s.hours.length===7;walkBusy=true;
    try{await db.doc("salons/"+id).update({walkin:on});salons[id]=Object.assign({},salons[id],{walkin:on});
      toast(!on?tr("Wyłączone."):adm?(hrs?tr("Włączone. Klienci widzą, że salon przyjmuje od ręki."):tr("Włączone, ale salon nie ma godzin otwarcia w profilu, więc klienci go nie zobaczą.")):hrs?tr("Włączone. Przyjmujesz od ręki."):tr("Włączone. Ustaw jeszcze godziny otwarcia w Profilu."))}
    catch(e){toast(errMsg(e))}
    walkBusy=false;render();var b=$("walkSw");if(b)try{b.focus({preventScroll:true})}catch(e){}
  }
  /* „Kilka dni”: wolne godziny w całych godzinach otwarcia zaznaczonych dni, z pominięciem terminów już dodanych.
     Zwraca kawałki [od, do] w minutach (najwyżej 18 godzin każdy, tyle przyjmuje baza od flm-v199); null = brak godzin otwarcia. */
  function dayGaps(s,ds){
    var h=hoursOn(s,ds);if(!h)return null;
    var a=Math.ceil(h.a/15)*15,b=Math.floor(h.b/15)*15,out=[];
    if(offsetOf(ds)===0)a=Math.max(a,Math.ceil((nowMin()+15)/15)*15);
    function dajKaw(x,y){while(y-x>1080){var k=y-x-1080<60?y-x-60:1080;out.push([x,x+k]);x+=k}if(y-x>=30)out.push([x,y])}
    ownBusy().filter(function(x){return x.date===ds}).sort(sortSlots).forEach(function(x){var p=toMin(x.time),k=p+(+x.dur||0);if(k<=a||p>=b)return;dajKaw(a,p);a=Math.max(a,k)});
    dajKaw(a,b);return out;
  }
  function daysLab(d){return new Date(d+"T12:00").toLocaleDateString(lc(),{weekday:"short",day:"numeric",month:"short"})}
  /* „Zaznacz najbliższe 14 dni” pomija święta – takie dni salon dotyka sam */
  function daysOk(s){var o=[];for(var i=0;i<NDAYS;i++){var ds=dateOf(i),g=closedOn(s,ds)||holidayName(ds)?null:dayGaps(s,ds);if(g&&g.length)o.push(ds)}return o}
  function daysPicked(){return Object.keys(addState.days||{}).filter(function(d){var o=offsetOf(d);return o>=0&&o<NDAYS}).sort()}
  function addModeSeg(){
    if(qmode())return "";
    return '<div class="seg addmode" role="group" aria-label="'+tr("Ile dni")+'">'+[["",tr("Jeden dzień")],["1",tr("Kilka dni")]].map(function(k){return '<button type="button" data-addmulti="'+k[0]+'" aria-pressed="'+(!!addState.multi===!!k[0])+'">'+k[1]+'</button>'}).join("")+'</div>';
  }
  function gapsTxt(g){var o=[];g.forEach(function(x){var l=o[o.length-1];if(l&&l[1]===x[0])l[1]=x[1];else o.push(x.slice())});return o.map(function(x){return fromMin(x[0])+"–"+fromMin(x[1])}).join(", ")}
  function renderDays(v,s){
    var ok=daysOk(s),pick=daysPicked(),n=0,all=ok.length&&ok.every(function(d){return (addState.days||{})[d]}),last=addState.lastDays&&Date.now()-addState.lastDays.ts<180000?addState.lastDays:null;
    var rows=pick.map(function(d){var g=closedOn(s,d)?[]:dayGaps(s,d)||[];if(g.length)n++;
      return '<div class="pubrow dayrow"><span class="publ">'+esc(daysLab(d))+(holidayName(d)?' <span class="tag holtag">'+tr("święto")+'</span>':'')+'</span><b>'+(g.length?gapsTxt(g):tr("brak wolnych godzin"))+'</b></div>'}).join("");
    var hrs=Array.isArray(s.hours)&&s.hours.length===7;
    v.innerHTML='<h2>'+tr("Dodaj termin last minute")+'</h2>'+walkRow(s)+'<form id="daysForm" class="card pad addcard" novalidate>'+addModeSeg()+
      (last?'<div class="note dayundo" role="status"><span>✓ '+tr("Opublikowane. Liczba dni: {0}.",[last.n])+'</span><button class="btn ghost sm" type="button" data-daysundo="1">'+tr("Cofnij")+'</button></div>':'')+
      (hrs?'<p class="sub">'+tr("Dotknij dni, w których przyjmujesz. Będą wolne w godzinach otwarcia salonu.")+'</p>':'<p class="note warn">'+tr("Najpierw ustaw godziny otwarcia w Profilu.")+' <button class="link" type="button" data-snav="profil">'+tr("Profil")+' →</button></p>')+
      calHtml(s)+
      (ok.length?'<p class="dayall"><button class="btn ghost sm" type="button" data-daysall="'+(all?"":"1")+'">'+(all?tr("Odznacz wszystkie"):tr("Zaznacz najbliższe 14 dni"))+'</button></p>':'')+rows+
      '<p class="err" id="aerr" hidden></p><div class="btn-row" style="margin-top:14px"><button class="btn" type="submit" id="daysBtn"'+(n?'':' disabled')+'>'+(n?tr("Opublikuj zaznaczone dni ({0})",[n]):tr("Zaznacz dni w kalendarzu"))+'</button></div></form>';
  }
  function dayTap(ds){
    var s=salons[sid()],o=offsetOf(ds),d=addState.days||(addState.days={});
    if(d[ds]){delete d[ds];renderSalon();return}
    if(o>=NDAYS){toast(tr("Wybierz dzień z najbliższych 14 dni."));return}
    if(closedOn(s,ds)){toast(tr("Salon jest tego dnia zamknięty. Wybierz inny dzień."));return}
    var g=dayGaps(s,ds);
    if(!g){toast(tr("Brak godzin otwarcia tego dnia. Ustaw je w Profilu."));return}
    if(!g.length){toast(tr("Tego dnia nie ma już wolnych godzin do dodania."));return}
    d[ds]=1;renderSalon();
  }
  function daysAll(on){addState.days={};if(on)daysOk(salons[sid()]).forEach(function(d){addState.days[d]=1});renderSalon()}
  var daysBusy=false;
  async function submitDays(){
    if(daysBusy||!needWrite())return;
    var s=salons[sid()],id=sid(),ids=[],n=0,er=null,bt=$("daysBtn");daysBusy=true;if(bt)bt.disabled=true;
    var plan=daysPicked().filter(function(d){return !closedOn(s,d)}).map(function(d){return [d,dayGaps(s,d)||[]]});
    try{
      for(var i=0;i<plan.length;i++){
        for(var j=0;j<plan[i][1].length;j++){
          var g=plan[i][1][j],rec={salonId:id,date:plan[i][0],time:fromMin(g[0]),dur:g[1]-g[0],service:"",price:null,promo:null,taken:false,priceMode:"ask"},nd=db.collection("slots").doc();
          await nd.set(rec);if(nd.id){slots[nd.id]=Object.assign({id:nd.id},rec);ids.push(nd.id)}
        }
        if(plan[i][1].length)n++;delete addState.days[plan[i][0]];
      }
    }catch(e){er=e}
    daysBusy=false;
    if(ids.length)addState.lastDays={ids:ids,n:n||1,ts:Date.now()};
    toast(er?errMsg(er):tr("Opublikowane. Liczba dni: {0}.",[n]));render();
  }
  /* cofnięcie tylko tego, co przed chwilą dodano; terminów już zarezerwowanych nie ruszamy */
  async function undoDays(){
    var l=addState.lastDays;if(!l||daysBusy||!needWrite())return;daysBusy=true;var er=null,zost=0;
    for(var i=0;i<l.ids.length;i++){var x=slots[l.ids[i]];if(!x)continue;if(isTaken(x)||slotBooking(x.id)){zost++;continue}
      try{await db.doc("slots/"+x.id).delete();delete slots[x.id]}catch(e){er=e}}
    daysBusy=false;addState.lastDays=null;toast(er?errMsg(er):zost?tr("Cofnięte. Zarezerwowane terminy zostały."):tr("Cofnięte."));render();
  }
  function renderAdd(v,s){
    if(addState.multi&&!qmode()){renderDays(v,s);return}
    var hasSvc=true;
    if(!(addState.day>=0))addState.day=0;
    if(!addState.picked&&addState.day===0)addState.day=autoDay(s);
    var selDate=dateOf(addState.day),closed=closedOn(s,selDate),hol=holidayName(selDate),inWin=addState.day<NDAYS;
    var dayInfo='<div class="selday"><b>'+esc(dayDate(addState.day))+'</b>'+(hol?' <span class="tag holtag">'+esc(hol)+'</span>':'')+'</div>';
    var wk=weeklyClosed(s,selDate),wkOnly=closed&&wk&&!closedManual(s,selDate);
    var closeTx=wkOnly?tr("Otwórz salon tego dnia"):closed?tr("Otwórz ten dzień"):tr("Zamknięte (święto, urlop)"),u=pr(),seg=u?"":addModeSeg(),ti=u?tr("Dodaj wolny termin"):tr("Dodaj termin last minute");
    var closeBtn=qmode()?'':'<button class="btn ghost sm" type="button" data-closeday="1">'+closeTx+'</button>';
    /* v198: po zmianie miesiąca strzałką wybranego dnia nie widać – formularz wraca dopiero po dotknięciu dnia, żeby nie dodać terminu w innym miesiącu */
    if(!calSees(addState.day)){
      v.innerHTML='<h2>'+ti+'</h2><div class="card pad addcard">'+seg+calHtml(s)+'<p class="note">'+tr("Wybierz dzień w kalendarzu")+'</p></div>'+(u?uMozl(s,''):walkRow(s));
      return;
    }
    if(closed||!inWin){
      v.innerHTML='<h2>'+ti+'</h2>'+(u?'':'<p class="sub">'+tr("Wybierz dzień w kalendarzu")+'</p>')+'<div class="card pad addcard">'+seg+calHtml(s)+dayInfo+
        '<p class="note'+(closed?' warn':'')+'">'+(wkOnly?tr("W profilu salonu ten dzień tygodnia jest zamknięty. Jeśli wyjątkowo pracujesz, otwórz salon tego dnia."):closed?tr("Salon jest tego dnia zamknięty. Klienci nie zobaczą terminów z tego dnia."):tr("Terminy last minute dodajesz na najbliższe 14 dni. Ten dzień możesz już teraz oznaczyć jako zamknięty."))+'</p><div class="btn-row">'+closeBtn+'</div></div>'+(u?uMozl(s,''):walkRow(s));
      return;
    }
    var dayAll=ownSlots().filter(function(x){return x.date===selDate&&!isPast(x)}).sort(sortSlots);
    var dayExtra=(hol?'<p class="hint">'+tr("Święto: {0}. Jeśli salon nie pracuje, oznacz dzień jako zamknięty.",[esc(hol)])+'</p>':'');
    /* lista terminów wybranego dnia pod formularzem – świeżo opublikowany termin wyróżniony */
    var last=addState.last&&addState.last.date===selDate&&Date.now()-addState.last.ts<180000?addState.last:null;
    var rows=dayAll.map(function(x){var nw=last&&x.time===last.time&&x.dur===last.dur;
      return '<div class="pubrow'+(nw?' new':'')+'"><b>'+esc(x.time)+'–'+endOf(x)+'</b><span class="publ">'+esc(slotLabel(x))+'</span>'+(nw?'<span class="pill free">✓ '+tr("Opublikowany")+'</span>':pill(stateOf(x)))+'</div>'});
    if(last&&!dayAll.some(function(x){return x.time===last.time&&x.dur===last.dur}))rows.push('<div class="pubrow new"><b>'+esc(last.time)+'–'+esc(last.end)+'</b><span class="publ">'+esc(last.label)+'</span><span class="pill free">✓ '+tr("Opublikowany")+'</span></div>');
    var pubHtml='<div class="card pad pubday" id="pubday"><h3>'+tr("Twoje terminy – {0}",[esc(dayDate(addState.day))])+'</h3>'+
      (last?'<p class="pubok">✓ '+tr("Termin {0}–{1} został opublikowany. Klienci już go widzą.",[esc(last.time),esc(last.end)])+'</p>':'')+
      (rows.length?rows.join(""):'<p class="meta" style="margin:0">'+tr("Na ten dzień nie masz jeszcze terminów.")+'</p>')+
      '<p style="margin:10px 0 0"><button class="link" type="button" data-snav="mine">'+tr("Wszystkie moje terminy")+' →</button></p></div>';
    if(!addState.time){var dt=defTimes(s,addState.day);addState.time=dt.time;addState.to=dt.to}
    if(!addState.to||toMin(addState.to)<=toMin(addState.time))addState.to=fromMin(Math.min(toMin(addState.time)+120,23*60+45));
    var range=addState.kind==="range",lab='<span style="display:block;font-weight:500;font-size:14px;margin-bottom:4px">';
    var html='<h2>'+ti+tipB(tr("Termin znika sam po godzinie lub gdy oznaczysz go jako zajęty. Liczba w kółku to Twoje wolne terminy tego dnia, a dni zamknięte klienci widzą jako nieczynne."))+'</h2>'+
      '<form id="addForm" class="card pad addcard" novalidate>'+seg+
      calHtml(s)+(u&&addState.day<2&&!addState.inny&&!addState.cal&&!hol?'':dayInfo)+dayExtra+(u?'<p class="ukrok"><span>2</span>'+(range?tr("W jakich godzinach masz wolne?"):tr("Jaka usługa i o której?"))+'</p>':'')+
      (hasSvc&&!(u&&range)?'<div class="field">'+lab.replace('<span ','<span class="lrt" ')+tr("Rodzaj terminu")+'</span><div class="seg" role="group" aria-label="'+tr("Rodzaj terminu")+'">'+[["range",tr("Wolne godziny")],["svc",tr("Konkretna usługa")]].map(function(k){return '<button type="button" data-akind="'+k[0]+'" aria-pressed="'+(addState.kind===k[0])+'">'+k[1]+'</button>'}).join("")+'</div></div>':'');
    if(!range)html+=uGodz(s);
    if(range){
      html+='<div class="two oddo"><div class="field"><label class="f" for="at">'+tr("Od")+'</label><select id="at">'+timeOpts(addState.time)+'</select></div>'+
        '<div class="field"><label class="f" for="at2">'+tr("Do")+'</label><select id="at2">'+timeOpts(addState.to)+'</select></div></div>';
    }else{
      var svcs=allSvc(s);
      if(!addState.svc||!svcs.some(function(x){return String(x.id)===String(addState.svc)}))addState.svc=String(svcs[0].id);
      if(pr()&&svcs.length>1&&svcs.length<=8)html+='<div class="usvc" role="group" aria-label="'+tr("Usługa")+'">'+svcs.map(function(x){return '<button type="button" data-usvc="'+esc(x.id)+'" aria-pressed="'+(String(x.id)===String(addState.svc))+'">'+esc(svcName(x.name))+'</button>'}).join("")+'</div>';
      var addAsk=modeOf(svcs.filter(function(x){return String(x.id)===String(addState.svc)})[0])==="ask";
      html+='<div class="'+(noPrice(s)?'two':'row3')+'"><div class="field"><label class="f" for="at">'+tr("Godzina")+'</label><select id="at">'+timeOpts(addState.time)+'</select></div>'+
        '<div class="field"><label class="f" for="as">'+tr("Usługa")+'</label><select id="as">'+svcs.map(function(x){return '<option value="'+esc(x.id)+'"'+(String(x.id)===String(addState.svc)?' selected':'')+'>'+esc(svcName(x.name))+(noPrice(s)?'':' ('+priceLabel(x)+')')+'</option>'}).join("")+'</select></div>'+
        (noPrice(s)?'':'<div class="field"><label class="f" for="ap">'+(addAsk?tr("Zniżka (%)"):tr("Cena promocyjna (zł)"))+'</label><input id="ap" inputmode="decimal" placeholder="'+tr("opcjonalnie")+'" value="'+esc(addState.promo)+'"></div>')+'</div>'+
        (addAsk&&!noPrice(s)?'<p class="hint" style="margin:-4px 0 12px">'+tr("Bez ceny możesz podać zniżkę w %, np. 30.")+'</p>':'');
    }
    html+='<p class="err" id="aerr" hidden></p><p class="hint aprev" id="aprev" style="margin:0 0 12px"></p><div class="btn-row spread"><button class="btn" type="submit">'+tr("Opublikuj termin")+'</button>'+(u?'':closeBtn)+'</div></form>'+(u?uMozl(s,closeTx):'')+
      (hasSvc?'':'<p class="hint">'+tr("Terminy z usługą i ceną dodasz po uzupełnieniu cennika w „Profil”.")+'</p>')+pubHtml+(u?"":walkRow(s));
    v.innerHTML=html;
    addPrev(s);
    if(last&&!last.shown){last.shown=true;setTimeout(function(){var e=$("pubday");if(e)e.scrollIntoView({behavior:"smooth",block:"center"})},60)}
  }
  function addPrev(s){
    var el0=$("aprev"); if(!el0)return;
    /* podgląd z ikoną oka: „tak zobaczy klient” */
    var el={set textContent(t){el0.title=tr("Tak zobaczy klient");el0.innerHTML=t?ic(IC2_EYE)+'<span>'+esc(t)+(outH?' <b class="outh">'+tr("Uwaga: poza godzinami otwarcia ({0}–{1}).",[fromMin(oh.a),fromMin(oh.b)])+'</b>':'')+'</span>':""}};
    var oh=hoursOn(s,dateOf(addState.day)),osv=addState.kind==="range"?null:allSvc(s).filter(function(x){return String(x.id)===String(addState.svc)})[0];
    var outH=!!(oh&&addState.time&&(toMin(addState.time)<oh.a||(osv?toMin(addState.time)+(+osv.dur||0):toMin(addState.to))>oh.b));
    if(addState.kind==="range"){
      if(!addState.time||!addState.to){el.textContent="";return}
      el.textContent=s.booking?tr(noPrice(s)?"{0} {1}–{2} · wolne godziny · klient wybierze godzinę":"{0} {1}–{2} · wolne godziny · klient wybierze usługę i godzinę",[DAYS[addState.day],addState.time,addState.to]):noPrice(s)?tr("{0} {1}–{2} · wolne godziny · usługa przez telefon",[DAYS[addState.day],addState.time,addState.to]):tr("{0} {1}–{2} · wolne godziny · usługa i cena przez telefon",[DAYS[addState.day],addState.time,addState.to]);
      return;
    }
    var sv=allSvc(s).filter(function(x){return String(x.id)===String(addState.svc)})[0];
    if(!sv||!addState.time){el.textContent="";return}
    if(noPrice(s)){el.textContent=tr("{0} {1}–{2} · {3}",[DAYS[addState.day],addState.time,fromMin(toMin(addState.time)+sv.dur),svcName(sv.name)]);return}
    var pc=promoCheck(sv,addState.promo),fake={price:sv.price,priceMode:modeOf(sv),promo:pc.err?null:pc.promo,promoPct:pc.err?null:pc.pct};
    el.textContent=tr("{0} {1}–{2} · {3} · {4}",[DAYS[addState.day],addState.time,fromMin(toMin(addState.time)+sv.dur),svcName(sv.name),priceText(fake)]);
  }
  async function submitAdd(){
    if(!needWrite())return;
    var s=salons[sid()],err=$("aerr"),t=addState.time,range=addState.kind==="range";
    function bad(m){err.textContent=m;err.hidden=false}
    if(!t)return bad(tr("Wpisz godzinę rozpoczęcia."));
    if(!(addState.day>=0&&addState.day<NDAYS))return bad(tr("Wybierz dzień z najbliższych 14 dni."));
    if(closedOn(s,dateOf(addState.day)))return bad(tr("Salon jest tego dnia zamknięty. Wybierz inny dzień."));
    var sv=null,pc={promo:null,pct:null},a=toMin(t),b;
    if(range){
      b=toMin(addState.to);
      if(!(b>a))return bad(tr("Godzina „Do” musi być późniejsza niż „Od”."));
      if(b-a>1080)return bad(tr("Zakres może mieć najwyżej 18 godzin."));
      if(addState.day===0&&b<=nowMin())return bad(tr("Ten zakres już minął. Wybierz późniejsze godziny albo inny dzień."));
    }else{
      sv=allSvc(s).filter(function(x){return String(x.id)===String(addState.svc)})[0];
      if(!sv)return bad(tr("Wybierz usługę."));
      if(addState.day===0&&a<=nowMin())return bad(tr("Ta godzina już minęła. Wybierz późniejszą godzinę albo inny dzień."));
      if(noPrice(s))pc={promo:null,pct:null};else{pc=promoCheck(sv,addState.promo);if(pc.err)return bad(pc.err)}
      b=a+sv.dur;
    }
    var date=dateOf(addState.day);
    var ov=ownBusy().filter(function(x){return x.date===date&&a<toMin(x.time)+x.dur&&toMin(x.time)<b})[0];
    if(ov)return bad(tr("Ten czas nachodzi na termin {0}–{1} ({2}). Wybierz inną godzinę.",[ov.time,endOf(ov),slotLabel(ov)]));
    try{
      var rec;
      if(range)rec={salonId:sid(),date:date,time:t,dur:b-a,service:"",price:null,promo:null,taken:false,priceMode:"ask"};
      else{
        rec={salonId:sid(),date:date,time:t,dur:sv.dur,service:sv.name,price:sv.price==null?null:sv.price,promo:pc.promo,taken:false};
        if(modeOf(sv)!=="exact")rec.priceMode=modeOf(sv);
        if(pc.pct!=null)rec.promoPct=pc.pct;
        if(noPrice(s)){rec.price=null;rec.promo=null;rec.priceMode="ask";delete rec.promoPct}
      }
      if(qmode()){var nid=await window.FLM_QUICK.add(qt.tok,rec);slots[nid]=Object.assign({id:nid},rec)}
      else{var nd=db.collection("slots").doc();await nd.set(rec);if(nd.id){slots[nd.id]=Object.assign({id:nd.id},rec)}}
      addState.last={date:date,time:t,dur:rec.dur,end:fromMin(a+rec.dur),label:range?tr("Wolne godziny"):svcName(sv.name),ts:Date.now()};
      toast(tr("Termin opublikowany: {0} {1}.",[DAYS[addState.day].toLowerCase(),t+(range?"–"+addState.to:"")]));
      try{localStorage.setItem("flm_ost_"+sid(),JSON.stringify({kind:range?"range":"svc",svc:range?"":String(addState.svc),time:t,to:range?addState.to:"",promo:range?"":addState.promo}))}catch(e){}
      addState.time="";addState.to="";addState.promo="";addState.touched=false;addState.picked=true;renderSalon();
    }catch(e){toast(errMsg(e))}
  }

  /* --- moje terminy --- */
  function stateOf(x){return isPast(x)?"past":(isTaken(x)?"taken":"free")}
  function pill(st){return st==="free"?'<span class="pill free">'+tr("Wolny")+'</span>':st==="taken"?'<span class="pill booked">'+tr("Zajęty")+'</span>':'<span class="pill past">'+tr("Minął")+'</span>'}
  function slotRow(x){
    var st=stateOf(x);
    if(editState&&editState.id===x.id&&st!=="past")return editHtml(x);
    return '<div class="srow'+(st==="past"?' dim':'')+'"><div class="t">'+esc(x.time)+'</div><div class="sv">'+(isRange(x)?'<div>'+tr("Wolne godziny")+' <span class="meta">· '+esc(x.time)+'–'+endOf(x)+'</span></div><div class="meta">'+(noPrice(salons[sid()])?tr("bez usługi"):tr("bez usługi i ceny"))+'</div>':'<div>'+esc(svcName(x.service))+' <span class="meta">· '+x.dur+' min</span></div>'+(noPrice(salons[curId])?'':'<div class="meta price">'+priceHtml(x)+(modeOf(x)==="ask"&&x.promoPct?'<span class="off">−'+x.promoPct+'%</span>':'')+'</div>'))+'</div>'+
      '<div class="act btn-row">'+pill(st)+(slotBooking(x.id)?'<span class="pill bkp">'+esc(tr("rezerwacja: {0}",[slotBooking(x.id).nick]))+'</span>':'')+(st==="taken"&&visOf(x.id)?'<span class="pill bkp">'+esc(tr("wizyta: {0}",[visOf(x.id).name]))+'</span><button class="btn ghost sm" type="button" data-visgo="'+esc(visOf(x.id).date)+'">'+tr("Kalendarz")+'</button>':st==="free"?'<button class="btn sm" data-stake="'+esc(x.id)+'" type="button">'+tr("Zajęty")+'</button>'+(qmode()?'':'<button class="btn ghost sm" data-sedit="'+esc(x.id)+'" type="button">'+tr("Edytuj")+'</button>')+'<button class="btn ghost sm" data-sdel="'+esc(x.id)+'" type="button">'+tr("Usuń")+'</button>':st==="taken"?'<button class="btn ghost sm" data-sfree="'+esc(x.id)+'" type="button">'+tr("Znów wolny")+'</button>'+(qmode()?'':'<button class="btn ghost sm" data-sedit="'+esc(x.id)+'" type="button">'+tr("Edytuj")+'</button>')+'<button class="btn ghost sm" data-sdel="'+esc(x.id)+'" type="button">'+tr("Usuń")+'</button>':'')+'</div></div>';
  }
  function renderMine(v){
    var list=ownSlots().filter(function(x){var o=slotOff(x);return o>=0&&o<NDAYS}).sort(sortSlots),html='<h2>'+tr("Moje terminy")+'</h2>'+(pr()?'':'<div class="note" id="statsBox" hidden></div>')+'<p class="sub">'+tr("Klient umówił się przez telefon? Wpisz go w kalendarzu przyciskiem „Dodaj wizytę”.")+'</p>';
    if(!list.length){v.innerHTML=html+'<p class="empty">'+tr("Brak terminów. Dodaj pierwszy w „Dodaj termin”.")+'</p>'+(pr()?uStat():'');return}
    var free=list.filter(function(x){return stateOf(x)==="free"}).length;
    html+='<p class="hint" style="margin:-8px 0 0">'+tr("Widoczne dla klientów teraz:")+' <b>'+free+'</b></p>';
    DAYS.forEach(function(_,d){
      var rows=list.filter(function(x){return slotOff(x)===d});if(!rows.length)return;
      html+='<div class="daylab free d'+d+'">'+dayHead(d)+(closedOn(salons[sid()],dateOf(d))?' <span class="pill booked">'+tr("zamknięte")+'</span>':'')+'</div><div class="card pad" style="padding-top:4px;padding-bottom:4px">'+rows.map(slotRow).join("")+'</div>';
    });
    v.innerHTML=html+(pr()?uStat():'');
  }

  /* --- edycja terminu --- */
  function editSvcOpts(x,sel){
    var s=salons[sid()],o='<option value="cur"'+(sel==="cur"?" selected":"")+'>'+tr("Bez zmiany:")+' '+esc(svcName(x.service))+(noPrice(s)?'':' ('+priceLabel(x)+')')+'</option>';
    allSvc(s).forEach(function(v){o+='<option value="'+esc(v.id)+'"'+(String(v.id)===String(sel)?" selected":"")+'>'+esc(svcName(v.name))+(noPrice(s)?'':' ('+priceLabel(v)+')')+'</option>'});
    return o;
  }
  function rangeEditHtml(e){
    return '<div class="srow" style="grid-template-columns:minmax(0,1fr)"><form id="editForm" class="book" novalidate><h3 style="font-size:16px;margin-bottom:10px">'+tr("Edytuj wolne godziny")+'</h3>'+
      '<div class="field"><span style="display:block;font-weight:500;font-size:14px;margin-bottom:4px">'+tr("Dzień")+'</span><div class="seg days" id="edaySeg" role="group" aria-label="'+tr("Dzień")+'">'+
      DAYS.map(function(d,i){return '<button type="button" data-eday="'+i+'" aria-pressed="'+(e.day===i)+'">'+d+'</button>'}).join("")+'</div></div>'+
      '<div class="two"><div class="field"><label class="f" for="et">'+tr("Od")+'</label><select id="et">'+timeOpts(e.time)+'</select></div>'+
      '<div class="field"><label class="f" for="et2">'+tr("Do")+'</label><select id="et2">'+timeOpts(e.to)+'</select></div></div>'+
      '<p class="err" id="eerr" hidden></p><div class="btn-row"><button class="btn sm" type="submit">'+tr("Zapisz zmiany")+'</button><button class="btn ghost sm" type="button" data-secancel="1">'+tr("Anuluj")+'</button></div></form></div>';
  }
  function editHtml(x){
    var e=editState;if(e.range)return rangeEditHtml(e);
    var em=e.svc==="cur"?modeOf(x):modeOf(allSvc(salons[sid()]).filter(function(v){return String(v.id)===String(e.svc)})[0]);
    return '<div class="srow" style="grid-template-columns:minmax(0,1fr)"><form id="editForm" class="book" novalidate><h3 style="font-size:16px;margin-bottom:10px">'+tr("Edytuj termin")+'</h3>'+
      '<div class="field"><span style="display:block;font-weight:500;font-size:14px;margin-bottom:4px">'+tr("Dzień")+'</span><div class="seg days" id="edaySeg" role="group" aria-label="'+tr("Dzień")+'">'+
      DAYS.map(function(d,i){return '<button type="button" data-eday="'+i+'" aria-pressed="'+(e.day===i)+'">'+d+'</button>'}).join("")+'</div></div>'+
      '<div class="'+(noPrice(salons[sid()])?'two':'row3')+'"><div class="field"><label class="f" for="et">'+tr("Godzina")+'</label><select id="et">'+timeOpts(e.time)+'</select></div>'+
      '<div class="field"><label class="f" for="es">'+tr("Usługa")+'</label><select id="es">'+editSvcOpts(x,e.svc)+'</select></div>'+
      (noPrice(salons[sid()])?'':'<div class="field"><label class="f" for="ep">'+(em==="ask"?tr("Zniżka (%)"):tr("Cena promocyjna (zł)"))+'</label><input id="ep" inputmode="decimal" placeholder="'+(em==="ask"?tr("brak zniżki"):tr("brak promocji"))+'" value="'+esc(e.promo)+'"></div>')+'</div>'+
      '<p class="err" id="eerr" hidden></p><div class="btn-row"><button class="btn sm" type="submit">'+tr("Zapisz zmiany")+'</button><button class="btn ghost sm" type="button" data-secancel="1">'+tr("Anuluj")+'</button></div></form></div>';
  }
  async function submitEdit(){
    if(!needWrite())return;
    var e=editState,x=e&&slots[e.id],s=salons[sid()],err=$("eerr");
    function bad(m){err.textContent=m;err.hidden=false}
    if(!x){editState=null;render();return}
    if(e.range){
      var a2=toMin(e.time),b2=toMin(e.to);
      if(!(b2>a2))return bad(tr("Godzina „Do” musi być późniejsza niż „Od”."));
      if(b2-a2>1080)return bad(tr("Zakres może mieć najwyżej 18 godzin."));
      if(e.day===0&&b2<=nowMin())return bad(tr("Ten zakres już minął. Wybierz późniejsze godziny albo inny dzień."));
      var date2=dateOf(e.day);
      if(closedOn(s,date2))return bad(tr("Salon jest tego dnia zamknięty. Wybierz inny dzień."));
      var ov2=ownBusy().filter(function(y){return y.id!==x.id&&y.date===date2&&a2<toMin(y.time)+y.dur&&toMin(y.time)<b2})[0];
      if(ov2)return bad(tr("Te godziny nachodzą na termin {0}–{1} ({2}). Wybierz inne godziny.",[ov2.time,endOf(ov2),slotLabel(ov2)]));
      var upd2={date:date2,time:e.time,dur:b2-a2};
      try{
        await db.doc("slots/"+x.id).update(upd2);
        slots[x.id]=Object.assign({},x,upd2);
        editState=null;toast(tr("Termin zaktualizowany."));render();
      }catch(er){toast(errMsg(er))}
      return;
    }
    var sv=e.svc==="cur"?{name:x.service,dur:x.dur,price:x.price,pm:modeOf(x)}:allSvc(s).filter(function(v){return String(v.id)===String(e.svc)})[0];
    if(!sv)return bad(tr("Wybierz usługę."));
    var t=e.time;
    if(!t)return bad(tr("Wybierz godzinę."));
    if(e.day===0&&toMin(t)<=nowMin())return bad(tr("Ta godzina już minęła. Wybierz późniejszą godzinę albo inny dzień."));
    var pc;if(noPrice(s))pc={promo:null,pct:null};else{pc=promoCheck(sv,e.promo);if(pc.err)return bad(pc.err)}
    var date=dateOf(e.day),a=toMin(t),b=a+sv.dur;
    if(closedOn(s,date))return bad(tr("Salon jest tego dnia zamknięty. Wybierz inny dzień."));
    var ov=ownBusy().filter(function(y){return y.id!==x.id&&y.date===date&&a<toMin(y.time)+y.dur&&toMin(y.time)<b})[0];
    if(ov)return bad(tr("Ten czas nachodzi na termin {0}–{1} ({2}). Wybierz inną godzinę.",[ov.time,fromMin(toMin(ov.time)+ov.dur),slotLabel(ov)]));
    var upd={date:date,time:t,dur:sv.dur,service:sv.name,price:sv.price==null?null:sv.price,promo:pc.promo};
    var md=modeOf(sv);
    if(md!=="exact"||pc.pct!=null||(x.priceMode&&x.priceMode!=="exact")||x.promoPct!=null){upd.priceMode=md;upd.promoPct=pc.pct}
    if(noPrice(s)){upd.price=null;upd.promo=null;upd.priceMode="ask";upd.promoPct=null}
    try{
      await db.doc("slots/"+x.id).update(upd);
      slots[x.id]=Object.assign({},x,upd);
      editState=null;toast(tr("Termin zaktualizowany."));render();
    }catch(er){toast(errMsg(er))}
  }

  /* --- profil --- */
  /* Godziny otwarcia: wt-pt podążają za poniedziałkiem, dopóki salon nie zmieni danego dnia ręcznie (hrsManual). */
  var hrsManual={};
  function sameHrs(a,b){return !!a.closed===!!b.closed&&(!!a.closed||(a.from===b.from&&a.to===b.to))}
  function hrsCopy(from,to){
    var f=$("hf"+from).value,t=$("ht"+from).value,c=$("hc"+from).checked;
    $("hc"+to).checked=c;
    if(f)timeSet($("hf"+to),f);
    if(t)timeSet($("ht"+to),t);
    $("hf"+to).disabled=c;$("ht"+to).disabled=c;
  }
  function hrsFollow(id){
    var m=/^h([ftc])(\d)$/.exec(id||"");if(!m)return;
    var i=parseInt(m[2],10);
    if(i>=1&&i<=4){hrsManual[i]=true;return}
    if(i!==0)return;
    if(m[1]!=="c"&&!$(id).value)return;
    for(var d=1;d<=4;d++){if(!hrsManual[d])hrsCopy(0,d)}
  }
  /* profil w zwijanych częściach; otwarte części zostają otwarte po odświeżeniu widoku */
  /* administrator: rezerwacje w aplikacji za salon (salon ma ten przełącznik w „Rezerwacje”) */
  function actSetHtml(s){
    return '<div class="card walkrow"><div class="nttx"><b>'+tr("Rezerwacje w aplikacji")+'</b><small>'+tr("Klienci mogą wysłać prośbę o termin. Potwierdza ją salon.")+'</small></div><button type="button" class="ntsw" role="switch" id="bkToggle" aria-checked="'+(s.booking?"true":"false")+'" aria-label="'+tr("Rezerwacje w aplikacji")+'"><span></span></button></div>';
  }
  function psec(k,t){return '<details class="card psec" data-psec="'+k+'"'+(psOpen[k]?' open':'')+'><summary>'+t+'</summary><div class="psb">'}
  document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.dataset&&d.dataset.psec)psOpen[d.dataset.psec]=d.open},true);
  function renderProfil(v,s){
    if(psOpen.dane==null&&!((s.phone||"").trim()&&(s.address||"").trim()))psOpen.dane=true;
    var hrs=s.hours&&s.hours.length===7?s.hours:WD.map(function(_,i){return {closed:i>=6,from:"09:00",to:"17:00"}});
    hrsManual={};for(var q=1;q<=4;q++){if(!sameHrs(hrs[q],hrs[0]))hrsManual[q]=true}
    if(!acting())setTimeout(function(){if($("qlCard"))qlLoad(curId)},0);
    v.innerHTML='<h2>'+tr("Profil salonu")+'</h2><p class="sub">'+tr("To widzą klienci.")+'</p><div class="list psecs">'+
    '<form id="profForm" data-for="'+esc(eid())+'" novalidate>'+psec("dane",tr("Dane salonu"))+
      '<div class="field"><label class="f" for="pn">'+tr("Nazwa salonu")+'</label><input id="pn" value="'+esc(s.name)+'"></div>'+catPick("pc_",catsOf(s))+
      '<div class="two"><div class="field"><label class="f" for="pa">'+tr("Adres")+tipB(tr("Ulica, numer i miejscowość po przecinku. Bez miejscowości przyjmujemy Radomsko."))+'</label><input id="pa" maxlength="200" value="'+esc(s.address)+'" placeholder="'+tr("Główna 5, Gidle")+'"></div>'+
      '<div class="field"><label class="f" for="pt">'+tr("Telefon")+'</label><input id="pt" inputmode="tel" maxlength="30" value="'+esc(s.phone)+'" placeholder="500 100 200"></div></div>'+
      '<div class="field"><label class="f" for="pd">'+tr("Opis")+'</label><textarea id="pd" rows="4" maxlength="400">'+esc(s.desc)+'</textarea></div>'+
      '<div class="field"><label class="f" for="pm">'+tr("Link do mapy")+'</label><input id="pm" maxlength="600" value="'+esc(s.mapUrl)+'" placeholder="https://maps.google.com/..."><p class="hint"><button class="link" id="mapGen" type="button">'+tr("Utwórz link z adresu")+'</button></p></div>'+
      '</div></details>'+psec("godz",tr("Godziny otwarcia"))+
      hrs.map(function(h,i){return '<div class="hrs"><span>'+WD[i]+'</span>'+timeSel('id="hf'+i+'" aria-label="'+WD[i]+' '+tr("od")+'"'+(h.closed?' disabled':''),h.from)+''+timeSel('id="ht'+i+'" aria-label="'+WD[i]+' '+tr("do")+'"'+(h.closed?' disabled':''),h.to)+''+
        '<div class="hx"><label class="chk" for="hc'+i+'"><input type="checkbox" id="hc'+i+'" '+(h.closed?'checked':'')+'> '+tr("zamknięte")+'</label>'+(i>=5?'<button type="button" class="link" data-hcopy="'+i+'">'+tr("Jak w poniedziałek")+'</button>':'')+'</div></div>'+(i===0?'<p class="hweek"><button class="btn ghost sm" type="button" data-hweek="1">'+tr("Tak samo od poniedziałku do piątku")+'</button></p>':'')}).join("")+
      '<h3 style="margin:18px 0 6px">'+tr("Klienci bez zapisów")+'</h3><label class="chk" for="pwk"><input type="checkbox" id="pwk"'+(s.walkin?' checked':'')+'> '+tr("Przyjmuję klientów od ręki")+'</label>'+
      '<p class="hint" style="margin:4px 0 0">'+tr("Salon widoczny w dni otwarcia, nawet bez terminów.")+tipB(tr("Zaznacz, jeśli zwykle masz wolne miejsca i nie chcesz dodawać terminów. W dni otwarcia pokażemy Twój salon na liście z godzinami otwarcia i dopiskiem „Przyjmuje od ręki – zadzwoń lub napisz SMS, żeby mieć pewność”. Terminy możesz dalej dodawać."))+'</p>'+
      '</div></details><div class="psave"><div class="btn-row"><button class="btn" type="submit">'+tr("Zapisz profil")+'</button><span class="tag" id="dirtyTag" hidden>'+tr("Niezapisane zmiany")+'</span></div><p class="hint" style="margin:8px 0 0">'+ich(IC2_OK,tr("zapisuje się samo"))+'</p></div></form>'+
    psec("cen",noPrice(s)?tr("Usługi"):tr("Cennik usług"))+'<div id="svcList"></div>'+
      '<form id="svcForm" novalidate style="margin-top:12px"><p class="svhead" id="svHead" hidden></p><div class="field"><label class="f" for="sn">'+tr("Nazwa usługi")+'</label><input id="sn" maxlength="80" placeholder="'+tr("np. Strzyżenie damskie, manicure hybrydowy")+'"></div>'+
      (noPrice(s)?'':'<div class="two"><div class="field"><label class="f" for="spm">'+tr("Cena")+'</label><select id="spm"><option value="exact">'+tr("Dokładna cena")+'</option><option value="from">'+tr("Od … zł")+'</option><option value="ask">'+tr("Ustalana w salonie")+'</option></select></div>'+
      '<div class="field" id="spw"><label class="f" for="sp">'+tr("Kwota (zł)")+'</label><input id="sp" inputmode="decimal" placeholder="90"></div></div>')+
      '<div class="btn-row"><button class="btn sm" type="submit">'+tr("Dodaj usługę")+'</button></div></form>'+
      '<p class="err" id="serr" hidden style="margin-top:8px"></p></div></details>'+
    psec("zdj",tr("Logo i zdjęcia"))+logoBoxHtml(s)+photoBoxHtml(s)+'</div></details>'+
    (s.slug?psec("qr",tr("Kod QR i link"))+'<div id="linkCard">'+linkCardHtml(s)+'</div>'+(s.approved===false||acting()?'':qlCardHtml())+'</div></details>':'<div id="linkCard"></div>'+(s.approved===false||acting()?'':qlCardHtml()))+'</div>';
    setDirty(false);
    renderSvc(s);
  }
  function logoBoxHtml(s){
    return '<div class="card pad" id="logoBox"><h3 style="margin-bottom:10px">'+tr("Logo salonu")+'</h3><div class="logorow">'+logoHtml(s,"big")+
      '<div><p class="hint" style="margin:0 0 10px">'+tr("Najlepiej kwadratowe.")+'</p>'+
      '<div class="btn-row"><label class="btn sm" for="logoIn">'+(s.logoUrl?tr("Zmień logo"):tr("Wybierz zdjęcie"))+'</label><input type="file" id="logoIn" class="vh" accept="image/*">'+
      (s.logoUrl?'<button class="btn ghost sm" type="button" id="logoDel">'+tr("Usuń logo")+'</button>':'')+'</div></div></div></div>';
  }
  function photoBoxHtml(s){
    function sec(k){
      var l=photosOf(s,k),max=PHOTO_MAX[k];
      return '<h3 style="margin:'+(k==="salon"?"0":"18px")+' 0 2px">'+kindName(k)+' <span class="meta">'+l.length+'/'+max+'</span></h3>'+
        '<p class="hint" style="margin:0 0 10px">'+(k==="salon"?tr("Wnętrze, fotele, recepcja."):tr("Efekty Waszej pracy."))+'</p>'+
        '<div class="phgrid">'+l.map(function(p){return '<div class="ph"><img src="'+esc(p.thumb||p.url)+'" alt="" loading="lazy"><button type="button" class="phdel" data-phdel="'+esc(p.id)+'" aria-label="'+tr("Usuń zdjęcie")+'">×</button></div>'}).join("")+
        (l.length<max?'<label class="ph phadd" for="phIn_'+k+'"><span aria-hidden="true">+</span>'+tr("Dodaj zdjęcia")+'</label><input type="file" id="phIn_'+k+'" class="vh" accept="image/*" multiple>':'')+'</div>';
    }
    return '<div class="card pad" id="photoBox">'+sec("salon")+sec("work")+'<p class="hint" style="margin-top:14px">'+tr("Tylko własne zdjęcia. Klient na zdjęciu – tylko za jego zgodą.")+'</p></div>';
  }
  function refreshPhotoBox(){var pid=eid();var el=$("photoBox"),s=salons[pid];if(!el||!s)return;var t=document.createElement("div");t.innerHTML=photoBoxHtml(s);el.parentNode.replaceChild(t.firstChild,el)}
  /* zmniejszanie zdjęć w przeglądarce: "fit" = dłuższy bok do size, "cover" = kwadrat przycięty do środka */
  async function resizeImage(img,size,mode){
    var w=img.naturalWidth,h=img.naturalHeight,c=document.createElement("canvas"),x=c.getContext("2d");
    if(mode==="cover"){var m=Math.min(w,h);c.width=c.height=Math.min(size,m);x.imageSmoothingQuality="high";x.drawImage(img,(w-m)/2,(h-m)/2,m,m,0,0,c.width,c.height)}
    else{var k=Math.min(1,size/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.fillStyle="#ffffff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(img,0,0,c.width,c.height)}
    function tb(t,q){return new Promise(function(r){c.toBlob(r,t,q)})}
    var b=await tb("image/webp",0.82);
    if(!b||b.type!=="image/webp")b=await tb("image/jpeg",0.84);
    if(!b)throw new Error("canvas");
    return b;
  }
  var photoBusy=false;
  async function uploadPhotos(kind,files){var pid=eid();
    if(!files.length||photoBusy||!needWrite())return;
    if(!window.FLM_STORAGE){toast(tr("Baza danych jest niedostępna."));return}
    var room=PHOTO_MAX[kind]-photosOf(salons[pid],kind).length;
    if(room<=0){toast(tr("Limit zdjęć w tej sekcji: {0}. Usuń któreś, żeby dodać nowe.",[PHOTO_MAX[kind]]));return}
    files=files.filter(function(f){return /^image\//.test(f.type||"")});
    if(!files.length){toast(tr("Wybierz plik ze zdjęciem."));return}
    var over=files.length>room;files=files.slice(0,room);
    photoBusy=true;var done=0,failed=false;
    try{
      for(var i=0;i<files.length;i++){
        toast(tr("Wgrywam zdjęcia {0}/{1}…",[i+1,files.length]));
        try{
          var img=await loadImg(files[i]);
          var full=await resizeImage(img,1400,"fit"),thumb=await resizeImage(img,360,"cover");
          try{URL.revokeObjectURL(img.src)}catch(e){}
          var up=await window.FLM_STORAGE.uploadPhoto(pid,full,thumb);
          var list=photosOf(salons[pid]).concat([{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),kind:kind,url:up.url,thumb:up.thumb}]);
          try{await db.doc("salons/"+pid).update({photos:list})}
          catch(e){window.FLM_STORAGE.removeFiles([up.url,up.thumb]);throw e}
          salons[pid]=Object.assign({},salons[pid],{photos:list});
          done++;refreshPhotoBox();
        }catch(e){failed=true;if(e&&e.code==="forbidden"){toast(errMsg(e));break}}
      }
    }finally{photoBusy=false}
    if(failed&&!done)toast(tr("Nie udało się wgrać zdjęcia. Spróbuj ponownie albo wybierz inne."));
    else if(over)toast(tr("Dodano zdjęcia: {0}.",[done])+" "+tr("Limit zdjęć w tej sekcji: {0}. Usuń któreś, żeby dodać nowe.",[PHOTO_MAX[kind]]));
    else if(done)toast(tr("Dodano zdjęcia: {0}.",[done])+(failed?" "+tr("Nie udało się wgrać zdjęcia. Spróbuj ponownie albo wybierz inne."):""));
  }
  async function deletePhoto(pid){var own=eid();
    var s=salons[own];if(!s||!needWrite())return;
    if(!window.confirm(tr("Usunąć to zdjęcie?")))return;
    var p=photosOf(s).filter(function(q){return q.id===pid})[0],list=photosOf(s).filter(function(q){return q.id!==pid});
    try{
      await db.doc("salons/"+own).update({photos:list});
      salons[own]=Object.assign({},s,{photos:list});
      if(p&&window.FLM_STORAGE)window.FLM_STORAGE.removeFiles([p.url,p.thumb]);
      refreshPhotoBox();toast(tr("Zdjęcie usunięte."));
    }catch(e){toast(errMsg(e))}
  }
  function refreshLogoBox(){var pid=eid();var el=$("logoBox"),s=salons[pid];if(!el||!s)return;var t=document.createElement("div");t.innerHTML=logoBoxHtml(s);el.parentNode.replaceChild(t.firstChild,el)}
  function loadImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){res(i)};i.onerror=function(){URL.revokeObjectURL(u);rej(new Error("img"))};i.src=u})}
  /* logo zmniejszamy w przeglądarce do 256×256 (całe, na białym tle), żeby plik był mały */
  async function shrinkImage(file,size){
    var img=await loadImg(file),w=img.naturalWidth,h=img.naturalHeight;
    if(!w||!h)throw new Error("img");
    var k=Math.min(size/w,size/h);
    var dw=Math.round(w*k),dh=Math.round(h*k),c=document.createElement("canvas");c.width=size;c.height=size;
    var x=c.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,size,size);x.imageSmoothingQuality="high";
    x.drawImage(img,Math.round((size-dw)/2),Math.round((size-dh)/2),dw,dh);
    try{URL.revokeObjectURL(img.src)}catch(e){}
    function tb(t,q){return new Promise(function(r){c.toBlob(r,t,q)})}
    var b=await tb("image/webp",0.86);
    if(!b||b.type!=="image/webp")b=await tb("image/jpeg",0.88);
    if(!b)throw new Error("canvas");
    return b;
  }
  var logoBusy=false;
  async function uploadLogo(file){var pid=eid();
    if(!file||logoBusy||!needWrite())return;
    if(!/^image\//.test(file.type||"")){toast(tr("Wybierz plik ze zdjęciem."));return}
    if(!window.FLM_STORAGE){toast(tr("Baza danych jest niedostępna."));return}
    logoBusy=true;toast(tr("Wgrywam logo…"));
    try{
      var blob=await shrinkImage(file,256),old=(salons[pid]||{}).logoUrl;
      var url=await window.FLM_STORAGE.uploadLogo(curId,blob);
      await db.doc("salons/"+pid).update({logoUrl:url});
      salons[pid]=Object.assign({},salons[pid],{logoUrl:url});
      if(old)window.FLM_STORAGE.removeLogo(old);
      refreshLogoBox();toast(tr("Logo zapisane."));
    }catch(e){toast(e&&e.code==="forbidden"?errMsg(e):tr("Nie udało się wgrać logo. Spróbuj ponownie albo wybierz inne zdjęcie."))}
    finally{logoBusy=false}
  }
  async function removeLogo(){var pid=eid();
    var s=salons[pid];if(!s||!s.logoUrl||!needWrite())return;
    if(!window.confirm(tr("Usunąć logo salonu?")))return;
    try{
      var old=s.logoUrl;
      await db.doc("salons/"+pid).update({logoUrl:""});
      salons[pid]=Object.assign({},s,{logoUrl:""});
      if(window.FLM_STORAGE)window.FLM_STORAGE.removeLogo(old);
      refreshLogoBox();toast(tr("Logo usunięte."));
    }catch(e){toast(errMsg(e))}
  }
  /* dzień zamknięty (święto, urlop): zapisywany w salons.closed_days jako lista dat RRRR-MM-DD */
  async function toggleClosed(ds){var pid=eid();
    if(!needWrite())return;
    var s=salons[pid];if(!s)return;
    var cur=closedList(s).filter(function(d){return offsetOf(String(d).replace(/^\+/,""))>=0}),wk=weeklyClosed(s,ds),closing=!closedOn(s,ds),list,own=[];
    if(closing){
      own=ownSlots().filter(function(x){return x.date===ds&&!isTaken(x)});
      if(own.length&&!window.confirm(tr("Tego dnia masz wolne terminy ({0}). Zostaną usunięte z oferty. Zamknąć dzień?",[own.length])))return;
      list=cur.filter(function(d){return d!=="+"+ds});
      if(!wk)list=list.concat([ds]);
    }else{
      list=cur.filter(function(d){return d!==ds});
      if(wk&&list.indexOf("+"+ds)<0)list=list.concat(["+"+ds]);
    }
    list.sort();
    try{
      await db.doc("salons/"+pid).update({closedDays:list});
      salons[pid]=Object.assign({},salons[pid],{closedDays:list});
      for(var i=0;i<own.length;i++){try{await db.doc("slots/"+own[i].id).delete();delete slots[own[i].id]}catch(e){}}
      toast(closing?tr("Dzień oznaczony jako zamknięty."):tr("Dzień znów jest otwarty."));
      renderSalon();
    }catch(e){toast(errMsg(e))}
  }
  var svEdit=null;
  function svFormMode(s){
    var f=$("svcForm");if(!f)return;var x=svEdit&&(s.services||[]).filter(function(a){return String(a.id)===svEdit})[0];if(svEdit&&!x)svEdit=null;
    var sub=f.querySelector("button[type=submit]"),can=$("svCancel");
    if(sub)sub.textContent=x?tr("Zapisz zmiany"):tr("Dodaj usługę");
    if(x){if(!can){can=document.createElement("button");can.type="button";can.id="svCancel";can.className="btn ghost sm";can.textContent=tr("Anuluj");sub.parentNode.appendChild(can)}}else if(can)can.remove();
    var h=$("svHead");if(h)h.textContent=x?tr("Edycja usługi:")+" "+x.name:"";if(h)h.hidden=!x;
  }
  function svStartEdit(id){var pid=eid();
    var s=salons[pid],x=(s.services||[]).filter(function(a){return String(a.id)===id})[0];if(!x)return;
    svEdit=String(x.id);renderSvc(s);
    $("sn").value=x.name;var pm=$("spm");if(pm){pm.value=x.pm||(x.price!=null?"exact":"ask");$("sp").value=x.price!=null?String(x.price).replace(".",","):"";var w=$("spw");if(w)w.hidden=pm.value==="ask"}
    var f=$("svcForm");if(f)f.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(function(){try{$("sn").focus()}catch(e){}},300);
  }
  function svReset(){var pid=eid();svEdit=null;var a=$("sn");if(a){a.value="";if($("sp"))$("sp").value="";if($("spm"))$("spm").value="exact";var w=$("spw");if(w)w.hidden=false}var er=$("serr");if(er)er.hidden=true;if(pid&&salons[pid])renderSvc(salons[pid])}
  function renderSvc(s){
    var el=$("svcList");if(!el)return;
    var l=s.services||[];
    var def='<div class="srow" style="grid-template-columns:minmax(0,1fr) auto"><div class="sv">'+esc(svcName(DEFAULT_SVC.name))+' <span class="tag">'+tr("Podstawowa")+'</span></div><div class="meta price">'+(noPrice(s)?'':'<b>'+tr("cena w salonie")+'</b>')+'</div></div>';
    el.innerHTML=def+l.map(function(x,i){return '<div class="srow svcrow'+(svEdit===String(x.id)?' editing':'')+'"><div class="sv">'+esc(x.name)+'</div><div class="meta price">'+(noPrice(s)?'':'<b>'+priceLabel(x)+'</b>')+'</div>'+
      '<div class="svbtns"><button class="btn ghost sm svmv" type="button" data-svmv="'+esc(x.id)+'" data-dir="-1"'+(i===0?' disabled':'')+' aria-label="'+tr("Przesuń wyżej")+'" title="'+tr("Przesuń wyżej")+'">↑</button><button class="btn ghost sm svmv" type="button" data-svmv="'+esc(x.id)+'" data-dir="1"'+(i===l.length-1?' disabled':'')+' aria-label="'+tr("Przesuń niżej")+'" title="'+tr("Przesuń niżej")+'">↓</button>'+
      '<button class="btn ghost sm" type="button" data-svedit="'+esc(x.id)+'">'+tr("Edytuj")+'</button><button class="btn danger sm" data-svcdel="'+esc(x.id)+'" type="button">'+tr("Usuń")+'</button></div></div>'}).join("");
    svFormMode(s);
  }
  /* --- anonimowe statystyki: odsłony i kliknięcia "Zadzwoń" (zliczane raz na wejście do aplikacji, nic nie zapisujemy na urządzeniu) --- */
  var viewTracked=false,callTracked={},smsTracked={},statsCache=null;
  function trackView(){if(viewTracked)return;viewTracked=true;try{if(window.FLM_STATS)window.FLM_STATS.view()}catch(e){}}
  function trackCall(id){if(!id||callTracked[id])return;callTracked[id]=true;try{if(window.FLM_STATS)window.FLM_STATS.call(id)}catch(e){}}
  function trackSms(id){if(!id||smsTracked[id])return;smsTracked[id]=true;try{if(window.FLM_STATS&&window.FLM_STATS.sms)window.FLM_STATS.sms(id)}catch(e){}}
  /* flm-v159: wyświetlenie salonu = jego karta była widoczna u klienta (min. połowa karty albo 40% ekranu przez 1 s), raz na salon na wejście do aplikacji;
     zbierane i wysyłane paczką; własny salon i administrator się nie liczą; nic nie zapisujemy na urządzeniu */
  var seenDone={},seenTimers={},seenQueue=[],seenFlushT=0,seenIO=null;
  function seenFlush(){seenFlushT=0;var q=seenQueue.splice(0,50);if(q.length)try{if(window.FLM_STATS&&window.FLM_STATS.seen)window.FLM_STATS.seen(q)}catch(e){}}
  function seenMark(id){if(!id||seenDone[id]||id===curId||isAdmin)return;seenDone[id]=true;seenQueue.push(id);if(!seenFlushT)seenFlushT=setTimeout(seenFlush,2000)}
  function seenObserve(){
    if(mode!=="client"||!("IntersectionObserver" in window))return;
    if(!seenIO)seenIO=new IntersectionObserver(function(en){en.forEach(function(e){var id=(e.target.id||"").replace(/^sal-/,"");if(!id||seenDone[id])return;
      var vh=(e.rootBounds&&e.rootBounds.height)||window.innerHeight||600;
      if(e.isIntersecting&&(e.intersectionRatio>=0.5||e.intersectionRect.height>=0.4*vh)){if(!seenTimers[id])seenTimers[id]=setTimeout(function(){delete seenTimers[id];seenMark(id)},1000)}
      else if(seenTimers[id]){clearTimeout(seenTimers[id]);delete seenTimers[id]}})},{threshold:[0,0.1,0.2,0.3,0.4,0.5,0.6,0.8,1]});
    seenIO.disconnect();
    document.querySelectorAll("article.scard[id^='sal-']").forEach(function(a){if(!seenDone[a.id.slice(4)])seenIO.observe(a)});
  }
  window.addEventListener("pagehide",seenFlush);
  function statsHtml(rows){
    var t=dateOf(0),w=dateOf(-6),C=[0,0,0],M=[0,0,0],V=[0,0,0],hasSms=rows.some(function(r){return r.sms!=null}),hasV=rows.some(function(r){return r.views!=null});
    rows.forEach(function(r){var n=r.count||0,m=r.sms||0,v=r.views||0;C[2]+=n;M[2]+=m;V[2]+=v;if(r.day>=w){C[1]+=n;M[1]+=m;V[1]+=v}if(r.day===t){C[0]+=n;M[0]+=m;V[0]+=v}});
    var th='style="text-align:right;padding:4px 0 4px 14px;font-weight:600"',td='style="text-align:right;padding:4px 0 4px 14px;font-variant-numeric:tabular-nums"',tl='style="text-align:left;padding:4px 0"';
    function row(lab,a,b){return '<tr><td '+tl+'>'+lab+'</td>'+[0,1,2].map(function(k){return '<td '+td+'>'+(b?'<b>'+a[k]+'</b>':a[k])+'</td>'}).join("")+'</tr>'}
    return '<b data-tiphost="1">'+tr(hasV?"Twój salon w aplikacji":"Kontakt od klientów przez aplikację")+tipB(tr(hasV?"Wyświetlenia: ile razy karta Twojego salonu pojawiła się na ekranie klienta (raz na wejście do aplikacji). Zadzwoń i SMS: ile razy klienci kliknęli te przyciski przy Twoim salonie.":"Ile razy klienci kliknęli przy Twoim salonie przycisk „Zadzwoń” albo „SMS”."))+'</b>'+
      '<table style="border-collapse:collapse;margin:8px 0 6px;min-width:260px"><thead><tr><th '+tl+'></th><th '+th+'>'+tr("Dziś")+'</th><th '+th+'>'+tr("7 dni")+'</th><th '+th+'>'+tr("30 dni")+'</th></tr></thead><tbody>'+
      (hasV?row(tr("Wyświetlenia"),V):'')+
      row(tr("Zadzwoń"),C)+(hasSms?row(tr("SMS"),M)+'<tr style="border-top:1px solid var(--line,#ddd)">'+row(tr("Razem kontakt"),[C[0]+M[0],C[1]+M[1],C[2]+M[2]],true).slice(4):'')+
      '</tbody></table>';
  }
  async function loadStats(){
    var box=$("statsBox");if(!box||!curId||!window.FLM_STATS)return;
    try{
      if(!statsCache||statsCache.id!==curId||Date.now()-statsCache.t>60000)statsCache={id:curId,t:Date.now(),rows:await window.FLM_STATS.callsFor(curId)};
      var b2=$("statsBox");if(b2){b2.innerHTML=statsHtml(statsCache.rows);b2.hidden=false}
    }catch(e){}
  }
  /* --- zachęta do zapisania aplikacji: po powrocie z rozmowy, raz na otwarcie, bez zapisu na urządzeniu --- */
  var deferredInstall=null,callPending=false,installShown=false,installOpen=false,installForced=false;
  function isStandalone(){try{return(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true}catch(e){return false}}
  function isIOS(){var ua=navigator.userAgent||"";return /iPad|iPhone|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}
  function isMobile(){return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")||isIOS()}
  /* odświeża tylko blok "Dodaj do ekranu głównego", bez przerysowywania całego widoku (żeby nie zgubić wpisanych danych) */
  function refreshAddHome(){
    var el=document.getElementById("addhome");
    if(!el){render();return}
    var t=document.createElement("div");t.innerHTML=addHomeHtml();
    var n=t.firstChild;
    if(n)el.parentNode.replaceChild(n,el);else el.parentNode.removeChild(el);
  }
  /* otwiera zachętę (raz na otwarcie aplikacji), np. po zalogowaniu salonu; zapisuje się dopiero po stuknięciu przez użytkownika */
  function openInstallCard(){
    if(isStandalone()||!isMobile()||installShown)return;
    installShown=true;installOpen=true;installForced=false;
    refreshAddHome();
    var el=document.getElementById("addhome");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start",behavior:"smooth"});
  }
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredInstall=e});
  window.addEventListener("appinstalled",function(){deferredInstall=null;installOpen=false;appInstalled=true;topInst=false;if(mode==="client")keepFocus(render);else refreshAddHome()});
  function hideInstallCard(){installOpen=false;refreshAddHome()}
  function showInstallCard(force){
    if(isStandalone())return;
    if(!force&&(installShown||mode!=="client"))return;
    var ios=isIOS();
    if(!force&&!ios&&!deferredInstall)return;
    /* Android z gotowym oknem systemowym: po kliknięciu przycisku otwieramy je od razu */
    if(force&&!ios&&deferredInstall){var p=deferredInstall;deferredInstall=null;try{p.prompt()}catch(x){}return}
    installShown=true;installOpen=true;installForced=!!force;
    refreshAddHome();
    var el=document.getElementById("addhome");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start",behavior:"smooth"});
  }
  function chromeIntent(){
    var h=location.host||"radomskolastminute.pl";
    return "intent://"+h+"/#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent("https://"+h+"/")+";end";
  }
  function installCardHtml(){
    var ios=isIOS(),canGo=!ios&&!!deferredInstall;
    var txt=ios?tr("W Safari stuknij <b>Udostępnij</b>, potem <b>Do ekranu początkowego</b>.")
      :canGo?tr("Znajdziesz ją potem jednym stuknięciem.")
      :tr("W menu przeglądarki wybierz <b>Dodaj do ekranu głównego</b> lub <b>Zainstaluj aplikację</b>.");
    /* Android bez okna instalacji: strona mogła się otworzyć z kodu QR w uproszczonym oknie (np. aparat, Google Lens),
     * gdzie menu nie ma tej opcji – przycisk otwiera ją w pełnej przeglądarce Chrome (zapamiętany salon zostaje) */
    var andr=!ios&&!canGo&&/Android/i.test(navigator.userAgent||"");
    if(andr)txt+=' '+tr("Jeśli w menu nie ma tej opcji (np. strona otworzyła się z kodu QR), dotknij <b>Otwórz w Chrome</b> i spróbuj tam.");
    return '<div class="installcard" role="region" aria-label="'+tr("Dodaj do ekranu głównego")+'"><b>'+tr("Dodaj aplikację do ekranu głównego")+'</b><p>'+txt+'</p>'+
      '<div class="btn-row">'+(canGo?'<button class="btn sm" type="button" id="instGo">'+tr("Dodaj do ekranu")+'</button>':'')+
      (andr?'<a class="btn sm" href="'+esc(chromeIntent())+'">'+tr("Otwórz w Chrome")+'</a>':'')+'<button class="btn ghost sm" type="button" id="instNo">'+(installForced?tr("Zamknij"):tr("Nie teraz"))+'</button></div></div>';
  }
  /* stały przycisk na pierwszej stronie, a zachęta pokazuje się tuż pod nim (ukryte, gdy aplikacja jest już otwarta z ekranu głównego) */
  function addHomeHtml(){
    if(isStandalone())return '';
    var extra=installOpen?installCardHtml():(mode==="salon"&&curId?'<p class="hint"><button class="link" type="button" id="shareBtn">'+tr("Wyślij sobie link")+'</button></p>':'');
    return '<div class="addhome" id="addhome"><button class="link addlink" type="button" id="addHome">'+ic('<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>')+tr("Dodaj aplikację do ekranu głównego")+'</button>'+extra+'</div>';
  }
  document.addEventListener("visibilitychange",function(){
    if(!document.hidden&&callPending){callPending=false;setTimeout(showInstallCard,500)}
  });
  function setDirty(v){profDirty=!!v;var t=$("dirtyTag");if(t)t.hidden=!profDirty}
  /* automatyczny zapis profilu: 1,5 s po ostatniej zmianie w formularzu (bez komunikatów; błędne dane czekają na poprawienie) */
  var profRev=0,profTimer=null;
  function profChanged(){
    profRev++;if(!profDirty)setDirty(true);
    clearTimeout(profTimer);
    profTimer=setTimeout(function(){
      if(!(profDirty&&profOn()))return;
      if(profSaving){profChanged();return}
      saveProfile({auto:true,quiet:true});
    },1500);
  }
  /* zapis profilu: wywoływany przyciskiem, a także automatycznie przy opuszczaniu zakładki */
  function saveProfile(opts){
    if(profSaving)return profSaving;
    profSaving=doSaveProfile(opts).then(function(r){profSaving=null;return r},function(){profSaving=null;return false});
    return profSaving;
  }
  async function guardLeave(go){
    if(profOn()&&profDirty){
      toast(tr("Zapisuję profil…"));
      var ok=await saveProfile({auto:true});
      if(!ok&&!window.confirm(tr("Profil nie został zapisany. Wyjść bez zapisywania zmian?")))return;
      setDirty(false);
    }
    go();
  }
  async function doSaveProfile(opts){var pid=eid();
    opts=opts||{};
    if(!needWrite())return false;
    if(!$("pn"))return true;
    var rev=profRev,s=salons[pid],n=$("pn").value.trim();
    if(!n){if(!opts.quiet)toast(tr("Nazwa salonu nie może być pusta.")+(opts.auto?tr(" Profil nie został zapisany."):""));return false}
    var cats=readCats("pc_");
    if(!cats.length){if(!opts.quiet)toast(tr("Wybierz co najmniej jeden rodzaj usług.")+(opts.auto?tr(" Profil nie został zapisany."):""));return false}
    var upd={name:n,nameKey:nameKey(n),category:cats.join(","),address:$("pa").value.trim(),phone:$("pt").value.trim(),desc:$("pd").value.trim(),mapUrl:$("pm").value.trim(),
      hours:WD.map(function(_,i){return {closed:$("hc"+i).checked,from:$("hf"+i).value||"09:00",to:$("ht"+i).value||"17:00"}})};
    if($("pwk")&&$("pwk").checked!==!!s.walkin)upd.walkin=$("pwk").checked;
    if(upd.address!==(s.address||"").trim()&&upd.mapUrl===(s.mapUrl||"").trim()&&upd.address)upd.mapUrl=mapLink(upd.address);
    if(upd.mapUrl&&!safeHref(upd.mapUrl)){toast(tr("Link do mapy musi zaczynać się od https://"));return}
    var btn=document.querySelector("#profForm button[type=submit]"),geoWarn="";
    if(btn)btn.disabled=true;
    try{
      if(!upd.address){upd.lat=null;upd.lng=null}
      else if(upd.address!==(s.address||"").trim()||legacyGeo(s)){
        if(opts.fast){upd.lat=null;upd.lng=null}
        else{
        var g=await geocode(upd.address);
        if(g){upd.lat=g.lat;upd.lng=g.lng;if(g.approx)geoWarn=tr(" Nie znaleziono dokładnego adresu, odległość liczymy do środka miejscowości.")}
        else{upd.lat=null;upd.lng=null;geoWarn=tr(" Nie znaleziono adresu, odległość nie będzie pokazywana. Wpisz ulicę, numer i miejscowość, np. Główna 5, Gidle.")}
        }
      }
      if(upd.nameKey!==s.nameKey&&!opts.fast){
        var f=await db.collection("salons").where("nameKey","==",upd.nameKey).limit(1).get();
        if(!f.empty&&f.docs[0].id!==pid){toast(tr("Salon o takiej nazwie już istnieje."));return false}
      }
      await db.doc("salons/"+pid).update(upd);
      salons[pid]=Object.assign({},s,upd);if($("salWho"))$("salWho").textContent=upd.name;var ab=pid===eid()&&acting()&&document.querySelector(".actbar b");if(ab)ab.textContent=upd.name;
      if(profRev===rev)setDirty(false);
      if(!opts.quiet)toast((opts.auto?tr("Profil zapisany automatycznie."):tr("Profil zapisany."))+geoWarn);
      return true;
    }catch(e){toast(errMsg(e));return false}
    finally{if(btn)btn.disabled=false}
  }
  async function saveServices(list,msg){var pid=eid();
    if(!needWrite())return;
    try{
      await db.doc("salons/"+pid).update({services:list});
      salons[pid]=Object.assign({},salons[pid],{services:list});
      if(pid===eid())renderSvc(salons[pid]);toast(msg);
    }catch(e){toast(errMsg(e))}
  }

  /* ---------- ASYSTENT (kotek Minutek, asystent.js) ----------
     Łącznik: kotek używa tych samych funkcji co przyciski, więc obowiązują go te same zabezpieczenia i komunikaty.
     Przed każdą zmianą pyta o potwierdzenie w swoim oknie, dlatego okienka window.confirm są tu pomijane. */
  function kotTak(fn){var c=window.confirm;window.confirm=function(){return true};try{return fn()}finally{window.confirm=c}}
  function kotErr(id){var e=$(id);return e&&!e.hidden&&e.textContent?e.textContent:($("toast")&&$("toast").classList.contains("on")?$("toast").textContent:tr("Nie udało się zapisać. Spróbuj ponownie."))}
  async function kotGo(v){
    if(profOn()&&profDirty){var ok=await saveProfile({auto:true,quiet:true});if(!ok)throw new Error(tr("Profil nie został zapisany."))}
    if(v==="rez")rezFrom="kal";mode="salon";sview=v;editState=null;render();if(v==="kontakt")ctLoad();
  }
  async function kotAdd(o){
    var s=salons[curId],ds=dateOf(o.day);
    if(!(o.day>=0&&o.day<NDAYS))return {err:tr("Wybierz dzień z najbliższych 14 dni.")};
    if(closedOn(s,ds))return {err:tr("Salon jest tego dnia zamknięty. Wybierz inny dzień.")};
    await kotGo("add");addState.multi=false;
    addState.kind=o.to?"range":"svc";addState.day=o.day;addState.picked=true;addState.touched=true;addState.time=o.time;addState.to=o.to||"";addState.svc=o.svc!=null?String(o.svc):addState.svc;addState.promo=o.promo!=null?String(o.promo).replace(".",","):"";
    renderSalon();var was=addState.last;await submitAdd();
    return addState.last!==was?{ok:true}:{err:kotErr("aerr")};
  }
  async function kotEdit(id,o){
    var x=slots[id];if(!x)return {err:tr("Tego terminu już nie ma.")};await kotGo("mine");
    editState={id:id,range:isRange(x),to:o.to||(o.time&&isRange(x)?fromMin(toMin(o.time)+x.dur):endOf(x)),day:o.day!=null?o.day:slotOff(x),time:o.time||x.time,svc:o.svc!=null?String(o.svc):"cur",
      promo:o.promo!=null?String(o.promo).replace(".",","):x.promoPct!=null?String(x.promoPct):x.promo!=null?String(x.promo).replace(".",","):""};
    render();await submitEdit();if(!editState)return {ok:true};var r={err:kotErr("eerr")};editState=null;render();return r;
  }
  async function kotSalon(upd){try{await db.doc("salons/"+curId).update(upd);salons[curId]=Object.assign({},salons[curId],upd);render();return {ok:true}}catch(e){return {err:errMsg(e)}}}
  window.FLM_KOT={
    prosbaZmiany:mvReq,wstecz:backSync,ostatni:uOst,
    ukryj:function(v){try{if(v)localStorage.setItem("flm_kot_ukryj","1");else localStorage.removeItem("flm_kot_ukryj")}catch(e){}keepFocus(render);if(window.FLM_PAINT_THEME)window.FLM_PAINT_THEME()},ukryty:kotUkryty,
    lang:function(){return LANG},rola:function(){return mode==="salon"?(curId?(isAdmin?"admin":"salon"):"login"):"klient"},gotowe:function(){return !!(ready.s&&ready.t)},
    salon:function(){return curId?salons[curId]:null},pomoc:{s:HELP_S,k:HELP_C},ndays:NDAYS,foto:PHOTO_MAX,
    esc:esc,dateOf:dateOf,offsetOf:offsetOf,toMin:toMin,fromMin:fromMin,nowMin:nowMin,svcName:svcName,priceLabel:priceLabel,priceText:priceText,modeOf:modeOf,noPrice:noPrice,allSvc:allSvc,promoCheck:promoCheck,
    closedOn:closedOn,hoursOn:hoursOn,holidayName:holidayName,isTaken:isTaken,isRange:isRange,isPast:isPast,endOf:endOf,slotLabel:slotLabel,slotBooking:slotBooking,
    moje:function(){return ownSlots().filter(function(x){var o=slotOff(x);return o>=0&&o<NDAYS&&!isPast(x)}).sort(sortSlots)},
    rez:async function(force){if(force){salBkBusy=false;await loadSalBk(true)}return (salBk||[]).slice()},prosby:async function(){if(!window.FLM_KOT.pr){salReqBusy=false;window.FLM_KOT.pr=loadSalReq(true).finally(function(){window.FLM_KOT.pr=null})}await window.FLM_KOT.pr;return rqOff?null:(salReq||[]).slice()},prosbaKiedy:rqWhenTxt,
    idz:kotGo,dodaj:kotAdd,zmien:kotEdit,
    zajety:async function(id,tk){if(!tk&&visOf(id))return {err:tr("Tę godzinę zajmuje wizyta z telefonu. Najpierw ją przesuń albo usuń.")};try{await db.doc("slots/"+id).update({taken:tk,booked:null});slots[id]=Object.assign({},slots[id],{taken:tk,booked:null});await kotGo("mine");if(!tk){salBkT=0;loadSalBk(true)}return {ok:true}}catch(e){return {err:errMsg(e)}}},
    usun:async function(id){try{await db.doc("slots/"+id).delete();delete slots[id];if(sview==="add"||sview==="mine")render();return {ok:true}}catch(e){return {err:errMsg(e)}}},
    znajdz:function(date,time){return ownSlots().filter(function(x){return x.date===date&&x.time===time})[0]},
    decyzja:async function(id,ok){try{var r=await window.FLM_BOOK.decide(id,ok);salBkT=0;await loadSalBk(true);return r==="confirmed"||r==="rejected"?{ok:true}:{err:tr("Ta prośba jest już nieaktualna.")}}catch(e){return {err:tr("Nie udało się zapisać odpowiedzi. Spróbuj ponownie.")}}},
    wizyty:async function(force){if(force)await loadVis();return salVis.slice()},wizytaTerminu:visOf,wizZapisz:visDo,wizUsun:visDel,
    przesunWizyte:async function(id,d,g,f){return mvDo(id,d,g,f)},
    odwolaj:async function(id){try{await window.FLM_BOOK.salonCancel(id);salBkT=0;await loadSalBk(true);return {ok:true}}catch(e){return {err:tr("Nie udało się odwołać. Spróbuj ponownie.")}}},
    wiadomosci:function(id){return window.FLM_BOOK.messages(id,0)},
    napisz:async function(id,txt){try{await window.FLM_BOOK.send(id,txt);salBkT=0;loadSalBk(true);return {ok:true}}catch(e){return {err:chatErrMsg(e)}}},czat:function(id){openChat(id,"salon")},
    propozycja:async function(id,d,t,n){var st;try{st=await window.FLM_BOOK.salonOffer(id,d,t,n)}catch(e){st="error"}loadSalReq(true);return st==="ok"?{ok:true}:{err:{closed:tr("Ta prośba jest już nieaktualna."),invalid:tr("Ta godzina już minęła albo jest niepoprawna."),limit:tr("Limit propozycji na dziś został wyczerpany."),outside:tr("Ta godzina nie pasuje do zakresu klienta (dzień, dzień tygodnia albo pora dnia).")}[st]||tr("Nie udało się wysłać. Spróbuj ponownie.")}},
    dzien:async function(ds,zamknij){if(closedOn(salons[curId],ds)===zamknij)return {ok:true};await kotGo("add");await kotTak(function(){return toggleClosed(ds)});return closedOn(salons[curId],ds)===zamknij?{ok:true}:{err:kotErr("aerr")}},
    zapisz:async function(upd,v){try{await kotGo(v||sview)}catch(e){return {err:e.message}}return kotSalon(upd)},
    staty:async function(){return await window.FLM_STATS.callsFor(curId)},
    doAdmina:async function(txt){try{await window.FLM_BOOK.contactSend(txt);ct.msgs=null;return {ok:true}}catch(e){return {err:ctErrMsg(e)}}},
    /* klient */
    wolne:function(){return allSlots().filter(function(x){var s=salons[x.salonId],o=slotOff(x);return s&&s.approved!==false&&!s.hidden&&pubOk(s)&&!isTaken(x)&&!isPast(x)&&!closedOn(s,x.date)&&o>=0&&o<NDAYS}).sort(sortSlots)},
    salony:function(){return Object.keys(salons).map(function(k){return salons[k]}).filter(function(s){return s.approved!==false&&!s.hidden})},salonId:function(id){return salons[id]},kategorie:catsOf,katNazwa:catName,moznaRez:canBook,rezerwuj:function(id){bkOpen(id)},tel:telHref,
    zalogowany:function(){return me.st==="client"},kto:function(){return isAdmin?"admin":curId?"salon":me.st==="client"?"klient":"nikt"},nazwaSalonu:function(){var s=curId&&salons[curId];return s?s.name:""},nick:function(){return me.nick},loguj:function(){bk={open:true,slot:null,step:"auth",mode:"register",err:"",busy:false};paintBk()},
    mojeBk:async function(){myBkBusy=false;await loadMyBk(true);return (myBk||[]).slice()},mojePr:async function(){myReqBusy=false;await loadMyReq(true);return rqOff?null:(myReq||[]).slice()},czatK:function(id){openChat(id,"client")},
    wyborGodzin:function(id){var x=slots[id],s=x&&salons[x.salonId];return s?rangeChoices(s,x).map(function(v){return {v:v,g:rangeStarts(x,+v.dur)}}):[]},
    rezerwujK:async function(id,svc,time){var x=slots[id];try{if(x&&isRange(x))await window.FLM_BOOK.bookRange(id,svc||"default",time);else{await window.FLM_BOOK.book(id);if(x)slots[id]=Object.assign({},x,{taken:true})}myBkT=0;loadMyBk(true);if(mode==="client")render();return {ok:true}}catch(e){return {err:bkErrMsg(e)}}},
    odwolajK:async function(id){try{await window.FLM_BOOK.cancel(id);myBkT=0;loadMyBk(true);return {ok:true}}catch(e){return {err:e&&e.code==="too_late"?tr("Tej wizyty nie można już odwołać w aplikacji – zadzwoń do salonu."):tr("Nie udało się odwołać. Spróbuj ponownie.")}}},
    prosbaNowa:async function(v){var st;try{st=await window.FLM_BOOK.reqCreate(v)}catch(e){st="error"}if(st==="ok"){myReqT=0;loadMyReq(true);return {ok:true}}return {err:{too_many:tr("Masz już 2 aktywne prośby w tej branży (albo 4 łącznie). Zamknij jedną w „Moje rezerwacje” i spróbuj ponownie."),too_fast:tr("Odczekaj minutę i spróbuj ponownie."),limit:tr("Wysłano już 5 próśb w ciągu doby. Spróbuj jutro."),invalid:tr("Sprawdź usługę i termin (po 21:00 wybierz jutro)."),blocked:tr("Twoje konto jest zablokowane."),not_client:tr("Zaloguj się na konto klienta.")}[st]||tr("Nie udało się wysłać. Spróbuj ponownie za chwilę.")}},
    prosbaZamknij:async function(id){try{await window.FLM_BOOK.reqClose(id);loadMyReq(true);return {ok:true}}catch(e){return {err:tr("Nie udało się. Spróbuj ponownie.")}}},
    przyjmijK:async function(id,sid){var st;try{st=await window.FLM_BOOK.reqAccept(id,sid)}catch(e){st="error"}loadMyReq(true);if(st==="booked"){myBkT=0;loadMyBk(true)}return st==="booked"||st==="ok"?{ok:true,rez:st==="booked"}:{err:{closed:tr("Ta prośba jest już nieaktualna."),invalid:tr("Ta godzina już minęła albo jest za blisko."),no_offer:tr("Ta propozycja jest już nieaktualna."),limit:tr("Masz już 2 aktywne rezerwacje w tej branży (albo 4 łącznie). Odwołaj jedną albo zadzwoń do salonu."),blocked:tr("Nie możesz przyjąć tej propozycji.")}[st]||tr("Nie udało się. Spróbuj ponownie.")}},
    klient:function(v){mode="client";cview=v;render()},szukam:function(){mode="client";render();rqOpen()},dzwonek:function(){ntOpen()},/* administrator */
    admin:{
      listy:adminLists,terminy:slotCount,usd:function(x){return ((x.tok_we||0)*AI_CENA[0]+(x.tok_wy||0)*AI_CENA[1])/1e6},
      dane:async function(){adminRepT=0;await loadReports();adm.busy=false;await admLoadList(true);var l=adminLists();return {czeka:l.pend,ok:l.ok,naduz:l.rep,klienci:adminReq.slice(),wiad:(adm.list||[]).slice(),
        cicho:l.ok.map(function(s){return {s:s,r:adminAct[s.id]}}).filter(function(x){return x.r&&actDays(x.r)>=3&&!(x.r.push_devices>0&&x.r.reminder_count<3)}).map(function(x){return {s:x.s,dni:actDays(x.r)}}).sort(function(a,b){return b.dni-a.dni})}},
      staty:function(){return window.FLM_ADMIN.stats()},ai:function(){return window.FLM_ADMIN.ai()},
      zatwierdz:async function(id,v){await setApproved(id,v);return !!(salons[id]&&salons[id].approved===v)},
      odpisz:async function(uid,txt){try{await window.FLM_BOOK.adminReply(uid,txt);adm.msgs=null;admLoadList(true);return true}catch(e){return false}},
      idz:function(v){var b;mode="salon";if(v.indexOf("act:")===0){b=document.createElement("button");b.dataset.actfor=v.slice(4);b.hidden=true;$("app").appendChild(b);b.click();b.remove();return}
        actFor=null;adm.sel=null;adm.msgs=null;if(v.indexOf("czat:")===0){adm.sel=v.slice(5);adm.draft="";adm.err="";v="adm-msg"}sview=v;render();window.scrollTo(0,($("app").offsetTop||0)-10)}
    },trybSalon:function(){mode="salon";render()},instaluj:function(){showInstallCard(true)}
  };

  /* ---------- zdarzenia ---------- */
  /* po wyjściu z aplikacji (ukrycie karty, zablokowanie ekranu, zamknięcie) zapisujemy profil od razu, bez ustalania położenia */
  function autosaveOnExit(){
    if(profDirty&&profOn())saveProfile({auto:true,fast:true,quiet:true});
  }
  document.addEventListener("visibilitychange",function(){if(document.hidden)autosaveOnExit()});
  window.addEventListener("pagehide",autosaveOnExit);
  document.addEventListener("click",function(e){
    var t=e.target,b;
    var openMore=document.querySelectorAll("details.more[open]");for(var mi=0;mi<openMore.length;mi++)if(!openMore[mi].contains(t)||t.closest(".menu button"))openMore[mi].open=false;
    if((b=t.closest("[data-call]"))){trackCall(b.dataset.call);callPending=true}
    if((b=t.closest("[data-sms]"))){trackSms(b.dataset.sms);callPending=true}
    if((b=t.closest("[data-lang]"))){var nl=b.dataset.lang;if(nl!==LANG&&(nl==="pl"||nl==="en"))guardLeave(function(){setLang(nl)});return}
    if(t.closest("#addHomeTop")){
      if(!isIOS()&&deferredInstall){var tp=deferredInstall;deferredInstall=null;try{tp.prompt()}catch(x){}return}
      topInst=!topInst;installForced=true;installOpen=false;keepFocus(render);return}
    if(t.closest("#addHome")){if(topInst){topInst=false;render()}showInstallCard(true);return}
    if(t.closest("#instNo")){if(topInst){topInst=false;keepFocus(render);return}hideInstallCard();return}
    if(t.closest("#instGo")){var ip=deferredInstall;deferredInstall=null;if(ip){try{ip.prompt()}catch(x){}}installOpen=false;if(topInst){topInst=false;keepFocus(render);return}refreshAddHome();return}
    if((b=t.closest("[data-aok]"))){setApproved(b.dataset.aok,true);return}
    if((b=t.closest("[data-aitryb]"))){aiTrybSet(b.dataset.aitryb);return}
    if((b=t.closest("[data-arej]"))){if(window.confirm(tr("Odrzucić ten salon? Jego profil i terminy zostaną usunięte. Konto logowania usuniesz w Supabase (Authentication → Users).")))rejectSalon(b.dataset.arej);return}
    if((b=t.closest("[data-ahide]"))){var hs=salons[b.dataset.ahide];if(hs){var nv=!hs.hideAllowed;if(window.confirm(nv?tr("Zezwolić temu salonowi na ukrycie się ze wspólnej listy? Zrób to tylko na wyraźną prośbę salonu."):tr("Cofnąć zgodę? Salon od razu wróci na wspólną listę.")))setHideAllowed(b.dataset.ahide,nv)}return}
    if((b=t.closest("[data-asms]"))){var ss=salons[b.dataset.asms];if(ss){var sv=!ss.smsOff;if(!sv||window.confirm(tr("Wyłączyć SMS-y do salonu {0}? Klienci będą mogli do niego tylko zadzwonić.",[ss.name])))setSmsOff(b.dataset.asms,sv)}return}
    if((b=t.closest("[data-ahold]"))){if(window.confirm(tr("Wstrzymać ten salon? Zniknie z listy klientów.")))setApproved(b.dataset.ahold,false);return}
    if((b=t.closest("[data-aclr]"))){clearReports(b.dataset.aclr);return}
    if((b=t.closest("[data-report]"))){reportSalon(b.dataset.report);return}
    if((b=t.closest("[data-mode]"))){var nm=b.dataset.mode;guardLeave(function(){mode=nm;if(upr()&&!isAdmin){if(nm==="client")cview="find";else if(curId){sview="start";editState=null}try{window.scrollTo(0,0)}catch(x){}}render()});return}
    if((b=t.closest("[data-cday]"))){dayF=b.dataset.cday;render();return}
    if((b=t.closest("[data-book]"))){bkOpen(b.dataset.book);return}
    if((b=t.closest("[data-chat]"))){openChat(b.dataset.chat,mode==="salon"?"salon":"client");return}
    if(t.closest("#termsOk")){termsAccept(false);return}
    if(t.closest("#termsAll")){termsAccept(true);return}
    if(t.id==="termsNtf"||t.id==="termsAi"){if(t.id==="termsNtf")termsNtf=t.checked;else termsAi=t.checked;keepFocus(termsPaint);return}
    if(t.closest("#termsRead")){termsRead=!termsRead;termsPaint();var tb=$("termsBody");if(tb&&termsRead)tb.focus({preventScroll:true});return}
    if(t.closest("[data-chatclose]")){closeChat();return}
    if((b=t.closest("[data-mic]"))){micToggle(b.dataset.mic);return}
    if(t.closest("[data-ctopen]")){ctOpen();return}
    if(t.closest("[data-ctclose]")){ctClose();return}
    if((b=t.closest("[data-admopen]"))){adm.sel=b.dataset.admopen;adm.msgs=null;adm.draft="";adm.err="";micStop();render();window.scrollTo(0,Math.min(window.scrollY,($("app").offsetTop||0)));return}
    if(t.closest("[data-admback]")){adm.sel=null;adm.msgs=null;micStop();admLoadList(true);render();return}
    if((b=t.closest("[data-block]"))){setBlock(b.dataset.block==="1");return}
    if(t.closest("[data-bkclose]")){bkClose();return}
    if(t.closest("#bkSwitch")){bk.mode=bk.mode==="register"?"login":"register";bk.err="";paintBk();return}
    if(t.closest("#bkSend")){bkSend();return}
    if(t.closest("#wizBtn")){cview="moje";render();loadMyBk(true);window.scrollTo(0,($("app").offsetTop||0)-10);return}
    if(t.closest("#bkGoMine")){bkClose();mode="client";cview="moje";myBkT=0;render();window.scrollTo(0,($("app").offsetTop||0)-10);return}
    if(t.closest("[data-rqopen]")){rqOpen();return}
    if(t.closest("[data-rqx]")){rqClose();return}
    if((b=t.closest("[data-rqgrp]"))){rqRead();rq.grp=b.dataset.rqgrp;paintRq();return}
    if((b=t.closest("[data-rqday]"))){rqRead();rq.day=+b.dataset.rqday;paintRq();return}
    if((b=t.closest("[data-rqpart]"))){rqRead();rq.part=b.dataset.rqpart;paintRq();return}
    if((b=t.closest("[data-rqmode]"))){rqRead();rq.mode=b.dataset.rqmode;rq.err="";paintRq();return}
    if((b=t.closest("[data-rqrange]"))){rqRead();rq.range=+b.dataset.rqrange;paintRq();return}
    if((b=t.closest("[data-rqwd]"))){rqRead();var w=+b.dataset.rqwd,ix=rq.wdays.indexOf(w);if(ix>=0)rq.wdays.splice(ix,1);else rq.wdays.push(w);rq.wdays.sort();if(rq.wdays.length===7)rq.wdays=[];paintRq();return}
    if((b=t.closest("[data-rqwdq]"))){rqRead();var q=b.dataset.rqwdq;rq.wdays=q==="15"?[1,2,3,4,5]:q==="67"?[6,7]:[];paintRq();return}
    if((b=t.closest("[data-rqpm]"))){rqRead();var pm=b.dataset.rqpm,jx=rq.parts.indexOf(pm);if(jx>=0)rq.parts.splice(jx,1);else rq.parts.push(pm);if(rq.parts.length===3)rq.parts=[];paintRq();return}
    if((b=t.closest("[data-szukf]"))){szukF=b.dataset.szukf;keepFocus(render);return}
    if(t.closest("#rqSend")){rqSend();return}
    if((b=t.closest("[data-rqclose]"))){rqCloseReq(b.dataset.rqclose);return}
    if((b=t.closest("[data-rqacc]"))){rqAccept(b.dataset.rqacc);return}
    if((b=t.closest("[data-rqedit]"))){rqEdit[b.dataset.rqedit]=true;keepFocus(render);return}
    if((b=t.closest("[data-rqoffer]"))){rqOffer(b.dataset.rqoffer);return}
    if(t.closest("#bkLoginOpen")){bk={open:true,slot:null,step:(me.st==="salon"||me.st==="other"||curId)?"salon":"auth",mode:"login",err:"",busy:false};paintBk();return}
    if(t.closest("#cLogout")){clientLogout();return}
    if((b=t.closest("[data-bkcancel]"))){bkCancel(b.dataset.bkcancel);return}
    if((b=t.closest("[data-calopen]"))){calOpen=calOpen===b.dataset.calopen?"":b.dataset.calopen;keepFocus(render);return}
    if((b=t.closest("[data-calics]"))){calDl(b.dataset.calics);return}
    if(t.closest("#bkToggle")){bkToggle();return}
    if((b=t.closest("[data-bkok]"))){bkDecide(b.dataset.bkok,true);return}
    if((b=t.closest("[data-bkno]"))){bkDecide(b.dataset.bkno,false);return}
    if(t.closest("#walkSw")){walkSet();return}
    if((b=t.closest("[data-rcal]"))){if(!b.disabled){rcal.d=b.dataset.rcal;keepFocus(render)}return}
    if((b=t.closest("[data-rcalnav]"))){rcal.m=Math.max(-1,Math.min(5,rcal.m+parseInt(b.dataset.rcalnav,10)));keepFocus(render);return}
    if(t.closest("#histBtn")){histOn=!histOn;keepFocus(render);return}
    if((b=t.closest("[data-mvask]"))){mvOpen(b.dataset.mvask,{cl:true});return}
    if((b=t.closest("[data-mvacc]"))){mvAccept(b);return}
    if((b=t.closest("[data-bkmove]"))){mvOpen(b.dataset.bkmove);return}
    if(t.closest("[data-mvclose]")){mvClose();return}
    if(t.closest("[data-visclose]")){visClose();return}
    if(t.closest("#visAdd")){visOpen(null);return}
    if((b=t.closest("[data-vised]"))){var ve=salVis.filter(function(x){return x.id===b.dataset.vised})[0];if(ve)visOpen(ve);return}
    if((b=t.closest("[data-visdel]"))){visAskDel(b.dataset.visdel);return}
    if((b=t.closest("[data-visgo]"))){rcalGo(b.dataset.visgo);sview="kal";render();return}
    if(t.closest("#brandHome")){e.preventDefault();goHome();return}
    if(t.closest("#bkSalonOut")){salonOutThenClient(t.closest("#bkSalonOut"));return}
    if((b=t.closest("[data-bkscancel]"))){bkSalonCancel(b.dataset.bkscancel);return}
    if((b=t.closest("[data-cview]"))){if(cview!==b.dataset.cview){cview=b.dataset.cview;render();window.scrollTo(0,Math.min(window.scrollY,($("app").offsetTop||0)))}return}
    if((b=t.closest("[data-ccat]"))){catF=b.dataset.ccat;render();return}
    if(t.closest("#catClear")){catF="all";catQ="";render();return}
    if((b=t.closest("[data-catopen]"))){var co=b.dataset.catopen;catOpen[co]=!catOpen[co];keepFocus(render);var bb=document.querySelector('[data-catopen="'+co+'"]');if(bb)bb.focus();return}
    if((b=t.closest("[data-catgo]"))){var cg=b.dataset.catgo;cview="find";dayF="all";render();var el=document.getElementById("sal-"+cg);if(el&&el.scrollIntoView)el.scrollIntoView({block:"start"});return}
    if((b=t.closest("[data-copy]"))){
      var num0=b.dataset.copy;
      try{navigator.clipboard.writeText(num0).then(function(){toast(tr("Numer skopiowany: ")+num0)},function(){toast(tr("Nie udało się skopiować. Numer salonu: ")+num0)})}
      catch(er){toast(tr("Nie udało się skopiować. Numer salonu: ")+num0)}
      return;
    }
    if(t.closest("#gps")){locate(true);render();return}
    if(t.closest("#reportBtn,#emptyReport")){
      contactOpen=!contactOpen;if(contactOpen){pitchOpen=false;reqState.sent=false;reqState.err=""}render();
      if(contactOpen){var cb=document.getElementById("contactbox");if(cb&&cb.scrollIntoView)cb.scrollIntoView({block:"center"})}
      return;
    }
    if(t.closest("#reqAgain")){reqState.sent=false;render();return}
    if(t.closest("#mySalonClear")){setMySlug("");try{history.replaceState(history.state,"",appUrl())}catch(e){}render();return}
    if(t.closest("#lnkCopy")){var su=salonLink(salons[eid()]);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(su).then(function(){toast(tr("Link skopiowany."))},function(){toast(su)});else toast(su);return}
    if(t.closest("#lnkShare")){var sh=salons[eid()];navigator.share({title:sh.name,text:tr("Wolne terminy")+" – "+sh.name,url:salonLink(sh)}).catch(function(){});return}
    if(t.closest("#lblPdf")){downloadLabel(salons[eid()],"pdf");return}
    if(t.closest("#lblPng")){downloadLabel(salons[eid()],"png");return}
    var lbs=t.closest("[data-lbl]");if(lbs){try{localStorage.setItem("flm_lbl",lbs.getAttribute("data-lbl"))}catch(e){}paintLblPrev(salons[eid()]);return}
    var albl=t.closest("[data-albl]");if(albl){downloadLabel(salons[albl.getAttribute("data-albl")],"pdf",albl.getAttribute("data-sty"));return}
    if(t.closest("#aref")){if(sview==="adm-stat")stLoad(true);if(sview==="adm-ann"){ann.list=null;annAdmLoad()}adminRepT=0;loadReports();toast(tr("Odświeżam zgłoszenia…"));return}
    if((b=t.closest("[data-areqok]"))){deleteReq(b.dataset.areqok,true);return}
    if((b=t.closest("[data-areqno]"))){if(window.confirm(tr("Odrzucić to zgłoszenie? Zostanie usunięte z listy.")))deleteReq(b.dataset.areqno,false);return}
    if((b=t.closest("[data-addmulti]"))){addState.multi=!!b.dataset.addmulti;addState.calM=null;renderSalon();return}
    if((b=t.closest("[data-daysall]"))){daysAll(!!b.dataset.daysall);return}
    if(t.closest("[data-daysundo]")){undoDays();return}
    if((b=t.closest("[data-akind]"))){addState.kind=b.dataset.akind;renderSalon();return}
    if((b=t.closest("[data-cal]"))){if(b.disabled)return;if(addState.multi&&!qmode()){var cd0=b.dataset.cal;dayTap(cd0);var cb=document.querySelector('[data-cal="'+cd0+'"]');if(cb)try{cb.focus({preventScroll:true})}catch(e){}return}var cpg=calPg();addState.day=offsetOf(b.dataset.cal);addState.calM=cpg;addState.calD=addState.day;addState.picked=true;if(!addState.touched){addState.time="";addState.to=""}renderSalon();return}
    if((b=t.closest("[data-calnav]"))){addState.calM=Math.max(0,Math.min(CAL_MONTHS-1,calPg()+parseInt(b.dataset.calnav,10)));addState.calD=addState.day;renderSalon();return}
    if(t.closest("[data-closeday]")){toggleClosed(dateOf(addState.day));return}
    if(t.closest("#logoDel")){removeLogo();return}
    if((b=t.closest("[data-ph]"))){openLb(b.dataset.ph,parseInt(b.dataset.phi,10)||0);return}
    if(t.closest("[data-lbclose]")&&!t.closest("img")){closeLb();return}
    if((b=t.closest("[data-lbstep]"))){stepLb(parseInt(b.dataset.lbstep,10));return}
    if((b=t.closest("[data-phdel]"))){deletePhoto(b.dataset.phdel);return}
    if((b=t.closest("[data-aphdel]"))){var ap=b.dataset.aphdel.split("|");adminDelPhoto(ap[0],ap[1]);return}
    if(t.closest("#pitchBtn,#emptyPitch")){
      pitchOpen=!pitchOpen;if(pitchOpen)contactOpen=false;render();
      if(pitchOpen){var pb=document.getElementById("pitchbox");if(pb&&pb.scrollIntoView)pb.scrollIntoView({block:"center"})}
      return;
    }
    if(t.closest("#closePitch")){pitchOpen=false;render();return}
    if(t.closest("#shareBtn")){shareApp();return}
    if(t.closest("#logout")){guardLeave(function(){salonLogout();render()});return}
    if(t.id==="switchMode"){loginMode=loginMode==="register"?"login":"register";renderLogin();return}
    if((b=t.closest("[data-snav]"))){var nv=b.dataset.snav;if(nv===sview)return;if(nv.indexOf("adm-")===0)adminRepT=0;guardLeave(function(){micStop();if(nv==="rez")rezFrom=sview==="wiecej"?"wiecej":"kal";if(nv==="mine")mineFrom=sview==="start"?"start":"kal";if(nv==="kal"&&rcal.d<dateOf(0))rcal={d:"",m:0};sview=nv;editState=null;render();if(nv==="kontakt")ctLoad();if(nv==="adm-msg")admLoadList(true)});return}
    if((b=t.closest("[data-sedit]"))){
      var ex=slots[b.dataset.sedit];if(!ex)return;
      editState={id:ex.id,range:isRange(ex),to:endOf(ex),day:slotOff(ex),time:ex.time,svc:"cur",promo:ex.promoPct!=null?String(ex.promoPct):(ex.promo!=null?String(ex.promo).replace(".",","):"")};render();return;
    }
    if(t.closest("[data-secancel]")){editState=null;render();return}
    if((b=t.closest("[data-eday]"))&&editState){editState.day=parseInt(b.dataset.eday,10);document.querySelectorAll("#edaySeg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});return}
    if((b=t.closest("[data-sday]"))){addState.day=parseInt(b.dataset.sday,10);document.querySelectorAll("#daySeg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});addPrev(salons[sid()]);return}
    if((b=t.closest("[data-sdel]"))){
      if(!needWrite())return;var sid=b.dataset.sdel,x=slots[sid];if(!bkGuardSlot(sid))return;
      (qmode()?window.FLM_QUICK.remove(qt.tok,sid):db.doc("slots/"+sid).delete()).then(function(){delete slots[sid];toast(tr("Termin usunięty z oferty."));render()}).catch(function(er){toast(errMsg(er))});return;
    }
    if((b=t.closest("[data-stake]"))||(b=t.closest("[data-sfree]"))){
      if(!needWrite())return;var tk=!!b.dataset.stake,tid=b.dataset.stake||b.dataset.sfree;if(!tk&&!bkGuardSlot(tid))return;
      (qmode()?window.FLM_QUICK.setTaken(qt.tok,tid,tk):db.doc("slots/"+tid).update({taken:tk,booked:null})).then(function(){slots[tid]=Object.assign({},slots[tid],{taken:tk,booked:null});toast(tk?tr("Termin oznaczony jako zajęty i zniknął z oferty."):tr("Termin znów jest widoczny dla klientów."));render()}).catch(function(er){toast(errMsg(er))});return;
    }
    if(t.closest("[data-hweek]")){for(var hw=1;hw<=4;hw++)hrsCopy(0,hw);hrsManual={};setDirty(true);toast(tr("Godziny ustawione od poniedziałku do piątku."));return}
    if((b=t.closest("[data-hcopy]"))){hrsCopy(0,parseInt(b.dataset.hcopy,10));setDirty(true);return}
    if(t.id==="mapGen"){var a=$("pa").value.trim();if(!a){toast(tr("Najpierw wpisz adres."));return}$("pm").value=mapLink(a);setDirty(true);toast(tr("Link do mapy utworzony."));return}
    if((b=t.closest("[data-svedit]"))){svStartEdit(b.dataset.svedit);return}
    if(t.id==="svCancel"){svReset();return}
    if((b=t.closest("[data-svmv]"))){
      var s0=salons[eid()],l0=(s0.services||[]).slice(),i0=-1;l0.forEach(function(x,i){if(String(x.id)===b.dataset.svmv)i0=i});var j0=i0+parseInt(b.dataset.dir,10);
      if(i0<0||j0<0||j0>=l0.length)return;var tmp=l0[i0];l0[i0]=l0[j0];l0[j0]=tmp;
      saveServices(l0,tr("Kolejność zmieniona.")).then(function(){var nb=document.querySelector('[data-svmv="'+tmp.id+'"][data-dir="'+b.dataset.dir+'"]');if(nb&&!nb.disabled)nb.focus()});return;
    }
    if((b=t.closest("[data-svcdel]"))){if(svEdit===b.dataset.svcdel)svEdit=null;
      var s=salons[eid()];saveServices((s.services||[]).filter(function(x){return String(x.id)!==b.dataset.svcdel}),tr("Usługa usunięta z cennika. Opublikowane terminy zostają bez zmian."));return;
    }
  });
  document.addEventListener("change",function(e){
    var id=e.target.id;
    if(e.target.closest&&e.target.closest("#profForm"))profChanged();
    if(e.target.name==="vis"&&curId&&(!isAdmin||acting())&&salons[eid()]&&salons[eid()].hideAllowed){setVisibility(e.target.value==="1");return}
    if(id==="phIn_salon"||id==="phIn_work"){var pf=Array.prototype.slice.call(e.target.files||[]);e.target.value="";uploadPhotos(id.slice(5),pf);return}
    if(id==="logoIn"){var lf=e.target.files&&e.target.files[0];e.target.value="";uploadLogo(lf);return}
    if(id&&id.indexOf("hc")===0&&/^hc\d$/.test(id)){var i=id.slice(2);$("hf"+i).disabled=e.target.checked;$("ht"+i).disabled=e.target.checked;hrsFollow(id)}
    else if(id&&/^h[ft]\d$/.test(id))hrsFollow(id);
  });
  document.addEventListener("input",function(e){
    var id=e.target.id;
    if(id==="ctTxt")ct.draft=e.target.value;
    if(id==="admTxt")adm.draft=e.target.value;
    if(e.target.closest&&e.target.closest("#profForm"))profChanged();
    if(id&&/^h[ft]\d$/.test(id))hrsFollow(id);
    if(id==="spm"){var w0=$("spw");if(w0)w0.hidden=e.target.value==="ask";return}
    if(id==="catq"){catQ=e.target.value;var cl=$("catlist");if(cl)cl.innerHTML=catListHtml();return}
    if(id==="rn"){reqState.name=e.target.value;return}
    if(id==="ra"){reqState.addr=e.target.value;return}
    if(id==="rp"){reqState.phone=e.target.value;return}
    if(id==="rt"){reqState.note=e.target.value;return}
    if(id==="rw"){reqState.hp=e.target.value;return}
    if(editState&&id==="et"){
      editState.time=e.target.value;
      if(editState.range&&toMin(editState.to)<=toMin(editState.time)){editState.to=fromMin(Math.min(toMin(editState.time)+60,23*60+45));render()}
      return;
    }
    if(editState&&id==="et2"){editState.to=e.target.value;return}
    if(editState&&id==="es"){
      var xe=slots[editState.id],se=allSvc(salons[sid()]);
      function mo(v){return v==="cur"?modeOf(xe):modeOf(se.filter(function(y){return String(y.id)===String(v)})[0])}
      if(mo(editState.svc)!==mo(e.target.value))editState.promo="";
      editState.svc=e.target.value;render();return;
    }
    if(editState&&id==="ep"){editState.promo=e.target.value;return}
    if(id==="at"){
      addState.touched=true;addState.time=e.target.value;
      if(addState.kind==="range"&&toMin(addState.to)<=toMin(addState.time)){addState.to=fromMin(Math.min(toMin(addState.time)+60,23*60+45));renderSalon();return}
      addPrev(salons[sid()]);return;
    }
    if(id==="at2"){addState.touched=true;addState.to=e.target.value;addPrev(salons[sid()]);return}
    if(id==="as"){
      var sa=allSvc(salons[sid()]),oa=sa.filter(function(x){return String(x.id)===String(addState.svc)})[0],na=sa.filter(function(x){return String(x.id)===String(e.target.value)})[0];
      if(modeOf(oa)!==modeOf(na))addState.promo="";
      addState.svc=e.target.value;renderSalon();return;
    }
    if(id==="ap"){addState.promo=e.target.value;addPrev(salons[sid()])}
  });
  document.addEventListener("submit",function(e){
    var f=e.target;e.preventDefault();
    if(f.id==="loginForm"){doLogin();return}
    if(f.id==="bkAuth"){bkAuthSubmit();return}
    if(f.id==="mvForm"){mvSend();return}
    if(f.id==="chatForm"){sendChat();return}
    if(f.id==="ctForm"){ctSend();return}
    if(f.id==="admForm"){admSend();return}
    if(f.id==="addForm"){submitAdd();return}
    if(f.id==="daysForm"){submitDays();return}
    if(f.id==="reqForm"){submitRequest();return}
    if(f.id==="editForm"){submitEdit();return}
    if(f.id==="profForm"){saveProfile();return}
    if(f.id==="svcForm"){
      var s=salons[eid()],n=$("sn").value.trim(),d=DEFAULT_SVC.dur,pm=(noPrice(s)||!$("spm"))?"ask":$("spm").value,pr=pm==="ask"?null:num($("sp").value),er=$("serr");
      function bad(m){er.textContent=m;er.hidden=false}
      if(!n)return bad(tr("Wpisz nazwę usługi."));
      if(pm!=="ask"&&(pr==null||pr<=0))return bad(tr("Podaj kwotę w złotych, np. 90, albo wybierz „Ustalana w salonie”."));
      er.hidden=true;
      if(svEdit){
        var nl=(s.services||[]).map(function(x){return String(x.id)===svEdit?Object.assign({},x,{name:n,price:pr,pm:pm}):x});
        saveServices(nl,tr("Usługa zmieniona. Opublikowane terminy zostają bez zmian.")).then(svReset);return;
      }
      saveServices((s.services||[]).concat([{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:n,dur:d,price:pr,pm:pm}]),tr("Usługa dodana.")).then(svReset);
      return;
    }
  });

  /* statyczne teksty ze strony index.html (atrybuty data-i, data-ia) */
  function applyStatic(){
    var i,o,els;
    document.documentElement.lang=LANG;
    els=document.querySelectorAll("[data-i]");
    for(i=0;i<els.length;i++){o=ST[els[i].getAttribute("data-i")];if(o)els[i].innerHTML=o[LANG]}
    els=document.querySelectorAll("[data-ia]");
    for(i=0;i<els.length;i++){o=ST[els[i].getAttribute("data-ia")];if(o)els[i].setAttribute("aria-label",o[LANG])}
    els=document.querySelectorAll("[data-lang]");
    for(i=0;i<els.length;i++)els[i].setAttribute("aria-pressed",els[i].getAttribute("data-lang")===LANG?"true":"false");
    document.title=ST.title[LANG];
    var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute("content",ST.desc[LANG]);
    if(window.FLM_PAINT_THEME)window.FLM_PAINT_THEME();
    paintHero();
  }
  function setLang(l){
    LANG=l;
    try{localStorage.setItem("flm_lang",l)}catch(e){}
    setNames();applyStatic();
    var tb=$("toast");if(tb)tb.classList.remove("on");
    render();
    if($("termsSheet"))termsPaint();
    ntBell();if(nt.open)ntPaint();
  }
  /* --- pierwsze otwarcie: akceptacja informacji o prywatności i zasad korzystania.
     Zmiana TERMS_VER (np. po zmianie zasad) pokaże okno ponownie wszystkim. --- */
  var TERMS_VER="2026-12-26",termsRead=false,termsAi=false;
  function zgAi(){try{return localStorage.getItem("flm_kot_ai")||""}catch(e){return ""}}
  /* co można jeszcze zaproponować na tym telefonie; włączonych rzeczy nie pokazujemy drugi raz */
  function zgCo(){var pm=ntPerm(),p=ntGet();return {n:(pm==="default"||pm==="granted")&&!(pm==="granted"&&p.on&&(p.c||p.ask.s||p.ask.a)),ai:!!window.FLM_AI&&LANG==="pl"&&!kotUkryty()&&zgAi()!=="2"}}
  function termsOk(){try{return localStorage.getItem("flm_terms")===TERMS_VER}catch(e){return false}}
  function termsPaint(){
    var el=$("termsSheet");if(!el)return;var co=zgCo();
    var src=document.querySelector('#priv [data-l="'+LANG+'"]')||document.querySelector('#priv [data-l="pl"]');
    el.innerHTML='<div class="bkback"></div><div class="bkbox card pad termsbox" role="dialog" aria-modal="true" aria-labelledby="termsTitle" aria-describedby="termsTxt">'+
      '<div class="bktop"><h2 id="termsTitle">'+tr("Witaj w Last Minute Radomsko")+'</h2><div class="seg langsw" role="group" aria-label="Język / Language"><button type="button" data-lang="pl" aria-pressed="'+(LANG==="pl")+'" lang="pl">PL</button><button type="button" data-lang="en" aria-pressed="'+(LANG==="en")+'" lang="en">EN</button></div></div>'+
      '<p id="termsTxt">'+ichs([ich(IC2_OK,tr("Bezpłatna")),ich(IC2_OK,tr("Bez reklam")),ich(IC2_OK,tr("Bez podawania danych"))])+'</p>'+
      '<p><button class="link" type="button" id="termsRead" aria-expanded="'+termsRead+'" aria-controls="termsBody">'+(termsRead?tr("Ukryj informację o prywatności i zasady korzystania"):tr("Przeczytaj informację o prywatności i zasady korzystania"))+'</button></p>'+
      '<div id="termsBody" class="termsbody priv"'+(termsRead?'':' hidden')+' tabindex="0">'+(src?src.innerHTML:'')+'</div>'+
      (co.n||co.ai?'<fieldset class="zgody"><legend>'+tr("Zgody, jeśli chcesz")+'</legend>'+
        (co.n?'<label class="zgr" for="termsNtf"><input type="checkbox" id="termsNtf"'+(termsNtf?' checked':'')+'><span><b>'+tr("Powiadomienia")+'</b><small>'+tr("Wolne terminy, rezerwacje i wiadomości.")+'</small></span></label>':'')+
        (co.ai?'<label class="zgr" for="termsAi"><input type="checkbox" id="termsAi"'+(termsAi?' checked':'')+'><span><b>'+tr("Pomoc AI w asystencie Minutku")+'</b><small>'+tr("Twoje zdania przeczyta Google (Gemini), bez numerów telefonu i e-maili. Od salonu także nazwy usług i ustawienia. Odpowiedź AI może być błędna.")+'</small></span></label>':'')+'</fieldset>':'')+
      '<div class="btn-row zgb"><button class="btn" type="button" id="termsAll">'+(co.n||co.ai?tr("Akceptuję wszystko"):tr("Akceptuję"))+'</button>'+
      (co.n||co.ai?'<button class="btn ghost" type="button" id="termsOk">'+((co.n&&termsNtf)||(co.ai&&termsAi)?tr("Akceptuję wybrane"):tr("Akceptuję tylko zasady"))+'</button>':'')+'</div>'+
      '<p class="hint" style="margin-top:8px">'+tr("Tę informację znajdziesz też zawsze na dole strony.")+'</p></div>';
  }
  function termsShow(){
    if(termsOk()||$("termsSheet"))return;
    /* dotychczasowe osoby, które mają już wszystko włączone: nie pytamy drugi raz (treść zasad się nie zmieniła) */
    try{if(localStorage.getItem("flm_terms")==="2026-12-17"){var c0=zgCo();if(!c0.n&&!c0.ai){localStorage.setItem("flm_terms",TERMS_VER);return}}}catch(e){}
    if(document.querySelector(".intro")){setTimeout(termsShow,400);return}
    var el=document.createElement("div");el.id="termsSheet";el.className="bksheet termssheet";document.body.appendChild(el);document.body.classList.add("bk-open");
    termsPaint();setTimeout(function(){var b=$("termsAll");if(b)try{b.focus({preventScroll:true})}catch(e){}},60);
  }
  function termsAccept(all){
    var co=zgCo(),n=co.n&&(all||termsNtf),a=co.ai&&(all||termsAi),el=$("termsSheet"),p;
    try{localStorage.setItem("flm_terms",TERMS_VER);if(co.ai)localStorage.setItem("flm_kot_ai",a?"2":"0")}catch(e){}
    if(el)el.remove();
    if(!bk.open&&!chat.open&&!ct.open)document.body.classList.remove("bk-open");
    /* decyzja zapada tutaj, więc osobne okienka z pytaniem o powiadomienia już się nie pokażą; później: dzwonek u góry */
    p=ntGet();p.ask={c:1,s:1,a:1};ntSave(p);
    if(n)ntfEnable(true);
  }
  /* ---------- POWIADOMIENIA (flm-v151) ----------
     Jedna zgoda telefonu włącza wszystko (ON). Pytamy raz: nowy klient – w oknie powitalnym, dotychczasowy klient,
     salon i administrator – jednym okienkiem. Ustawienia: dzwonek w nagłówku (#ntfBtn) → okno #ntfSheet.
     localStorage "flm_ntf": {on, c:{terms,acct,scope,cats,salon}|null, soff:{idSalonu:1}, aoff, ask:{c,s,a}}
     c = zgoda klienta na tym telefonie (telefon salonu nie dostaje powiadomień o cudzych terminach). */
  Object.assign(EN,{
    "Bez zgody telefonu powiadomienia nie przyjdą. Zmienisz to później pod dzwonkiem u góry ekranu.": "Without your phone's permission, notifications won't arrive. You can change this later under the bell at the top of the screen.",
    "Chcesz wiedzieć od razu, gdy salon odpowie?": "Want to know right away when the salon replies?",
    "Co chcesz dostawać": "What you want to receive",
    "Dotknij ikony obok adresu strony (albo przytrzymaj ikonę aplikacji → „Informacje o aplikacji”), wybierz „Powiadomienia” → „Zezwalaj” i odśwież stronę.": "Tap the icon next to the page address (or press and hold the app icon → “App info”), choose “Notifications” → “Allow” and refresh the page.",
    "Dowiesz się od razu o nowej rezerwacji, wiadomości od klienta i kliencie, który szuka terminu.": "You'll know right away about a new booking, a message from a customer and a customer looking for an appointment.",
    "Dowiesz się od razu o nowych wolnych terminach i odpowiedzi salonu na rezerwację. Przypomnimy Ci też o wizycie.": "You'll know right away about new free slots and the salon's answer to your booking. We'll also remind you about your visit.",
    "Działa po zalogowaniu na konto klienta – włączy się samo.": "Works once you sign in to a customer account – it turns on by itself.",
    "Gdy salon doda wolny termin. Najwyżej jedno na godzinę z jednego salonu, nic między 21:00 a 8:00.": "When a salon adds a free slot. At most one per hour from a salon, nothing between 9 pm and 8 am.",
    "Jedno dotknięcie włącza wszystkie – potem możesz wyłączyć wybrane.": "One tap turns all of them on – then you can turn off the ones you don't want.",
    "Moje rezerwacje i wiadomości": "My bookings and messages",
    "Na iPhonie powiadomienia działają po dodaniu aplikacji do ekranu początkowego.": "On iPhone, notifications work after adding the app to the home screen.",
    "Na iPhonie powiadomienia działają w aplikacji dodanej do ekranu początkowego: w Safari dotknij „Udostępnij”, potem „Do ekranu początkowego”. Otwórz aplikację z nowej ikony i dotknij dzwonka u góry.": "On iPhone, notifications work in the app added to the home screen: in Safari tap “Share”, then “Add to Home Screen”. Open the app from the new icon and tap the bell at the top.",
    "Na razie nikt nie szuka terminu w Twojej branży. Gdy klient napisze, dostaniesz powiadomienie (8:00–21:00), jeśli powiadomienia są włączone (dzwonek u góry ekranu).": "Nobody is looking for an appointment in your category yet. When a customer writes, you'll get a notification (8:00–21:00) if notifications are on (bell at the top of the screen).",
    "Nowa prośba o rezerwację, wiadomość od klienta, „Klient szuka terminu” i przypomnienie, gdy przez 3 dni nie zmienisz terminów.": "A new booking request, a message from a customer, “Customer looking for an appointment” and a reminder when you haven't changed your slots for 3 days.",
    "Nowe wolne terminy": "New free slots",
    "O jakich terminach powiadamiać": "Which slots to notify about",
    "Otwórz Ustawienia → Powiadomienia → Last Minute Radomsko i włącz „Pozwalaj na powiadomienia”. Potem wróć tutaj.": "Open Settings → Notifications → Last Minute Radomsko and turn on “Allow Notifications”. Then come back here.",
    "Pokaż próbne powiadomienie": "Show a test notification",
    "Potwierdzenie albo odwołanie wizyty, wiadomość od salonu, propozycja na Twoje „Szukam terminu”.": "Visit confirmed or cancelled, a message from the salon, an offer for your “Looking for an appointment”.",
    "Powiadamiaj mnie o wolnych terminach i odpowiedziach salonów": "Notify me about free slots and salons' replies",
    "Powiadomienia": "Notifications",
    "Powiadomienia – jak to działa": "Notifications – how they work",
    "Powiadomienia na tym telefonie": "Notifications on this phone",
    "Powiadomienia są wyłączone": "Notifications are off",
    "Powiadomienia są zablokowane w ustawieniach telefonu.": "Notifications are blocked in your phone settings.",
    "Powiadomienia wyłączone na tym telefonie.": "Notifications turned off on this phone.",
    "Powiadomienia: wyłączone": "Notifications: off",
    "Powiadomienia: włączone": "Notifications: on",
    "Rezerwacje i klienci": "Bookings and customers",
    "Sprawy administratora": "Administrator matters",
    "Ta przeglądarka nie obsługuje powiadomień. Otwórz aplikację w Chrome albo Safari.": "This browser doesn't support notifications. Open the app in Chrome or Safari.",
    "Tej opcji nie da się jeszcze wyłączyć – baza czeka na aktualizację.": "This option can't be turned off yet – the database is waiting for an update.",
    "Tylko": "Only",
    "Ważne komunikaty od Last Minute Radomsko przychodzą rzadko, gdy powiadomienia są włączone.": "Important announcements from Last Minute Radomsko arrive rarely, when notifications are on.",
    "Wiadomości od salonów i klientów oraz poranne podsumowanie.": "Messages from salons and customers plus a morning summary.",
    "Wiadomości od salonów i klientów oraz poranne podsumowanie: nowe salony, zgłoszenia, salony do przypomnienia.": "Messages from salons and customers plus a morning summary: new salons, reports, salons to remind.",
    "Włączone": "On",
    "Włączyć powiadomienia?": "Turn on notifications?",
    "Zapisano.": "Saved.",
    "Zmienisz to w każdej chwili pod dzwonkiem u góry ekranu.": "You can change this at any time under the bell at the top of the screen."
    });
  var NTF_IC_OFF='<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/>';
  var nt={open:false,busy:false,again:false,done:{},askT:0,askShown:false},ntAdmDone=null,termsNtf=false;
  function ntSave(p){try{localStorage.setItem("flm_ntf",JSON.stringify(p))}catch(e){}}
  function ntNewC(){return {terms:true,acct:true,scope:null,cats:[],salon:null}}
  function ntGet(){
    var p=null;try{p=JSON.parse(localStorage.getItem("flm_ntf")||"null")}catch(e){}
    if(!p||typeof p!=="object"){
      p={on:true,c:null,soff:{},aoff:false,ask:{}};
      /* przejście ze starych ustawień (dzwonek nad listą, powiadomienia o rezerwacjach) */
      var cn=null,ac="";try{cn=JSON.parse(localStorage.getItem("flm_cnotif")||"null");ac=localStorage.getItem("flm_acpush")||""}catch(e){}
      if(cn||ac){p.c=ntNewC();if(cn){p.c.scope=cn.salon?"salon":((cn.cats||[]).length?"cats":"all");p.c.cats=(cn.cats||[]).slice();p.c.salon=cn.salon||null}p.ask.c=1}
      ntSave(p);
    }
    if(p.on!==false)p.on=true;p.soff=p.soff||{};p.ask=p.ask||{};
    return p;
  }
  function ntPerm(){
    if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window))return (isIOS()&&!isStandalone())?"ios":"unsupported";
    return Notification.permission;
  }
  function ntRole(){return (mode==="salon"&&curId)?(isAdmin?"a":"s"):"c"}
  function ntRoleOn(p){var r=ntRole();return r==="a"?!p.aoff:r==="s"?!p.soff[curId]:!!(p.c&&(p.c.terms||p.c.acct!==false))}
  function ntOn(){var p=ntGet();return ntPerm()==="granted"&&p.on&&ntRoleOn(p)}
  async function ntSub(create){
    var want=vapidBytes();if(!want)return null;
    var reg=await navigator.serviceWorker.getRegistration();if(!reg)return null;
    var sub=await reg.pushManager.getSubscription();
    if(sub&&!sameKey(sub,want)){if(!create)return null;try{await sub.unsubscribe()}catch(x){}sub=null}
    if(!sub&&create)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:want});
    if(!sub)return null;var j=sub.toJSON();return {endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth};
  }
  /* zakres powiadomień o nowych terminach: null = dane salonów jeszcze się wczytują */
  function ntScope(c){
    if(c.scope==="salon"){var s=c.salon&&salons[c.salon];if(s)return {salon:s.id,cats:[]};return ready.s?{salon:null,cats:[]}:null}
    if(c.scope==="cats"&&(c.cats||[]).length)return {salon:null,cats:c.cats.slice()};
    if(c.scope==="all"||c.scope==="cats")return {salon:null,cats:[]};
    if(mySlug){var ms=mySalon();if(ms)return {salon:ms.id,cats:[]};return ready.s?{salon:null,cats:[]}:null}
    return ready.s?{salon:null,cats:[]}:null;
  }
  async function ntTry(f){try{await f();return true}catch(e){return false}}
  async function ntfSync(){
    if(nt.busy){nt.again=true;return}
    var p=ntGet();
    if(ntPerm()!=="granted"||!p.on){ntBell();return}
    nt.busy=true;
    try{
      var s=await ntSub(true);
      if(s){
        var ep=s.endpoint,c=p.c;
        /* klient: nowe wolne terminy */
        if(c&&window.FLM_PUSH&&window.FLM_PUSH.saveClient){
          if(c.terms){
            var sc=ntScope(c);
            if(sc){
              if(c.scope==null){c.scope=sc.salon?"salon":"all";c.salon=sc.salon;ntSave(p)}
              var k="t|"+ep+"|"+(sc.salon||"")+"|"+sc.cats.join(",");
              if(!nt.done[k]&&await ntTry(function(){return window.FLM_PUSH.saveClient({endpoint:ep,p256dh:s.p256dh,auth:s.auth,salon:sc.salon,cats:sc.cats})})){
                nt.done[k]=1;try{localStorage.setItem("flm_cnotif",JSON.stringify({endpoint:ep,salon:sc.salon,cats:sc.cats}))}catch(e){}}
            }
          }else if(!nt.done["t0|"+ep]){
            if(await ntTry(function(){return window.FLM_PUSH.removeClient(ep)})){nt.done["t0|"+ep]=1;try{localStorage.removeItem("flm_cnotif")}catch(e){}}
          }
        }
        /* klient z kontem: rezerwacje, wiadomości, „Szukam terminu”, przypomnienia o wizycie */
        if(c&&c.acct!==false&&me.st==="client"&&window.FLM_BOOK){
          var ka="a|"+me.nick+"|"+ep;
          if(!nt.done[ka]&&await ntTry(function(){return window.FLM_BOOK.savePush(s)})){nt.done[ka]=1;try{localStorage.setItem("flm_acpush",me.nick+"|"+ep)}catch(e){}}
        }
        /* salon: rezerwacje, wiadomości, prośby klientów, przypomnienia o terminach */
        if(curId&&!isAdmin&&ntAdmDone===curId&&window.FLM_PUSH&&window.FLM_PUSH.saveSalon){
          var ks="s|"+curId+"|"+ep,sid=curId;
          if(!p.soff[sid]){if(!nt.done[ks]&&await ntTry(function(){return window.FLM_PUSH.saveSalon(s)})){nt.done[ks]=1;try{localStorage.setItem("flm_rem_"+sid,ep)}catch(e){}}}
          else if(!nt.done[ks+"|0"]){await ntTry(function(){return window.FLM_PUSH.removeSalon(ep)});nt.done[ks+"|0"]=1;try{localStorage.removeItem("flm_rem_"+sid)}catch(e){}}
        }
        /* administrator */
        if(curId&&isAdmin&&window.FLM_ADMIN){
          var kd="d|"+ep;
          if(!p.aoff){if(!nt.done[kd]&&await ntTry(function(){return window.FLM_ADMIN.savePush(s)}))nt.done[kd]=1}
          else if(!nt.done[kd+"|0"]){await ntTry(function(){return window.FLM_ADMIN.removePush(ep)});nt.done[kd+"|0"]=1}
        }
      }
    }catch(e){}
    nt.busy=false;ntBell();if(nt.open)ntPaint();
    if(nt.again){nt.again=false;setTimeout(ntfSync,50)}
  }
  /* włączenie wszystkiego – tylko po dotknięciu (telefon pokazuje wtedy swoje pytanie o zgodę) */
  async function ntfEnable(silent){
    var p=ntGet(),r=ntRole();p.on=true;p.ask[r]=1;
    if(r==="c"&&!p.c&&!(silent&&mode==="salon"))p.c=ntNewC();
    if(r==="c"&&p.c&&!p.c.terms&&p.c.acct===false){p.c.terms=true;p.c.acct=true}
    if(r==="s")delete p.soff[curId];
    if(r==="a")p.aoff=false;
    ntSave(p);nt.done={};
    try{await pushSubscribe()}
    catch(e){ntBell();if(nt.open)ntPaint();
      toast(e&&e.code==="denied"?tr("Bez zgody telefonu powiadomienia nie przyjdą. Zmienisz to później pod dzwonkiem u góry ekranu."):tr("Nie udało się włączyć powiadomień."));
      if(Notification.permission!=="granted")return false}
    await ntfSync();
    if(!silent)toast(tr("Powiadomienia włączone."));
    if(bk.open&&bk.step==="done")paintBk();
    return true;
  }
  async function ntfOffAll(){
    var p=ntGet();p.on=false;ntSave(p);nt.done={};ntPaint();
    try{
      var s=await ntSub(false);
      if(s){
        var ep=s.endpoint;
        if(window.FLM_PUSH){await ntTry(function(){return window.FLM_PUSH.removeClient(ep)});if(curId&&!isAdmin)await ntTry(function(){return window.FLM_PUSH.removeSalon(ep)})}
        if(me.st==="client"&&window.FLM_BOOK&&window.FLM_BOOK.removePush)await ntTry(function(){return window.FLM_BOOK.removePush(ep)});
        if(curId&&isAdmin&&window.FLM_ADMIN)await ntTry(function(){return window.FLM_ADMIN.removePush(ep)});
        var reg=await navigator.serviceWorker.getRegistration(),sub=reg&&await reg.pushManager.getSubscription();
        if(sub)await sub.unsubscribe();
      }
    }catch(e){}
    try{localStorage.removeItem("flm_cnotif");localStorage.removeItem("flm_acpush");if(curId)localStorage.removeItem("flm_rem_"+curId)}catch(e){}
    toast(tr("Powiadomienia wyłączone na tym telefonie."));ntBell();ntPaint();
  }
  async function ntToggle(kind){
    var p=ntGet();
    if(kind==="terms"){p.c=p.c||ntNewC();p.c.terms=!p.c.terms}
    else if(kind==="acct"){
      p.c=p.c||ntNewC();var want=p.c.acct===false;
      if(!want&&me.st==="client"){
        var ok=false;
        try{var s=await ntSub(false);if(!s||!window.FLM_BOOK.removePush)ok=!s;else{await window.FLM_BOOK.removePush(s.endpoint);ok=true}}catch(e){ok=false}
        if(!ok){toast(tr("Tej opcji nie da się jeszcze wyłączyć – baza czeka na aktualizację."));return}
        try{localStorage.removeItem("flm_acpush")}catch(e){}
      }
      p.c.acct=want;
    }
    else if(kind==="salon"&&curId){if(p.soff[curId])delete p.soff[curId];else p.soff[curId]=1}
    else if(kind==="admin")p.aoff=!p.aoff;
    else return;
    ntSave(p);nt.done={};ntPaint();await ntfSync();toast(tr("Zapisano."));
  }
  function ntScopeSet(v){
    var p=ntGet();p.c=p.c||ntNewC();var c=p.c;
    if(v==="")  {c.scope="all";c.cats=[];c.salon=null}
    else if(v.indexOf("salon:")===0){c.scope="salon";c.salon=v.slice(6);c.cats=[]}
    else{var cats=c.scope==="cats"?(c.cats||[]).slice():[],ix=cats.indexOf(v);if(ix>=0)cats.splice(ix,1);else cats.push(v);
      if(cats.length){c.scope="cats";c.cats=cats;c.salon=null}else{c.scope="all";c.cats=[];c.salon=null}}
    ntSave(p);nt.done={};ntPaint();ntfSync();
  }
  async function ntTest(){
    try{var reg=await navigator.serviceWorker.getRegistration();await reg.showNotification("Last Minute Radomsko",{body:tr("Tak będą wyglądać powiadomienia."),icon:"ikona-192.png",data:{url:"./"}})}
    catch(e){toast(tr("Nie udało się pokazać powiadomienia."))}
  }
  /* dzwonek w nagłówku: pokazuje stan i otwiera ustawienia */
  function ntBell(){
    var ctl=document.querySelector("header .topctl");if(!ctl)return;
    var b=$("ntfBtn");
    if(!b){b=document.createElement("button");b.type="button";b.id="ntfBtn";b.className="tbtn ntbtn";b.setAttribute("aria-haspopup","dialog");ctl.insertBefore(b,ctl.querySelector(".look"))}
    var on=ntOn(),lab=on?tr("Powiadomienia: włączone"):tr("Powiadomienia: wyłączone");
    var html=ic(on?IC_BELL:NTF_IC_OFF);
    if(b.innerHTML!==html)b.innerHTML=html;
    lab=on?lab:lab+" – "+tr("Włącz powiadomienia").toLowerCase();b.setAttribute("aria-label",lab);b.title=lab;b.classList.toggle("ntoff",!on);
  }
  function ntSw(kind,on,label){return '<button type="button" class="ntsw" role="switch" aria-checked="'+(on?"true":"false")+'" data-ntf="'+kind+'" aria-label="'+esc(label)+'"><span></span></button>'}
  function ntRow(kind,on,title,desc){return '<div class="ntrow"><div class="nttx"><b>'+esc(title)+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</div>'+ntSw(kind,on,title)+'</div>'}
  function ntScopeHtml(c){
    var cur=c.scope==="salon"&&c.salon&&salons[c.salon]?salons[c.salon]:null,ms=mySlug?mySalon():null,sal=cur||ms;
    var have={};catSalons().forEach(function(x){catsOf(x).forEach(function(k){have[k]=1})});
    var cats=CATS.filter(function(k){return have[k.k]}),sel=c.scope==="cats"?(c.cats||[]):[];
    var all=c.scope==="all"||(c.scope==="cats"&&!sel.length)||(c.scope==null&&!ms);
    var h='<div class="chips ntchips" role="group" aria-label="'+tr("O jakich terminach powiadamiać")+'">'+
      '<button class="chip" type="button" data-ntscope="" aria-pressed="'+all+'">'+tr("Wszystkie usługi")+'</button>'+
      (sal?'<button class="chip" type="button" data-ntscope="salon:'+esc(sal.id)+'" aria-pressed="'+(c.scope==="salon"&&c.salon===sal.id||c.scope==null&&!!ms)+'">'+tr("Tylko")+' '+esc(sal.name)+'</button>':'')+
      cats.map(function(k){return '<button class="chip" type="button" data-ntscope="'+k.k+'" aria-pressed="'+(sel.indexOf(k.k)>=0)+'">'+chipIc(k.k)+esc(catName(k.k))+'</button>'}).join("")+'</div>';
    return h;
  }
  function ntPaint(){
    var el=$("ntfSheet");
    if(!nt.open){if(el){el.remove();if(!document.querySelector(".bksheet"))document.body.classList.remove("bk-open")}return}
    if(!el){el=document.createElement("div");el.id="ntfSheet";el.className="bksheet";document.body.appendChild(el);document.body.classList.add("bk-open")}
    var p=ntGet(),pm=ntPerm(),r=ntRole(),on=pm==="granted"&&p.on,h="";
    if(pm==="ios")h+='<p class="note">'+tr("Na iPhonie powiadomienia działają w aplikacji dodanej do ekranu początkowego: w Safari dotknij „Udostępnij”, potem „Do ekranu początkowego”. Otwórz aplikację z nowej ikony i dotknij dzwonka u góry.")+'</p>';
    else if(pm==="unsupported")h+='<p class="note">'+tr("Ta przeglądarka nie obsługuje powiadomień. Otwórz aplikację w Chrome albo Safari.")+'</p>';
    else if(pm==="denied")h+='<div class="note warn"><b>'+tr("Powiadomienia są zablokowane w ustawieniach telefonu.")+'</b><p style="margin:6px 0 0">'+
      (isIOS()?tr("Otwórz Ustawienia → Powiadomienia → Last Minute Radomsko i włącz „Pozwalaj na powiadomienia”. Potem wróć tutaj."):
        tr("Dotknij ikony obok adresu strony (albo przytrzymaj ikonę aplikacji → „Informacje o aplikacji”), wybierz „Powiadomienia” → „Zezwalaj” i odśwież stronę."))+'</p></div>';
    else if(!on)h+='<div class="ntmain"><div class="nttx"><b>'+tr("Powiadomienia są wyłączone")+'</b><small>'+tr("Jedno dotknięcie włącza wszystkie – potem możesz wyłączyć wybrane.")+'</small></div><button class="btn" type="button" data-ntf="on">'+ic(IC_BELL)+tr("Włącz powiadomienia")+'</button></div>';
    else{
      h+='<div class="ntmain on">'+'<div class="nttx"><b>'+tr("Powiadomienia na tym telefonie")+'</b><small>'+tr("Włączone")+'</small></div>'+ntSw("off",true,tr("Powiadomienia na tym telefonie"))+'</div>';
      h+='<h3 class="nth">'+tr("Co chcesz dostawać")+tipB(tr("Ważne komunikaty od Last Minute Radomsko przychodzą rzadko, gdy powiadomienia są włączone."))+'</h3>';
      if(r==="c"){
        var c=p.c||{terms:false,acct:false,scope:null,cats:[]};
        h+=ntRow("terms",!!c.terms,tr("Nowe wolne terminy"),ichs([ich(IC2_CLK,"8:00–21:00"),ich(IC2_BELL,tr("max 1/h z salonu"))]));
        if(c.terms)h+=ntScopeHtml(c);
        h+=ntRow("acct",c.acct!==false&&!!p.c,tr("Moje rezerwacje i wiadomości"),me.st==="client"?ichs([ich(IC2_CAL,tr("Wizyty")),ich(IC2_CHAT,tr("Wiadomości")),ich(IC2_SRCH,tr("Propozycje"))]):ichs([ich(IC2_LOCK,tr("po zalogowaniu"))]));
        if(me.st==="client"&&p.c&&p.c.acct!==false)h+=acRemHtml();
      }else if(r==="s"){
        h+=ntRow("salon",!p.soff[curId],tr("Rezerwacje i klienci"),ichs([ich(IC2_CAL,tr("Prośby")),ich(IC2_CHAT,tr("Wiadomości")),ich(IC2_SRCH,tr("Klienci szukają")),ich(IC2_CLK,tr("Przypomnienie po 3 dniach"))]));
      }else{
        h+=ntRow("admin",!p.aoff,tr("Sprawy administratora"),tr("Wiadomości od salonów i klientów oraz poranne podsumowanie: nowe salony, zgłoszenia, salony do przypomnienia."));
      }
      h+='<p class="hint"><button class="link" type="button" data-ntf="test">'+tr("Pokaż próbne powiadomienie")+'</button></p>';
    }
    el.innerHTML='<div class="bkback" data-ntfclose="1"></div><div class="bkbox card pad ntbox" role="dialog" aria-modal="true" aria-labelledby="ntfTitle"><div class="bktop"><h2 id="ntfTitle">'+tr("Powiadomienia")+'</h2><button class="bkx" type="button" data-ntfclose="1" aria-label="'+tr("Zamknij")+'">✕</button></div>'+h+'</div>';
  }
  function ntOpen(){nt.open=true;ntPaint();ntfSync();if(me.st==="client"&&acRem==="unknown")acRemLoad();var x=document.querySelector("#ntfSheet .bkx");if(x)try{x.focus({preventScroll:true})}catch(e){}}
  /* dzwonek: wyłączony → od razu włącza (telefon pyta o zgodę); włączony → ustawienia; zablokowany lub iPhone bez aplikacji → podpowiedź, co zrobić */
  async function ntBellTap(){
    var pm=ntPerm();
    if(ntOn()||(pm!=="default"&&pm!=="granted")){ntOpen();return}
    if(nt.wl)return;nt.wl=true;
    try{await ntfEnable()}finally{nt.wl=false}
    if(ntPerm()==="denied")ntOpen();
  }
  function ntClose(){nt.open=false;ntPaint();var b=$("ntfBtn");if(b)try{b.focus({preventScroll:true})}catch(e){}}
  /* jedno pytanie o zgodę (dotychczasowy klient, salon, administrator) */
  function ntAskMaybe(){
    clearTimeout(nt.askT);
    var pm=ntPerm();if(pm!=="default"&&pm!=="granted")return;
    var p=ntGet(),r=ntRole();
    if(p.ask[r]||nt.askShown||$("ntfAsk"))return;
    if(r!=="c"&&ntAdmDone!==curId)return;
    if(pm==="granted"&&(p.on===false||r!=="c"||p.c))return;
    if(r==="c"&&(mode!=="client"||!termsOk()))return;
    if(document.querySelector(".intro,.bksheet")||document.hidden){nt.askT=setTimeout(ntAskMaybe,4000);return}
    nt.askShown=true;
    var txt=r==="c"?tr("Dowiesz się od razu o nowych wolnych terminach i odpowiedzi salonu na rezerwację. Przypomnimy Ci też o wizycie."):
      r==="s"?tr("Dowiesz się od razu o nowej rezerwacji, wiadomości od klienta i kliencie, który szuka terminu."):
      tr("Wiadomości od salonów i klientów oraz poranne podsumowanie.");
    var el=document.createElement("div");el.id="ntfAsk";el.className="bksheet";
    el.innerHTML='<div class="bkback" data-ntask="no"></div><div class="bkbox card pad ntask" role="dialog" aria-modal="true" aria-labelledby="ntfAskT"><div class="ntbig">'+ic(IC_BELL)+'</div><h2 id="ntfAskT">'+tr("Włączyć powiadomienia?")+'</h2><p>'+txt+'</p>'+
      '<div class="btn-row"><button class="btn" type="button" data-ntask="yes">'+tr("Włącz powiadomienia")+'</button><button class="btn ghost" type="button" data-ntask="no">'+tr("Nie teraz")+'</button></div>'+
      '<p class="hint">'+tr("Zmienisz to w każdej chwili pod dzwonkiem u góry ekranu.")+'</p></div>';
    document.body.appendChild(el);document.body.classList.add("bk-open");
    var y=el.querySelector('[data-ntask="yes"]');if(y)try{y.focus({preventScroll:true})}catch(e){}
  }
  function ntAskAnswer(yes){
    var el=$("ntfAsk");if(el)el.remove();if(!document.querySelector(".bksheet"))document.body.classList.remove("bk-open");
    if(yes){ntfEnable();return}
    var p=ntGet();p.ask[ntRole()]=1;ntSave(p);ntBell();
  }
  document.addEventListener("click",function(e){
    var t=e.target;if(!t||!t.closest)return;var b;
    if(t.closest("#ntfBtn")){ntBellTap();return}
    if(t.closest("[data-ntfclose]")){ntClose();return}
    if((b=t.closest("[data-ntask]"))){ntAskAnswer(b.dataset.ntask==="yes");return}
    if((b=t.closest("[data-ntscope]"))){ntScopeSet(b.dataset.ntscope);return}
    if((b=t.closest("[data-ntf]"))){var a=b.dataset.ntf;if(a==="on")ntfEnable();else if(a==="off")ntfOffAll();else if(a==="test")ntTest();else if(a==="open")ntOpen();else ntToggle(a);return}
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){if($("ntfAsk"))ntAskAnswer(false);else if(nt.open)ntClose()}});
  document.addEventListener("visibilitychange",function(){if(!document.hidden){ntBell();ntfSync()}});
  setInterval(function(){if(!document.hidden)ntfSync()},60000);
  setTimeout(function(){ntBell();ntfSync();nt.askT=setTimeout(ntAskMaybe,2500)},2500);
  applyStatic();
  init();
  setTimeout(termsShow,60);
  /* --- krótka animacja powitalna na tle filmu: raz na telefonie dla każdej strony (ogólna i każda branża).
     Kod QR branży (#masaz…) lub salonu (#s/…) → film tej branży (film-intro-<grupa>.mp4, ok. 3,2 s); strona ogólna → film-intro.mp4 (10 s); tempo oryginalne --- */
  (function(){
    if(mode!=="client"||location.hash==="#moje"||upr())return;
    var seen=[];try{var sv=localStorage.getItem("flm_intro");seen=sv==="1"?["ogolne"]:JSON.parse(sv||"[]")||[]}catch(e){seen=[]}
    function kindNow(){
      if(mySlug){var ms=mySalon();if(ms){var c=catsOf(ms)[0];return grpOf(c)||"ogolne"}
        try{var mc=(localStorage.getItem("flm_my_salon_cat")||"").split("|");if(mc[0]===mySlug&&mc[1])return grpOf(mc[1])||"ogolne"}catch(e){}
        return ready.s?"ogolne":null}
      return branch?grpOf(branch)||"ogolne":"ogolne";
    }
    var k0=kindNow();if(k0&&seen.indexOf(k0)>=0)return;
    var reduce=false;try{reduce=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
    var film=!reduce;try{var cn=navigator.connection;if(cn&&cn.saveData)film=false}catch(e){}
    var el=document.createElement("div");el.className="intro"+(reduce?" still":"");el.setAttribute("role","dialog");el.setAttribute("aria-label","Last Minute Radomsko");
    el.innerHTML='<button type="button" class="inskip">'+esc(tr("Pomiń"))+' ›</button>'+
      '<div class="inbox"><svg class="inlogo" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="110" fill="#FFC33D"/><g transform="translate(88 88) scale(14)" fill="none" stroke="#2E0F52" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path class="inhand" d="M12 7v5l3 2"/></g></svg>'+
      '<div class="inname">Last Minute<br><b>Radomsko</b></div></div>';
    var done=false,timer=null;
    function close(){if(done)return;done=true;clearTimeout(timer);el.classList.add("out");setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},450)}
    el.addEventListener("click",close);
    document.addEventListener("keydown",function kd(e){if(e.key==="Escape"){close();document.removeEventListener("keydown",kd)}});
    document.body.appendChild(el);
    function ico(k,i,big){return '<span class="ini'+(big?' big':'')+'" style="--d:'+(big?.9:1.15+i*.18)+'s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+catIc(k)+'</svg><small>'+esc(catName(k))+'</small></span>'}
    function start(kind){
      if(done)return;
      if(seen.indexOf(kind)>=0)return close();
      seen.push(kind);try{localStorage.setItem("flm_intro",JSON.stringify(seen))}catch(e){}
      var g=kind!=="ogolne",dur=reduce?1.8:((g&&(window.FLM_BRANZ_FILM||{})[kind])?FILM_DUR[kind]||10:10),box=el.querySelector(".inbox");
      if(film){
        var v=document.createElement("video");v.className="invid";v.muted=true;v.autoplay=true;v.playsInline=true;
        v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("aria-hidden","true");v.setAttribute("preload","auto");
        v.src=(g&&(window.FLM_BRANZ_FILM||{})[kind])?"film-intro-"+kind+".mp4":"film-intro.mp4";
        var sh=document.createElement("span");sh.className="inshade";sh.setAttribute("aria-hidden","true");
        el.insertBefore(sh,el.firstChild);el.insertBefore(v,el.firstChild);
        var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});v.addEventListener("ended",function(){clearTimeout(timer);timer=setTimeout(close,700)});
      }
      box.insertAdjacentHTML("beforeend",'<div class="inrow">'+(g?ico(kind,0,true):GROUPS.map(function(x,i){return ico(x.k,i)}).join(""))+'</div>'+
        '<div class="inslog"'+(g?' style="animation-delay:1.5s"':'')+'>'+esc(tr("Wolne terminy od ręki"))+'</div>'+
        '<div class="insub"'+(g?' style="animation-delay:1.8s"':'')+'>'+esc(tr("Zarezerwuj albo zadzwoń · płacisz w salonie"))+'</div>');
      el.insertAdjacentHTML("beforeend",'<span class="inbar" aria-hidden="true" style="animation-duration:'+dur+'s"></span>');
      timer=setTimeout(close,(dur+(film?1.5:0.4))*1000);
    }
    if(k0)start(k0);
    else{var t0=Date.now();(function wait(){if(done)return;var k=kindNow();if(k)return start(k);if(Date.now()-t0>1500)return start("ogolne");setTimeout(wait,120)})()}
  })();
})();

/* --- pokaż/ukryj hasło --- */
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-pw]");if(!b)return;
  var i=document.getElementById(b.getAttribute("data-pw"));if(!i)return;
  var show=i.type==="password";i.type=show?"text":"password";
  b.textContent=show?window.FLM_T("Ukryj"):window.FLM_T("Pokaż");b.setAttribute("aria-pressed",show?"true":"false");
});
/* --- styl strony: zdjęcie salonu w nagłówku (w kształcie zależnym od stylu), podkreślenia, ozdobniki, fonty i zaokrąglenia ---
   Ozdobniki biorą kolory z motywu, więc działają z każdym kolorem i w trybie ciemnym. */
(function(){
  var root=document.documentElement;
  var G=function(x,y,s,inner){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+inner+'</g>'};
  var BURST='<g stroke="var(--accent)" stroke-width="5" stroke-linecap="round"><path d="M0 0l16-10M4 14h20M0 28l16 10"/></g>';
  var SPARK=function(x,y,r,c){return '<path transform="translate('+x+' '+y+') scale('+r+')" d="M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z" fill="'+(c||"var(--accent)")+'"/>'};
  var LEAF=function(x,y,r,s){return '<path transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')" d="M0 0C10-14 30-16 40-10 30 0 14 6 0 0Z" fill="var(--accent)" opacity=".85"/>'};
  /* ZDJĘCIA NAGŁÓWKA (pliki foto-*.jpg obok index.html). Aby podmienić zdjęcie, wgraj nowy plik pod tą samą nazwą (duży: foto-NAZWA.jpg,
     miniatura do panelu: foto-NAZWA-m.jpg) albo dopisz nową pozycję poniżej.
     r = szerokość/wysokość zdjęcia; f = kadr dla każdego stylu: [fx, fy, przybliżenie] — fx/fy (0–1) to punkt, który ma być na środku.
     fit:"logo" = pokaż w całości w białym kole (bez przycinania). */
  var PHOTOS=[
    {k:"wnetrze",n:"Wnętrze salonu",r:1408/768,f:{salon:[.5,.55,1.05],elegant:[.2,.48,1.15],barber:[.8,.42,1.25],nature:[.42,.5,1.05]}},
    {k:"slub",n:"Fryzura ślubna",r:928/1152,f:{salon:[.5,.3,1],elegant:[.5,.36,1],barber:[.47,.3,1.1],nature:[.5,.3,1]}},
    {k:"broda",n:"Strzyżenie brody",r:1,f:{salon:[.5,.42,1],elegant:[.52,.42,1.15],barber:[.52,.44,1.1],nature:[.5,.42,1]}},
    {k:"barber-stol",n:"Stanowisko barbera",r:1,f:{salon:[.5,.56,1],elegant:[.52,.56,1.1],barber:[.5,.6,1.15],nature:[.5,.56,1]}},
    {k:"logo",n:"Logo",r:1,fit:"logo"}
  ];
  var AUTO={salon:"wnetrze",elegant:"slub",barber:"broda",nature:"wnetrze"};
  /* ZDJĘCIA STRON BRANŻ (pliki foto-uroda.jpg, foto-masaz.jpg, foto-stomatolog.jpg + zapasowe "-2").
     Klient wybiera zdjęcie w panelu „Wygląd” (osobno dla każdej grupy, zapis w localStorage "flm_photo_<grupa>");
     domyślne jest zdjęcie bez "-2".
     f.d = kadr domyślny [fx, fy, przybliżenie]; f.elegant = kadr dla wąskiego łuku (styl Elegancki). */
  var BR_PHOTOS=[
    {k:"uroda",n:"Maseczka",r:1000/671,f:{d:[.58,.46,1.05],elegant:[.6,.45,1.1]}},
    {k:"uroda-2",n:"Kosmetyki",r:1000/671,f:{d:[.5,.5,1.05],elegant:[.52,.45,1.1]}},
    {k:"masaz",n:"Masaż pleców",r:1000/671,f:{d:[.66,.52,1.05],elegant:[.8,.55,1.1]}},
    {k:"masaz-2",n:"Gabinet masażu",r:1000/671,f:{d:[.55,.55,1.05],elegant:[.6,.5,1.1]}},
    {k:"stomatolog",n:"Wizyta u dentysty",r:1000/671,f:{d:[.5,.42,1.05],elegant:[.56,.38,1.1]}},
    {k:"stomatolog-2",n:"Gabinet dentystyczny",r:1000/671,f:{d:[.45,.45,1.05],elegant:[.45,.42,1.1]}}
  ];
  var BR_GRP={uroda:"uroda",kosmetyka:"uroda",paznokcie:"uroda",brwi:"uroda",masaz:"masaz",stomatolog:"stomatolog"};
  function brGroup(){var H=window.FLM_HERO;return H&&BR_GRP[H]||""}
  function brList(g){return BR_PHOTOS.filter(function(x){return x.k===g||x.k===g+"-2"})}
  function brKey(g){var v;try{v=localStorage.getItem("flm_photo_"+g)}catch(e){}return (v==="film"||brList(g).some(function(x){return x.k===v}))?v:g}
  function brPhoto(H){var g=BR_GRP[H];if(!g)return null;var k=brKey(g);for(var i=0;i<BR_PHOTOS.length;i++)if(BR_PHOTOS[i].k===k)return BR_PHOTOS[i];return null}
  function photoKey(){var v;try{v=localStorage.getItem("flm_photo")}catch(e){}return (v==="film"||PHOTOS.some(function(x){return x.k===v}))?v:"auto"}
  /* strona ogólna: domyślnie film (plik film-naglowek.mp4, kadr startowy foto-film.jpg); wybór w „Wygląd” zapisany w "flm_photo_ogolne" */
  var FILM={k:"film",n:"Film",r:854/480,f:{d:[.5,.45,1]}},VID=null;
  function ogKey(){var v;try{v=localStorage.getItem("flm_photo_ogolne")}catch(e){}return v==="ikony"?v:"film"}
  /* filmy w nagłówku dla każdej strony: ogólna (film-naglowek.mp4) i branże (film-<grupa>.mp4, kadr foto-film-<grupa>.jpg) */
  /* BRANZ_FILM: true = branża ma własny film (film-<grupa>.mp4 + film-intro-<grupa>.mp4 + foto-film-<grupa>.jpg); false = wspólny film ogólny */
  var BRANZ_FILM=window.FLM_BRANZ_FILM||{};
  var FILMS={ogolne:{src:"film-naglowek.mp4",k:"film"}};["fryzjer","uroda","masaz","stomatolog"].forEach(function(g){FILMS[g]=BRANZ_FILM[g]?{src:"film-"+g+".mp4",k:"film-"+g}:FILMS.ogolne});
  function pageGrp(H){if(!H)return "";if(H==="ogolne")return "ogolne";if(BR_GRP[H])return BR_GRP[H];if(H==="fryzjer"||H==="barber")return "fryzjer";return ""}
  function filmSel(){var H=window.FLM_HERO,g=pageGrp(H);if(!g)return null;var sel=g==="ogolne"?ogKey():g==="fryzjer"?photoKey():brKey(g);if(sel!=="film")return null;var F=FILMS[g];return {src:F.src,P:{k:F.k,r:854/480,f:{d:[.5,.45,1]}}}}
  function ogPhoto(k){for(var i=0;i<PHOTOS.length;i++)if(PHOTOS[i].k===k)return PHOTOS[i];return PHOTOS[0]}
  function noMotion(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return true;var c=navigator.connection;return !!(c&&c.saveData)}catch(e){return false}}
  /* film nakładany na kształt zdjęcia w nagłówku (maska z tego samego kształtu, dopasowana do rysunku) */
  function placeVid(){
    var el=document.getElementById("heroArt"),v=el&&el.querySelector("video.herovid"),sv=el&&el.querySelector("svg");if(!v||!sv||!VID)return;
    var W=sv.clientWidth,Hh=sv.clientHeight;if(!W||!Hh)return;
    var sc=Math.min(W/330,Hh/250),ox=(W-330*sc)/2,oy=Hh-250*sc;
    v.style.left=(ox+VID.bx*sc)+"px";v.style.top=(oy+VID.by*sc)+"px";v.style.width=(VID.bw*sc)+"px";v.style.height=(VID.bh*sc)+"px";
    var b=el.querySelector(".vidbtn");if(b){var x0=ox+VID.bx*sc,y0=oy+VID.by*sc,w=VID.bw*sc,h=VID.bh*sc,bs=b.offsetWidth||32,gap=6,L,T;if(Hh<130){L=x0-12;T=y0+h-bs+4}else if(W-(x0+w)>=bs+gap){L=x0+w+gap;T=y0+h-bs}else if(y0>=bs+gap){L=x0+w-2*bs-gap;T=y0-bs-gap}else{L=x0+w-bs;T=y0+h+gap}b.style.left=Math.round(L)+"px";b.style.top=Math.round(T)+"px"}
  }
  /* przycisk odtwórz / zatrzymaj film w nagłówku; wybór zapamiętany ("flm_vid": play | pause) */
  var VIDPAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
      VIDPLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
  function vidPref(){try{return localStorage.getItem("flm_vid")||""}catch(e){return ""}}
  function vidBtnPaint(v,b){var T=window.FLM_TR||function(x){return x};var on=!v.paused;b.innerHTML=on?VIDPAUSE:VIDPLAY;b.setAttribute("aria-label",on?T("Zatrzymaj film"):T("Odtwórz film"));b.title=b.getAttribute("aria-label");b.setAttribute("aria-pressed",on?"true":"false")}
  function addVid(){
    var el=document.getElementById("heroArt");if(!el||!VID)return;
    var pref=vidPref(),auto=pref==="play"||(pref!=="pause"&&!noMotion());
    var m='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+VID.bx+' '+VID.by+' '+VID.bw+' '+VID.bh+'" preserveAspectRatio="none"><path d="'+VID.d+'"/></svg>')+'")';
    var v=document.createElement("video");v.className="herovid";v.muted=true;v.loop=true;v.autoplay=auto;v.playsInline=true;
    v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("aria-hidden","true");v.setAttribute("preload",auto?"auto":"metadata");v.poster=VID.poster;
    v.style.webkitMaskImage=m;v.style.maskImage=m;v.style.webkitMaskSize="100% 100%";v.style.maskSize="100% 100%";
    v.src=VID.src;el.appendChild(v);
    var b=document.createElement("button");b.type="button";b.className="vidbtn";el.appendChild(b);vidBtnPaint(v,b);
    v.addEventListener("play",function(){vidBtnPaint(v,b)});v.addEventListener("pause",function(){vidBtnPaint(v,b)});
    b.addEventListener("click",function(){
      if(v.paused){try{localStorage.setItem("flm_vid","play")}catch(e){}var p2=v.play();if(p2&&p2.catch)p2.catch(function(){vidBtnPaint(v,b)})}
      else{try{localStorage.setItem("flm_vid","pause")}catch(e){}v.pause()}
    });
    placeVid();
    if(auto){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){vidBtnPaint(v,b)})}
  }
  window.addEventListener("resize",placeVid);
  function curPhoto(style){var k=photoKey();if(k==="auto")k=window.FLM_HERO==="barber"?"broda":(AUTO[style]||"wnetrze");for(var i=0;i<PHOTOS.length;i++)if(PHOTOS[i].k===k)return PHOTOS[i];return PHOTOS[0]}
  /* rysuje zdjęcie przycięte do kształtu d (prostokąt bx,by,bw,bh = obrys kształtu) */
  /* strony bez własnych zdjęć (ogólna, masaż, kosmetyka …): ilustracja z ikon branż */
  function illus(H,u,id,d,bx,by,bw,bh){
    var I=window.FLM_CATIC||{},cx=bx+bw/2,cy=by+bh/2,m=Math.min(bw,bh);
    var g=function(k,x,y,sc,o){return '<g transform="translate('+(x-12*sc).toFixed(1)+' '+(y-12*sc).toFixed(1)+') scale('+sc.toFixed(3)+')" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="'+(o||1)+'">'+(I[k]||"")+'</g>'};
    var o='<defs><clipPath id="'+id+'I'+u+'"><path d="'+d+'"/></clipPath></defs><g clip-path="url(#'+id+'I'+u+')"><rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" fill="var(--surface)"/><rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" fill="var(--accent-soft)" opacity=".7"/>';
    if(H&&H!=="ogolne"&&I[H])o+=g(H,cx,cy,m*.66/24);
    else{var ks=["fryzjer","masaz","paznokcie","kosmetyka","stomatolog","brwi"];ks.forEach(function(k,i){o+=g(k,cx+((i%3)-1)*bw*.26,cy+(Math.floor(i/3)-.5)*bh*.42,m*.27/24)})}
    return o+'</g><path d="'+d+'" fill="none" stroke="var(--accent)" stroke-opacity=".25" stroke-width="1.5"/>';
  }
  function photo(u,id,d,bx,by,bw,bh,style){
    var H=window.FLM_HERO;if(H==="wait")return '<path d="'+d+'" fill="var(--accent-soft)" opacity=".6"/>';
    var OG=H==="ogolne"?ogKey():"";
    if(OG==="ikony")return illus(H,u,id,d,bx,by,bw,bh);
    var FS=filmSel();
    if(FS&&u==="h")VID={d:d,bx:bx,by:by,bw:bw,bh:bh,src:FS.src,poster:"foto-"+FS.P.k+".jpg"};
    var BP=FS?FS.P:OG?null:H?brPhoto(H):null;if(H&&!BP&&!OG&&H!=="fryzjer"&&H!=="barber")return illus(H,u,id,d,bx,by,bw,bh);
    var P=BP||(OG?ogPhoto(OG):curPhoto(style)),src="foto-"+P.k+(u.charAt(0)==="t"?"-m":"")+".jpg";
    if(P.fit==="logo"){var r=Math.min(bw,bh)/2-4,cx=bx+bw/2,cy=by+bh/2;
      return '<defs><clipPath id="'+id+'L'+u+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/></clipPath></defs><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+3)+'" fill="#fff" stroke="var(--line)"/><image href="'+src+'" x="'+(cx-r*1.02)+'" y="'+(cy-r*1.02)+'" width="'+2.04*r+'" height="'+2.04*r+'" clip-path="url(#'+id+'L'+u+')"/>';}
    var f=(P.f&&(P.f[style]||P.f.d))||[.5,.5,1],R=P.r,h=Math.max(bh,bw/R)*f[2],w=h*R,x=bx+bw/2-f[0]*w,y=by+bh/2-f[1]*h;
    x=Math.min(bx,Math.max(bx+bw-w,x));y=Math.min(by,Math.max(by+bh-h,y));
    return '<defs><clipPath id="'+id+u+'"><path d="'+d+'"/></clipPath></defs><image href="'+src+'" x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" preserveAspectRatio="none" clip-path="url(#'+id+u+')"/>';
  }
  var BLOB="M40 210C10 160 30 70 110 52c60-14 90 24 140 16 50-8 80 40 64 98-14 52-60 84-140 84-60 0-112-8-134-40Z";
  var ART={
    salon:function(u){return '<svg viewBox="0 0 330 250" preserveAspectRatio="xMidYMax meet">'+
      '<path d="'+BLOB+'" fill="var(--accent-soft)" transform="translate(12 -12)"/>'+
      photo(u,"stP",BLOB,10,52,320,198,"salon")+
      G(300,14,1,BURST)+'</svg>'},
    elegant:function(u){var A="M85 250V120a80 80 0 0 1 160 0v130Z";return '<svg viewBox="0 0 330 250" preserveAspectRatio="xMidYMax meet">'+
      '<path d="M100 250V130a80 80 0 0 1 160 0v120" fill="none" stroke="var(--accent)" stroke-width="1.5"/>'+
      photo(u,"stA",A,85,40,160,210,"elegant")+
      SPARK(272,58,1.4)+SPARK(56,96,.9,"var(--mark)")+SPARK(292,150,.7)+
      '<path d="M40 249h250" stroke="var(--accent)" stroke-width="1.2"/></svg>'},
    barber:function(u){var C="M72 140a98 98 0 1 0 196 0a98 98 0 1 0-196 0Z";return '<svg viewBox="0 0 330 250" preserveAspectRatio="xMidYMax meet"><defs>'+
      '<pattern id="stPole'+u+'" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="22" height="22" fill="var(--surface)"/><rect width="8" height="22" fill="var(--accent)"/><rect x="11" width="5" height="22" fill="var(--fg)"/></pattern></defs>'+
      photo(u,"stC",C,72,42,196,196,"barber")+
      '<circle cx="170" cy="140" r="98" fill="none" stroke="var(--fg)" stroke-width="3"/>'+
      '<g transform="translate(28 30)"><rect x="0" y="12" width="30" height="150" rx="6" fill="url(#stPole'+u+')" stroke="var(--fg)" stroke-width="3"/><rect x="-5" y="0" width="40" height="14" rx="5" fill="var(--fg)"/><rect x="-5" y="160" width="40" height="14" rx="5" fill="var(--fg)"/></g>'+
      '</svg>'},
    nature:function(u){var N="M70 230c-40-30-40-110 10-150 44-36 110-40 160-10 50 30 70 100 40 140-20 26-60 30-100 30-50 0-80 6-110-10Z";return '<svg viewBox="0 0 330 250" preserveAspectRatio="xMidYMax meet">'+
      '<path d="'+N+'" fill="var(--accent-soft)" transform="translate(10 8) rotate(-4 165 150)"/>'+
      photo(u,"stN",N,42,58,256,192,"nature")+
      '<path d="M290 40c-20 40-30 90-20 150" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>'+
      LEAF(282,70,200,.7)+LEAF(278,100,-20,.75)+LEAF(274,132,195,.8)+LEAF(273,162,-15,.7)+
      '<path d="M30 230c0-50 10-80 30-110" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>'+LEAF(56,140,-60,.55)+LEAF(44,176,210,.55)+
      '</svg>'}
  };
  var STY=[{k:"salon",n:"Salon"},{k:"elegant",n:"Elegancki"},{k:"barber",n:"Barber"},{k:"nature",n:"Natura"},{k:"plain",n:"Prosty"}];
  /* styl „Barber” tylko na stronach fryzjera/barbera (i ich salonów); gdzie indziej zapisany „Barber” wyświetla się jako „Salon” */
  function barberOk(){return pageGrp(window.FLM_HERO)==="fryzjer"}
  function get(){var v;try{v=localStorage.getItem("flm_style")}catch(e){}if(v==="barber"&&!barberOk())return "salon";return STY.some(function(x){return x.k===v})?v:"salon"}
  function apply(){
    var k=get();root.setAttribute("data-style",k);
    VID=null;var el=document.getElementById("heroArt");if(el)el.innerHTML=ART[k]?ART[k]("h"):"";
    if(VID)addVid();
  }
  window.FLM_STYLE={refresh:apply,get list(){return STY.filter(function(x){return x.k!=="barber"||barberOk()})},get:get,set:function(k){try{localStorage.setItem("flm_style",k)}catch(e){}apply()},
    photos:PHOTOS,
    /* lista zdjęć w panelu „Wygląd” zależna od strony: grupa (Uroda, Masaż, Stomatolog) / ogólna / fryzjer */
    photoList:function(){var g=brGroup();if(g)return brList(g).concat([{k:"film",n:"Film",img:FILMS[g].k}]);var H=window.FLM_HERO;if(H==="ogolne")return [FILM,{k:"ikony",n:"Ikony usług",ill:true}];return [{k:"auto",n:"Dopasuj do stylu"}].concat(PHOTOS,[{k:"film",n:"Film",img:FILMS.fryzjer.k}])},
    photo:function(){var g=brGroup();if(window.FLM_HERO==="ogolne")return ogKey();return g?brKey(g):photoKey()},
    setPhoto:function(k){var g=brGroup(),key=window.FLM_HERO==="ogolne"?"flm_photo_ogolne":g?"flm_photo_"+g:"flm_photo";try{localStorage.setItem(key,k)}catch(e){}apply()},autoPhoto:function(){return AUTO[get()]||"wnetrze"},thumb:function(k){return ART[k]?ART[k]("t"):'<svg viewBox="0 0 330 250"><rect x="40" y="60" width="250" height="16" rx="8" fill="var(--line-strong)"/><rect x="40" y="96" width="180" height="12" rx="6" fill="var(--line)"/><rect x="40" y="124" width="200" height="12" rx="6" fill="var(--line)"/></svg>'}};
  apply();
})();
/* --- wygląd: tryb jasny / ciemny / systemowy + kolor dopasowany do salonu --- */
(function(){
  var root=document.documentElement,btn=document.getElementById("themeBtn"),panel=document.getElementById("lookPanel"),meta=document.getElementById("themeColor");
  var T=function(s){return window.FLM_T?window.FLM_T(s):s};
  var icon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22Z"/><circle cx="7.5" cy="10.5" r="1.3" fill="currentColor"/><circle cx="12" cy="7" r="1.3" fill="currentColor"/><circle cx="16.5" cy="10.5" r="1.3" fill="currentColor"/></svg>';
  /* k: wartość data-accent; c: kolor kółka (jasny/ciemny) */
  var ACC=[
    {k:"terakota",n:"Bordowy",c:["#951A2F","#F191A2"]},
    {k:"fiolet",n:"Fioletowy",c:["linear-gradient(135deg,#2B2A8C 58%,#F4B731 58%)","linear-gradient(135deg,#10113A 42%,#F4B731 42%)"]},
    {k:"purpura",n:"Purpurowy",c:["#8C2860","#ED93C3"]},
    {k:"pomarancz",n:"Pomarańczowy",c:["#973D0B","#F5AE7B"]},
    {k:"roz",n:"Różowy",c:["#A4144D","#F48FB1"]},
    {k:"zloty",n:"Złoty",c:["#7C590E","#EACD87"]},
    {k:"szalwia",n:"Szałwiowy",c:["#3B6541","#ABD7AF"]},
    {k:"morski",n:"Morski",c:["#1A686C","#ADE1E2"]},
    {k:"grafit",n:"Grafitowy",c:["#3B4048","#C3CAD4"]}
  ];
  var mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
  function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
  function LNG(){return window.FLM_KOT&&window.FLM_KOT.lang?window.FLM_KOT.lang():"pl"}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function mode(){var m=get("flm_theme","light");return m==="dark"||m==="auto"?m:"light"}
  function accent(){var a=get("flm_accent","terakota");return ACC.some(function(x){return x.k===a})?a:"terakota"}
  function apply(){
    var m=mode(),dark=m==="dark"||(m==="auto"&&mq&&mq.matches),a=accent();
    if(dark)root.setAttribute("data-theme","dark");else root.removeAttribute("data-theme");
    if(a==="terakota")root.removeAttribute("data-accent");else root.setAttribute("data-accent",a);
    if(meta){var bg=getComputedStyle(root).getPropertyValue("--bg").trim();if(bg)meta.setAttribute("content",bg)}
  }
  function paint(){
    var lab=T("Wygląd");
    if(btn){btn.innerHTML=icon+'<span class="tt">'+lab+'</span>';btn.title=T("Wygląd aplikacji")}
    if(!panel)return;
    var m=mode(),a=accent(),dark=root.getAttribute("data-theme")==="dark";
    var modes=[["light","Jasny"],["dark","Ciemny"],["auto","Systemowy"]];
    var U=window.FLM_UKLAD,uv=U?U.get():"";
    panel.innerHTML=(U?'<h4 id="lkU">'+T("Układ")+'</h4><div class="ukwyb" role="group" aria-labelledby="lkU">'+[["","Klasyczny","Taki jak dotychczas"],["prosty","Uproszczony","Terminy od razu, menu na dole"]].map(function(x){return '<button type="button" data-lkuk="'+x[0]+'" aria-pressed="'+(uv===x[0])+'"><span class="ukm'+(x[0]?' p':'')+'" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>'+T(x[1])+'</b><small>'+T(x[2])+'</small></button>'}).join("")+'</div>':'')+'<h4 id="lkM">'+T("Tryb")+'</h4><div class="seg" role="group" aria-labelledby="lkM">'+modes.map(function(x){return '<button type="button" data-lkm="'+x[0]+'" aria-pressed="'+(m===x[0])+'">'+T(x[1])+'</button>'}).join("")+'</div>'+
      (LNG()==="pl"?'<div class="lkkot"><span class="lkg" aria-hidden="true"></span><div class="seg" role="group" aria-label="'+T("Asystent Minutek")+'">'+[["","Pokaż"],["1","Ukryj"]].map(function(x){return '<button type="button" data-lkk="'+x[0]+'" aria-pressed="'+((get("flm_kot_ukryj","")==="1"?"1":"")===x[0])+'">'+T(x[1])+'</button>'}).join("")+'</div></div>':'')+
      '<h4 id="lkC">'+T("Kolor")+'</h4><div class="swg" role="radiogroup" aria-labelledby="lkC">'+ACC.map(function(x){var on=x.k===a;return '<button type="button" class="sw" role="radio" data-lka="'+x.k+'" aria-checked="'+on+'" tabindex="'+(on?0:-1)+'" aria-label="'+T(x.n)+'" title="'+T(x.n)+'"><i style="background:'+x.c[dark?1:0]+'"></i></button>'}).join("")+'</div>'+
      (window.FLM_STYLE?'<h4 id="lkS">'+T("Styl")+'</h4><div class="stg" role="radiogroup" aria-labelledby="lkS">'+window.FLM_STYLE.list.map(function(x){var on=x.k===window.FLM_STYLE.get();return '<button type="button" class="st" role="radio" data-lks="'+x.k+'" aria-checked="'+on+'"><span class="stt" data-style="'+x.k+'">'+window.FLM_STYLE.thumb(x.k)+'</span>'+T(x.n)+'</button>'}).join("")+'</div>'+
        '<h4 id="lkP">'+T("Zdjęcie w nagłówku")+'</h4><div class="phg" role="radiogroup" aria-labelledby="lkP">'+window.FLM_STYLE.photoList().map(function(x){var on=x.k===window.FLM_STYLE.photo(),im=x.img||(x.k==="auto"?window.FLM_STYLE.autoPhoto():x.k),I=window.FLM_CATIC||{};return '<button type="button" class="php'+(x.k==="auto"?' auto':'')+'" role="radio" data-lkp="'+x.k+'" aria-checked="'+on+'">'+(x.ill?'<span class="phill"><svg viewBox="0 0 72 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+["fryzjer","masaz","stomatolog"].map(function(k,i){return '<g transform="translate('+(i*24)+' 0)">'+(I[k]||"")+'</g>'}).join("")+'</svg></span>':'<img src="foto-'+im+'-m.jpg" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">')+'<span>'+T(x.n)+'</span></button>'}).join("")+'</div>':'')+
      '<p class="hint" style="margin:12px 0 0">'+T("Wybór zapisuje się w tej przeglądarce.")+'</p>';
  }
  function open(o){
    if(!panel||!btn)return;
    panel.hidden=!o;btn.setAttribute("aria-expanded",o?"true":"false");
    if(o){paint();var f=panel.querySelector('[aria-pressed="true"]');if(f)f.focus()}
  }
  if(btn)btn.addEventListener("click",function(e){e.stopPropagation();open(panel.hidden)});
  if(panel){
    panel.addEventListener("click",function(e){
      e.stopPropagation();
      var b=e.target.closest("button");if(!b)return;
      var mm=b.getAttribute("data-lkm"),aa=b.getAttribute("data-lka"),ss=b.getAttribute("data-lks"),pp=b.getAttribute("data-lkp");
      if(pp&&window.FLM_STYLE){window.FLM_STYLE.setPhoto(pp);paint();var fp=panel.querySelector('[data-lkp="'+pp+'"]');if(fp)fp.focus();return}
      if(b.hasAttribute("data-lkuk")){var uu=b.getAttribute("data-lkuk");if(window.FLM_UKLAD&&window.FLM_UKLAD.get()!==uu){open(false);window.FLM_UKLAD.set(uu)}return}
      if(b.hasAttribute("data-lkk")){var kk=b.getAttribute("data-lkk");if(window.FLM_KOT)window.FLM_KOT.ukryj(kk==="1");paint();var fk=panel.querySelector('[data-lkk="'+kk+'"]');if(fk)fk.focus();return}
      if(mm)put("flm_theme",mm);
      if(aa)put("flm_accent",aa);
      if(ss&&window.FLM_STYLE)window.FLM_STYLE.set(ss);
      if(!mm&&!aa&&!ss)return;
      apply();paint();
      var f=panel.querySelector(mm?'[data-lkm="'+mm+'"]':aa?'[data-lka="'+aa+'"]':'[data-lks="'+ss+'"]');if(f)f.focus();
    });
    panel.addEventListener("keydown",function(e){
      var b=e.target.closest&&e.target.closest(".sw");if(!b)return;
      var l=[].slice.call(panel.querySelectorAll(".sw")),i=l.indexOf(b),n=-1;
      if(e.key==="ArrowRight"||e.key==="ArrowDown")n=(i+1)%l.length;
      else if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=(i-1+l.length)%l.length;
      if(n<0)return;e.preventDefault();l[n].click();
    });
  }
  document.addEventListener("click",function(){if(panel&&!panel.hidden)open(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel&&!panel.hidden){open(false);btn.focus()}});
  if(mq){var onSys=function(){if(mode()==="auto"){apply();if(panel&&!panel.hidden)paint()}};if(mq.addEventListener)mq.addEventListener("change",onSys);else if(mq.addListener)mq.addListener(onSys)}
  window.FLM_PAINT_THEME=function(){apply();paint()};
  apply();paint();
})();

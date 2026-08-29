import React, { useEffect, useState } from "react";

type Language =
  | "English"
  | "Polish"
  | "Bulgarian"
  | "Romanian"
  | "Hebrew"
  | "Italian"
  | "Croatian";

type Screen = "home" | "task" | "withdrawal";

type Task = {
  id: number;
  type: "math" | "profile";
  title: string;
  description: string;
  question?: string;
  options?: number[];
  answer?: number;
  reward: number;
};

type UserData = {
  name: string;
  loginCode: string;
  language: Language;
  balance: number;
  completedTasks: number[];
  invitedToday: number;
};

const STORAGE_KEY = "rewards_credits_user";
const TASK_REWARD = 3500;

const WHATSAPP_URL = "https://wa.me/13864489181";
const TELEGRAM_URL = "https://t.me/Monicabrown1111";

const LANGUAGES: { name: Language; flag: string }[] = [
  { name: "English", flag: "🇬🇧" },
  { name: "Polish", flag: "🇵🇱" },
  { name: "Bulgarian", flag: "🇧🇬" },
  { name: "Romanian", flag: "🇷🇴" },
  { name: "Hebrew", flag: "🇮🇱" },
  { name: "Italian", flag: "🇮🇹" },
  { name: "Croatian", flag: "🇭🇷" },
];

const tasks: Task[] = [
  {
    id: 1,
    type: "math",
    title: "Quick Maths 1",
    description: "Choose the correct answer.",
    question: "25 + 17 = ?",
    options: [38, 40, 42, 44],
    answer: 42,
    reward: TASK_REWARD,
  },
  {
    id: 2,
    type: "math",
    title: "Quick Maths 2",
    description: "Choose the correct answer.",
    question: "80 - 35 = ?",
    options: [35, 40, 45, 50],
    answer: 45,
    reward: TASK_REWARD,
  },
  {
    id: 3,
    type: "math",
    title: "Quick Maths 3",
    description: "Choose the correct answer.",
    question: "7 × 6 = ?",
    options: [36, 40, 42, 48],
    answer: 42,
    reward: TASK_REWARD,
  },
  {
    id: 4,
    type: "math",
    title: "Quick Maths 4",
    description: "Choose the correct answer.",
    question: "72 ÷ 8 = ?",
    options: [7, 8, 9, 10],
    answer: 9,
    reward: TASK_REWARD,
  },
  {
    id: 5,
    type: "math",
    title: "Quick Maths 5",
    description: "Choose the correct answer.",
    question: "50 + 28 = ?",
    options: [68, 72, 78, 82],
    answer: 78,
    reward: TASK_REWARD,
  },
  {
    id: 6,
    type: "profile",
    title: "Complete Your Profile",
    description: "Enter your name to complete this task.",
    reward: TASK_REWARD,
  },
  {
    id: 7,
    type: "profile",
    title: "Choose Your Language",
    description: "Confirm your preferred language.",
    reward: TASK_REWARD,
  },
  {
    id: 8,
    type: "profile",
    title: "Confirm Your Name",
    description: "Confirm the name on your profile.",
    reward: TASK_REWARD,
  },
  {
    id: 9,
    type: "profile",
    title: "Profile Check",
    description: "Confirm that your profile is complete.",
    reward: TASK_REWARD,
  },
  {
    id: 10,
    type: "profile",
    title: "Finish Preferences",
    description: "Confirm your selected language.",
    reward: TASK_REWARD,
  },
];

const translations: Record<Language, Record<string, string>> = {
  English: {
    create: "Create your profile",
    chooseLanguage: "Choose your language",
    name: "Name",
    loginCode: "4-digit code",
    continue: "Continue",
    welcome: "Welcome",
    available: "Available balance",
    tasks: "Tasks",
    completed: "completed",
    start: "Start task",
    done: "Completed",
    submit: "Submit",
    chooseAnswer: "Choose an answer",
    correct: "Task completed",
    wrong: "That answer is not correct. Try again.",
    rewardAdded: "added to your balance.",
    invite: "Invite friends",
    inviteText: "Invite people using WhatsApp, Messenger or Messages.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Messages",
    withdraw: "Withdraw",
    withdrawal: "Rewards Credits Withdrawal",
    processing: "Processing...",
    bankDetails: "Bank details",
    bankName: "Bank name",
    accountNumber: "Account number",
    accountHolder: "Account holder",
    verification: "Verification",
    verificationText: "Enter the verification code received from support.",
    verificationCode: "Verification code",
    getCode: "Get verification code",
    verify: "Verify code",
    verificationComplete: "Verification complete",
    somethingWrong: "Something went wrong with the process.",
    contactSupport: "Contact support for help.",
    support: "Support",
    back: "Back",
    close: "Close",
    logout: "Log out",
    invited: "Invites today",
    noBalance: "Complete a task before withdrawing.",
    supportPrepared: "Your support message has been prepared.",
    saved: "Your profile and progress are saved on this device.",
    fieldsCleared: "Bank details are cleared when you leave the field.",
  },

  Polish: {
    create: "Utwórz profil",
    chooseLanguage: "Wybierz język",
    name: "Imię",
    loginCode: "Kod 4-cyfrowy",
    continue: "Kontynuuj",
    welcome: "Witaj",
    available: "Dostępne środki",
    tasks: "Zadania",
    completed: "ukończono",
    start: "Rozpocznij zadanie",
    done: "Ukończono",
    submit: "Wyślij",
    chooseAnswer: "Wybierz odpowiedź",
    correct: "Zadanie ukończone",
    wrong: "Odpowiedź jest nieprawidłowa. Spróbuj ponownie.",
    rewardAdded: "dodano do salda.",
    invite: "Zaproś znajomych",
    inviteText: "Zaproś przez WhatsApp, Messenger lub Wiadomości.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Wiadomości",
    withdraw: "Wypłać",
    withdrawal: "Wypłata Rewards Credits",
    processing: "Przetwarzanie...",
    bankDetails: "Dane bankowe",
    bankName: "Nazwa banku",
    accountNumber: "Numer konta",
    accountHolder: "Właściciel konta",
    verification: "Weryfikacja",
    verificationText: "Wpisz kod weryfikacyjny otrzymany od pomocy.",
    verificationCode: "Kod weryfikacyjny",
    getCode: "Otrzymaj kod weryfikacyjny",
    verify: "Zweryfikuj kod",
    verificationComplete: "Weryfikacja zakończona",
    somethingWrong: "Coś poszło nie tak podczas przetwarzania.",
    contactSupport: "Skontaktuj się z pomocą.",
    support: "Pomoc",
    back: "Wstecz",
    close: "Zamknij",
    logout: "Wyloguj",
    invited: "Zaproszenia dzisiaj",
    noBalance: "Ukończ zadanie przed wypłatą.",
    supportPrepared: "Przygotowano wiadomość do pomocy.",
    saved: "Profil i postęp są zapisane na tym urządzeniu.",
    fieldsCleared: "Dane bankowe są usuwane po opuszczeniu pola.",
  },

  Bulgarian: {
    create: "Създайте профил",
    chooseLanguage: "Изберете език",
    name: "Име",
    loginCode: "4-цифрен код",
    continue: "Продължи",
    welcome: "Добре дошли",
    available: "Наличен баланс",
    tasks: "Задачи",
    completed: "завършени",
    start: "Започни задача",
    done: "Завършено",
    submit: "Изпрати",
    chooseAnswer: "Изберете отговор",
    correct: "Задачата е завършена",
    wrong: "Отговорът не е правилен. Опитайте отново.",
    rewardAdded: "е добавено към баланса.",
    invite: "Покани приятели",
    inviteText: "Поканете чрез WhatsApp, Messenger или Съобщения.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Съобщения",
    withdraw: "Теглене",
    withdrawal: "Теглене на Rewards Credits",
    processing: "Обработване...",
    bankDetails: "Банкови данни",
    bankName: "Име на банка",
    accountNumber: "Номер на сметка",
    accountHolder: "Титуляр на сметката",
    verification: "Проверка",
    verificationText: "Въведете кода за проверка от поддръжката.",
    verificationCode: "Код за проверка",
    getCode: "Получете код за проверка",
    verify: "Провери кода",
    verificationComplete: "Проверката е завършена",
    somethingWrong: "Възникна проблем с процеса.",
    contactSupport: "Свържете се с поддръжката.",
    support: "Поддръжка",
    back: "Назад",
    close: "Затвори",
    logout: "Изход",
    invited: "Покани днес",
    noBalance: "Завършете задача преди теглене.",
    supportPrepared: "Съобщението до поддръжката е подготвено.",
    saved: "Профилът и напредъкът са запазени на това устройство.",
    fieldsCleared: "Банковите данни се изчистват при напускане на полето.",
  },
  Romanian: {
    create: "Creează profilul",
    chooseLanguage: "Alege limba",
    name: "Nume",
    loginCode: "Cod din 4 cifre",
    continue: "Continuă",
    welcome: "Bine ai venit",
    available: "Sold disponibil",
    tasks: "Sarcini",
    completed: "finalizate",
    start: "Începe sarcina",
    done: "Finalizat",
    submit: "Trimite",
    chooseAnswer: "Alege un răspuns",
    correct: "Sarcină finalizată",
    wrong: "Răspunsul nu este corect. Încearcă din nou.",
    rewardAdded: "a fost adăugat la sold.",
    invite: "Invită prieteni",
    inviteText: "Invită prin WhatsApp, Messenger sau Mesaje.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Mesaje",
    withdraw: "Retrage",
    withdrawal: "Retragere Rewards Credits",
    processing: "Se procesează...",
    bankDetails: "Date bancare",
    bankName: "Numele băncii",
    accountNumber: "Numărul contului",
    accountHolder: "Titularul contului",
    verification: "Verificare",
    verificationText: "Introdu codul de verificare primit de la suport.",
    verificationCode: "Cod de verificare",
    getCode: "Obține codul de verificare",
    verify: "Verifică codul",
    verificationComplete: "Verificare finalizată",
    somethingWrong: "Ceva nu a funcționat corect.",
    contactSupport: "Contactează suportul pentru ajutor.",
    support: "Suport",
    back: "Înapoi",
    close: "Închide",
    logout: "Deconectare",
    invited: "Invitații astăzi",
    noBalance: "Finalizează o sarcină înainte de retragere.",
    supportPrepared: "Mesajul pentru suport a fost pregătit.",
    saved: "Profilul și progresul sunt salvate pe acest dispozitiv.",
    fieldsCleared: "Datele bancare sunt șterse când părăsești câmpul.",
  },

  Hebrew: {
    create: "יצירת פרופיל",
    chooseLanguage: "בחר שפה",
    name: "שם",
    loginCode: "קוד בן 4 ספרות",
    continue: "המשך",
    welcome: "ברוך הבא",
    available: "יתרה זמינה",
    tasks: "משימות",
    completed: "הושלמו",
    start: "התחל משימה",
    done: "הושלם",
    submit: "שלח",
    chooseAnswer: "בחר תשובה",
    correct: "המשימה הושלמה",
    wrong: "התשובה אינה נכונה. נסה שוב.",
    rewardAdded: "נוספו ליתרה.",
    invite: "הזמן חברים",
    inviteText: "הזמן דרך WhatsApp, Messenger או הודעות.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "הודעות",
    withdraw: "משיכה",
    withdrawal: "משיכת Rewards Credits",
    processing: "מעבד...",
    bankDetails: "פרטי בנק",
    bankName: "שם הבנק",
    accountNumber: "מספר חשבון",
    accountHolder: "בעל החשבון",
    verification: "אימות",
    verificationText: "הזן את קוד האימות שקיבלת מהתמיכה.",
    verificationCode: "קוד אימות",
    getCode: "קבל קוד אימות",
    verify: "אמת קוד",
    verificationComplete: "האימות הושלם",
    somethingWrong: "משהו השתבש בתהליך.",
    contactSupport: "פנה לתמיכה לקבלת עזרה.",
    support: "תמיכה",
    back: "חזרה",
    close: "סגור",
    logout: "יציאה",
    invited: "הזמנות היום",
    noBalance: "השלם משימה לפני המשיכה.",
    supportPrepared: "הודעת התמיכה הוכנה.",
    saved: "הפרופיל וההתקדמות נשמרים במכשיר זה.",
    fieldsCleared: "פרטי הבנק נמחקים בעת יציאה מהשדה.",
  },

  Italian: {
    create: "Crea il tuo profilo",
    chooseLanguage: "Scegli la lingua",
    name: "Nome",
    loginCode: "Codice a 4 cifre",
    continue: "Continua",
    welcome: "Benvenuto",
    available: "Saldo disponibile",
    tasks: "Attività",
    completed: "completate",
    start: "Inizia attività",
    done: "Completata",
    submit: "Invia",
    chooseAnswer: "Scegli una risposta",
    correct: "Attività completata",
    wrong: "La risposta non è corretta. Riprova.",
    rewardAdded: "è stato aggiunto al saldo.",
    invite: "Invita amici",
    inviteText: "Invita tramite WhatsApp, Messenger o Messaggi.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Messaggi",
    withdraw: "Preleva",
    withdrawal: "Prelievo Rewards Credits",
    processing: "Elaborazione...",
    bankDetails: "Dati bancari",
    bankName: "Nome della banca",
    accountNumber: "Numero di conto",
    accountHolder: "Titolare del conto",
    verification: "Verifica",
    verificationText: "Inserisci il codice ricevuto dal supporto.",
    verificationCode: "Codice di verifica",
    getCode: "Ottieni codice di verifica",
    verify: "Verifica codice",
    verificationComplete: "Verifica completata",
    somethingWrong: "Qualcosa è andato storto durante il processo.",
    contactSupport: "Contatta il supporto per assistenza.",
    support: "Supporto",
    back: "Indietro",
    close: "Chiudi",
    logout: "Esci",
    invited: "Inviti oggi",
    noBalance: "Completa un'attività prima del prelievo.",
    supportPrepared: "Il messaggio per il supporto è stato preparato.",
    saved: "Il profilo e i progressi sono salvati su questo dispositivo.",
    fieldsCleared: "I dati bancari vengono cancellati quando lasci il campo.",
  },

  Croatian: {
    create: "Izradite profil",
    chooseLanguage: "Odaberite jezik",
    name: "Ime",
    loginCode: "Kod od 4 znamenke",
    continue: "Nastavi",
    welcome: "Dobro došli",
    available: "Dostupno stanje",
    tasks: "Zadaci",
    completed: "dovršeno",
    start: "Započni zadatak",
    done: "Dovršeno",
    submit: "Pošalji",
    chooseAnswer: "Odaberite odgovor",
    correct: "Zadatak dovršen",
    wrong: "Odgovor nije točan. Pokušajte ponovno.",
    rewardAdded: "dodano je na stanje.",
    invite: "Pozovi prijatelje",
    inviteText: "Pozovite putem WhatsAppa, Messengera ili Poruka.",
    whatsapp: "WhatsApp",
    messenger: "Messenger",
    messages: "Poruke",
    withdraw: "Isplata",
    withdrawal: "Isplata Rewards Credits",
    processing: "Obrada...",
    bankDetails: "Bankovni podaci",
    bankName: "Naziv banke",
    accountNumber: "Broj računa",
    accountHolder: "Vlasnik računa",
    verification: "Provjera",
    verificationText: "Unesite kod za provjeru koji ste dobili od podrške.",
    verificationCode: "Kod za provjeru",
    getCode: "Dobij kod za provjeru",
    verify: "Provjeri kod",
    verificationComplete: "Provjera završena",
    somethingWrong: "Nešto nije u redu s procesom.",
    contactSupport: "Kontaktirajte podršku za pomoć.",
    support: "Podrška",
    back: "Natrag",
    close: "Zatvori",
    logout: "Odjava",
    invited: "Pozivi danas",
    noBalance: "Dovršite zadatak prije isplate.",
    supportPrepared: "Poruka podršci je pripremljena.",
    saved: "Profil i napredak spremljeni su na ovom uređaju.",
    fieldsCleared: "Bankovni podaci brišu se kada napustite polje.",
  },
};

function flagFor(language: Language) {
  return LANGUAGES.find((x) => x.name === language)?.flag || "🌐";
}

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

function supportMessage(language: Language) {
  const messages: Record<Language, string> = {
    English:
      "Hello, I need help with the verification code so I can complete my Rewards Credits verification.",
    Polish:
      "Cześć, potrzebuję pomocy z kodem weryfikacyjnym, aby ukończyć weryfikację Rewards Credits.",
    Bulgarian:
      "Здравейте, имам нужда от помощ с кода за проверка, за да завърша проверката на Rewards Credits.",
    Romanian:
      "Bună, am nevoie de ajutor cu codul de verificare pentru a finaliza verificarea Rewards Credits.",
    Hebrew:
      "שלום, אני צריך עזרה עם קוד האימות כדי להשלים את אימות Rewards Credits.",
    Italian:
      "Ciao, ho bisogno di aiuto con il codice di verifica per completare la verifica di Rewards Credits.",
    Croatian:
      "Pozdrav, trebam pomoć s kodom za provjeru kako bih dovršio provjeru Rewards Credits.",
  };

  return messages[language];
}
export default function App() {
  const [user, setUser] = useState<UserData | null>(null);
  const [language, setLanguage] = useState<Language>("English");

  const [nameInput, setNameInput] = useState("");
  const [loginCodeInput, setLoginCodeInput] = useState("");

  const [screen, setScreen] = useState<Screen>("home");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const [profileInput, setProfileInput] = useState("");
  const [message, setMessage] = useState("");

  const [withdrawStage, setWithdrawStage] = useState<
    "processing" | "bank" | "verification" | "complete" | "error"
  >("processing");

  const [verificationInput, setVerificationInput] = useState("");

  // These fields intentionally live only in React state.
  // They are never saved to localStorage.
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");

  const t = translations[language];
  const direction = language === "Hebrew" ? "rtl" : "ltr";

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return;

      const parsed = JSON.parse(saved) as UserData;

      if (
        parsed &&
        typeof parsed.name === "string" &&
        typeof parsed.loginCode === "string" &&
        typeof parsed.balance === "number" &&
        Array.isArray(parsed.completedTasks) &&
        LANGUAGES.some((x) => x.name === parsed.language)
      ) {
        setUser(parsed);
        setLanguage(parsed.language);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore unavailable localStorage.
    }
  }, [user]);

  const showMessage = (text: string) => {
    setMessage(text);

    window.setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const updateUser = (changes: Partial<UserData>) => {
    setUser((current) =>
      current ? { ...current, ...changes } : current
    );
  };

  const changeLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage);

    if (user) {
      updateUser({ language: newLanguage });
    }
  };

  const navigateTo = (next: Screen) => {
    window.history.pushState({ screen: next }, "", window.location.href);
    setScreen(next);
  };

  const goBack = () => {
    if (screen === "home") return;

    setScreen("home");
    setSelectedTask(null);
    setSelectedAnswer(null);
    setVerificationInput("");

    // Clear temporary bank information.
    setBankName("");
    setAccountNumber("");
    setAccountHolder("");

    window.history.replaceState({}, "", window.location.href);
  };

  useEffect(() => {
    const onPopState = () => {
      setScreen("home");
      setSelectedTask(null);
      setSelectedAnswer(null);
      setVerificationInput("");

      setBankName("");
      setAccountNumber("");
      setAccountHolder("");
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const handleLogin = () => {
    const cleanName = nameInput.trim();
    const cleanCode = loginCodeInput.trim();

    if (!cleanName) {
      showMessage(
        language === "English"
          ? "Please enter your name."
          : `${t.name} is required.`
      );
      return;
    }

    if (!/^\d{4}$/.test(cleanCode)) {
      showMessage(
        language === "English"
          ? "Please enter a valid 4-digit code."
          : `${t.loginCode} is required.`
      );
      return;
    }

    setUser({
      name: cleanName,
      loginCode: cleanCode,
      language,
      balance: 0,
      completedTasks: [],
      invitedToday: 0,
    });
  };

  const openTask = (task: Task) => {
    if (!user || user.completedTasks.includes(task.id)) return;

    setSelectedTask(task);
    setSelectedAnswer(null);
    setProfileInput("");
    setMessage("");

    navigateTo("task");
  };

  const completeTask = (task: Task) => {
    if (!user || user.completedTasks.includes(task.id)) return;

    updateUser({
      completedTasks: [...user.completedTasks, task.id],
      balance: user.balance + task.reward,
    });

    setSelectedTask(null);
    setSelectedAnswer(null);
    setProfileInput("");
    setMessage("");

    setScreen("home");
    window.history.replaceState({}, "", window.location.href);

    showMessage(
      `${t.correct}: ${money(task.reward)} ${t.rewardAdded}`
    );
  };

  const submitMathTask = () => {
    if (!selectedTask || selectedTask.type !== "math") return;

    if (selectedAnswer === null) {
      showMessage(t.chooseAnswer);
      return;
    }

    if (selectedAnswer === selectedTask.answer) {
      completeTask(selectedTask);
    } else {
      showMessage(t.wrong);
    }
  };

  const submitProfileTask = () => {
    if (!selectedTask || selectedTask.type !== "profile" || !user) {
      return;
    }

    if (selectedTask.id === 6) {
      if (!profileInput.trim()) {
        showMessage(`${t.name} is required.`);
        return;
      }

      updateUser({ name: profileInput.trim() });
      completeTask(selectedTask);
      return;
    }

    if (selectedTask.id === 7) {
      completeTask(selectedTask);
      return;
    }

    if (selectedTask.id === 8) {
      if (
        profileInput.trim().toLowerCase() !==
        user.name.trim().toLowerCase()
      ) {
        showMessage(t.wrong);
        return;
      }

      completeTask(selectedTask);
      return;
    }

    if (selectedTask.id === 9) {
      if (!user.name.trim()) {
        showMessage(t.wrong);
        return;
      }

      completeTask(selectedTask);
      return;
    }

    if (selectedTask.id === 10) {
      completeTask(selectedTask);
    }
  };
  const openWithdrawal = () => {
    if (!user || user.balance <= 0) {
      showMessage(t.noBalance);
      return;
    }

    setBankName("");
    setAccountNumber("");
    setAccountHolder("");
    setVerificationInput("");
    setWithdrawStage("processing");
    setMessage("");

    navigateTo("withdrawal");

    window.setTimeout(() => {
      setWithdrawStage("bank");
    }, 1000);
  };

  const continueFromBankDetails = () => {
    /*
      Bank fields are intentionally not persisted.
      They are cleared whenever the user leaves each field.
      This screen is only a classroom interface.
    */

    setWithdrawStage("verification");
  };

  const requestVerification = () => {
    const messageText = encodeURIComponent(
      supportMessage(language)
    );

    const whatsappUrl = `${WHATSAPP_URL}?text=${messageText}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    showMessage(t.supportPrepared);
  };

  const openTelegram = async () => {
    const text = supportMessage(language);

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be unavailable in some browsers.
    }

    window.open(
      TELEGRAM_URL,
      "_blank",
      "noopener,noreferrer"
    );

    showMessage(t.supportPrepared);
  };

  const verifyCode = () => {
    if (!verificationInput.trim()) {
      showMessage(t.verificationCode);
      return;
    }

    // Classroom simulation only.
    setWithdrawStage("complete");

    window.setTimeout(() => {
      setWithdrawStage("error");
    }, 1200);
  };

  const inviteText = encodeURIComponent(
    language === "Polish"
      ? "Cześć! Dołącz do mnie w Rewards Credits."
      : language === "Bulgarian"
      ? "Здравей! Присъедини се към мен в Rewards Credits."
      : language === "Romanian"
      ? "Salut! Alătură-te mie pe Rewards Credits."
      : language === "Hebrew"
      ? "שלום! הצטרף אליי ל-Rewards Credits."
      : language === "Italian"
      ? "Ciao! Unisciti a me su Rewards Credits."
      : language === "Croatian"
      ? "Bok! Pridruži mi se na Rewards Credits."
      : "Hello! Join me on Rewards Credits."
  );

  const inviteWhatsApp =
    `https://wa.me/?text=${inviteText}`;

  const inviteMessenger =
    `https://www.facebook.com/dialog/send?link=${encodeURIComponent(
      window.location.href
    )}`;

  const inviteSMS = `sms:?body=${inviteText}`;

  const inviteFriend = () => {
    if (!user) return;

    updateUser({
      invitedToday: user.invitedToday + 1,
    });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);

    setUser(null);
    setNameInput("");
    setLoginCodeInput("");
    setScreen("home");
    setSelectedTask(null);
    setBankName("");
    setAccountNumber("");
    setAccountHolder("");
  };

  if (!user) {
    return (
      <div className="app" dir={direction}>
        <style>{styles}</style>

        <div className="login-page">
          <div className="login-card">
            <div className="brand">
              <div className="brand-icon">$</div>

              <div>
                <h1>Rewards Credits</h1>
                <p>{t.create}</p>
              </div>
            </div>

            <label>{t.chooseLanguage}</label>

            <div className="language-select">
              <span className="selected-flag">
                {flagFor(language)}
              </span>

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as Language)
                }
              >
                {LANGUAGES.map((item) => (
                  <option
                    key={item.name}
                    value={item.name}
                  >
                    {item.flag} {item.name}
                  </option>
                ))}
              </select>
            </div>

            <label>{t.name}</label>

            <input
              value={nameInput}
              onChange={(e) =>
                setNameInput(e.target.value)
              }
              placeholder={t.name}
              autoComplete="name"
            />

            <label>{t.loginCode}</label>

            <input
              value={loginCodeInput}
              onChange={(e) =>
                setLoginCodeInput(
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 4)
                )
              }
              placeholder="0000"
              inputMode="numeric"
              maxLength={4}
              autoComplete="off"
            />

            {message && (
              <div className="message error">
                {message}
              </div>
            )}

            <button
              className="primary-button"
              onClick={handleLogin}
            >
              {t.continue}
            </button>

            <p className="storage-note">
              {t.saved}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const completedCount = user.completedTasks.length;
  const progress =
    (completedCount / tasks.length) * 100;
    return (
      <div className="app" dir={direction}>
        <style>{styles}</style>
  
        <header className="topbar">
          <div className="brand compact">
            <div className="brand-icon">$</div>
  
            <div>
              <h1>Rewards Credits</h1>
              <span>{t.available}</span>
            </div>
          </div>
  
          <div className="top-actions">
            <div className="language-mini">
              <span>{flagFor(language)}</span>
  
              <select
                value={language}
                onChange={(e) =>
                  changeLanguage(
                    e.target.value as Language
                  )
                }
              >
                {LANGUAGES.map((item) => (
                  <option
                    key={item.name}
                    value={item.name}
                  >
                    {item.flag} {item.name}
                  </option>
                ))}
              </select>
            </div>
  
            <button
              className="logout-button"
              onClick={logout}
            >
              {t.logout}
            </button>
          </div>
        </header>
  
        <main className="container">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">{t.welcome}</p>
              <h2>{user.name}</h2>
            </div>
  
            <div className="invite-count">
              <span>{t.invited}</span>
              <strong>{user.invitedToday}</strong>
            </div>
          </section>
  
          <section className="balance-card">
            <div>
              <p>{t.available}</p>
              <h3>{money(user.balance)}</h3>
            </div>
  
            <button
              className={
                user.balance > 0
                  ? "withdraw-button"
                  : "withdraw-button disabled"
              }
              disabled={user.balance <= 0}
              onClick={openWithdrawal}
            >
              {t.withdraw}
            </button>
          </section>
  
          {message && (
            <div className="message success">
              {message}
            </div>
          )}
  
          <section className="invite-card">
            <div className="invite-copy">
              <div className="invite-icon">+</div>
  
              <div>
                <h3>{t.invite}</h3>
                <p>{t.inviteText}</p>
              </div>
            </div>
  
            <div className="invite-buttons">
              <a
                href={inviteWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-button"
                onClick={inviteFriend}
              >
                {t.whatsapp}
              </a>
  
              <a
                href={inviteMessenger}
                target="_blank"
                rel="noopener noreferrer"
                className="social-button"
                onClick={inviteFriend}
              >
                {t.messenger}
              </a>
  
              <a
                href={inviteSMS}
                className="social-button"
                onClick={inviteFriend}
              >
                {t.messages}
              </a>
            </div>
          </section>
  
          <section className="tasks-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.tasks}</p>
  
                <h2>
                  {completedCount} / {tasks.length}{" "}
                  {t.completed}
                </h2>
              </div>
            </div>
  
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
  
            <div className="task-grid">
              {tasks.map((task) => {
                const completed =
                  user.completedTasks.includes(task.id);
  
                return (
                  <article
                    className={
                      completed
                        ? "task-card completed-card"
                        : "task-card"
                    }
                    key={task.id}
                  >
                    <div className="task-number">
                      {task.id}
                    </div>
  
                    <div className="task-content">
                      <div className="task-heading">
                        <h3>{task.title}</h3>
  
                        <span className="reward">
                          +{money(task.reward)}
                        </span>
                      </div>
  
                      <p>{task.description}</p>
  
                      {completed ? (
                        <button
                          className="completed-button"
                          disabled
                        >
                          ✓ {t.done}
                        </button>
                      ) : (
                        <button
                          className="task-button"
                          onClick={() => openTask(task)}
                        >
                          {t.start}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
        {screen === "task" && selectedTask && (
        <div className="overlay">
          <div className="modal">
            <button
              className="back-button"
              onClick={goBack}
            >
              ← {t.back}
            </button>

            <div className="modal-icon">
              {selectedTask.type === "math" ? "?" : "✓"}
            </div>

            <h2>{selectedTask.title}</h2>
            <p>{selectedTask.description}</p>

            {selectedTask.type === "math" &&
              selectedTask.options && (
                <>
                  <div className="question-box">
                    {selectedTask.question}
                  </div>

                  <p className="choose-label">
                    {t.chooseAnswer}
                  </p>

                  <div className="answer-grid">
                    {selectedTask.options.map(
                      (option) => (
                        <button
                          key={option}
                          className={
                            selectedAnswer === option
                              ? "answer-option selected"
                              : "answer-option"
                          }
                          onClick={() =>
                            setSelectedAnswer(option)
                          }
                        >
                          {option}
                        </button>
                      )
                    )}
                  </div>

                  {message && (
                    <div className="message error">
                      {message}
                    </div>
                  )}

                  <button
                    className="primary-button"
                    onClick={submitMathTask}
                  >
                    {t.submit}
                  </button>
                </>
              )}

            {selectedTask.type === "profile" && (
              <>
                {selectedTask.id === 6 && (
                  <>
                    <label>{t.name}</label>

                    <input
                      value={profileInput}
                      onChange={(e) =>
                        setProfileInput(e.target.value)
                      }
                      placeholder={t.name}
                    />
                  </>
                )}

                {selectedTask.id === 7 && (
                  <>
                    <label>{t.chooseLanguage}</label>

                    <div className="language-list">
                      {LANGUAGES.map((item) => (
                        <button
                          key={item.name}
                          className={
                            language === item.name
                              ? "language-choice selected"
                              : "language-choice"
                          }
                          onClick={() =>
                            changeLanguage(item.name)
                          }
                        >
                          <span>{item.flag}</span>
                          <span>{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {selectedTask.id === 8 && (
                  <>
                    <label>{t.name}</label>

                    <input
                      value={profileInput}
                      onChange={(e) =>
                        setProfileInput(e.target.value)
                      }
                      placeholder={user.name}
                    />
                  </>
                )}

                {selectedTask.id === 9 && (
                  <div className="confirmation-box">
                    <strong>{user.name}</strong>
                    <span>{t.done}</span>
                  </div>
                )}

                {selectedTask.id === 10 && (
                  <div className="confirmation-box">
                    <strong>
                      {flagFor(language)} {language}
                    </strong>
                    <span>{t.chooseLanguage}</span>
                  </div>
                )}

                {message && (
                  <div className="message error">
                    {message}
                  </div>
                )}

                <button
                  className="primary-button"
                  onClick={submitProfileTask}
                >
                  {t.submit}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {screen === "withdrawal" && (
        <div className="overlay">
          <div className="modal withdrawal-modal">
            <button
              className="back-button"
              onClick={goBack}
            >
              ← {t.back}
            </button>

            {withdrawStage === "processing" && (
              <div className="status-screen">
                <div className="spinner" />
                <h2>{t.withdrawal}</h2>
                <p>{t.processing}</p>
              </div>
            )}

            {withdrawStage === "bank" && (
              <>
                <div className="modal-icon">₿</div>

                <h2>{t.bankDetails}</h2>

                <p>{t.fieldsCleared}</p>

                <label>{t.bankName}</label>

                <input
                  value={bankName}
                  onChange={(e) =>
                    setBankName(e.target.value)
                  }
                  onBlur={() => setBankName("")}
                  autoComplete="off"
                />

                <label>{t.accountNumber}</label>

                <input
                  value={accountNumber}
                  onChange={(e) =>
                    setAccountNumber(
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  onBlur={() => setAccountNumber("")}
                  inputMode="numeric"
                  autoComplete="off"
                />

                <label>{t.accountHolder}</label>

                <input
                  value={accountHolder}
                  onChange={(e) =>
                    setAccountHolder(e.target.value)
                  }
                  onBlur={() => setAccountHolder("")}
                  autoComplete="off"
                />

                <button
                  className="primary-button"
                  onClick={continueFromBankDetails}
                >
                  {t.continue}
                </button>
              </>
            )}
                        {withdrawStage === "verification" && (
              <>
                <div className="modal-icon">✓</div>

                <h2>{t.verification}</h2>

                <p>{t.verificationText}</p>

                <label>{t.verificationCode}</label>

                <input
                  value={verificationInput}
                  onChange={(e) =>
                    setVerificationInput(
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6)
                    )
                  }
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="off"
                />

                {message && (
                  <div className="message error">
                    {message}
                  </div>
                )}

                <button
                  className="secondary-button"
                  onClick={requestVerification}
                >
                  {t.getCode}
                </button>

                <button
                  className="primary-button"
                  onClick={verifyCode}
                >
                  {t.verify}
                </button>
              </>
            )}

            {withdrawStage === "complete" && (
              <div className="status-screen">
                <div className="success-circle">
                  ✓
                </div>

                <h2>{t.verificationComplete}</h2>

                <p>{t.processing}</p>

                <div className="spinner small" />
              </div>
            )}

            {withdrawStage === "error" && (
              <>
                <div className="error-circle">
                  !
                </div>

                <h2>{t.somethingWrong}</h2>

                <p>{t.contactSupport}</p>

                <div className="support-links">
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      supportMessage(language)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="support-link"
                  >
                    {t.whatsapp}
                  </a>

                  <button
                    className="support-link support-button"
                    onClick={openTelegram}
                  >
                    Telegram
                  </button>
                </div>

                <button
                  className="primary-button"
                  onClick={goBack}
                >
                  {t.close}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = `
* {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  width: 100%;
  min-height: 100%;
}

body {
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Arial,
    sans-serif;
  background: #05070b;
  color: #eef4ff;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

a {
  text-decoration: none;
}

.app {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top right,
      rgba(0, 110, 255, 0.16),
      transparent 35%
    ),
    #05070b;
}

.topbar {
  min-height: 72px;
  background: rgba(5, 7, 11, 0.96);
  border-bottom: 1px solid #17243a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 12px 5%;
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(12px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-icon {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  background: #0866ff;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 23px;
  font-weight: 900;
  box-shadow: 0 0 24px rgba(8, 102, 255, 0.25);
}

.brand h1 {
  margin: 0;
  font-size: 20px;
  color: #ffffff;
}

.brand p,
.brand span {
  margin: 4px 0 0;
  color: #8090aa;
  font-size: 12px;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.language-mini {
  display: flex;
  align-items: center;
  gap: 4px;
  border: 1px solid #1b2b45;
  border-radius: 10px;
  background: #0a0f18;
  padding-left: 8px;
}

.language-mini select {
  border: 0;
  outline: 0;
  color: #eaf1ff;
  background: transparent;
  padding: 9px 7px;
  max-width: 125px;
}

.language-mini option {
  background: #0b1019;
}

.logout-button {
  border: 0;
  background: transparent;
  color: #8090aa;
  padding: 10px;
}

.container {
  width: min(1100px, 92%);
  margin: 0 auto;
  padding: 32px 0 60px;
}

.welcome-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}

.eyebrow {
  margin: 0 0 5px;
  color: #3e9aff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.welcome-row h2,
.section-heading h2 {
  margin: 0;
  font-size: 27px;
  color: #ffffff;
}

.invite-count {
  background: #0a101a;
  border: 1px solid #1b2b45;
  border-radius: 12px;
  padding: 10px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.invite-count span {
  color: #8090aa;
  font-size: 11px;
}

.invite-count strong {
  color: #ffffff;
  font-size: 20px;
}

.balance-card {
  background:
    linear-gradient(
      135deg,
      #070b12,
      #0a1a35
    );
  border: 1px solid #124a99;
  color: #ffffff;
  border-radius: 20px;
  padding: 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  box-shadow: 0 15px 45px rgba(0, 83, 200, 0.12);
}

.balance-card p {
  margin: 0 0 6px;
  color: #8da0bd;
  font-size: 13px;
}

.balance-card h3 {
  margin: 0;
  font-size: 38px;
  color: #ffffff;
}

.withdraw-button {
  border: 0;
  border-radius: 10px;
  padding: 13px 21px;
  background: #0877ff;
  color: #ffffff;
  font-weight: 800;
}

.withdraw-button:hover,
.primary-button:hover {
  background: #2185ff;
}

.withdraw-button.disabled {
  opacity: 0.35;
}

.message {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 13px;
}

.message.error {
  background: #251016;
  border: 1px solid #61202b;
  color: #ff8997;
}

.message.success {
  background: #071b2d;
  border: 1px solid #104d83;
  color: #63b3ff;
}

.invite-card {
  margin-top: 22px;
  background: #090e17;
  border: 1px solid #172b47;
  border-radius: 18px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.invite-copy {
  display: flex;
  align-items: center;
  gap: 13px;
}

.invite-icon {
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: #071b36;
  color: #2990ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 800;
}

.invite-card h3 {
  margin: 0 0 5px;
  font-size: 16px;
}

.invite-card p {
  margin: 0;
  color: #8090aa;
  font-size: 13px;
}

.invite-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.social-button {
  background: #0d1b2d;
  border: 1px solid #1c3a61;
  color: #7fc0ff;
  border-radius: 9px;
  padding: 10px 13px;
  font-size: 13px;
  font-weight: 750;
}

.tasks-section {
  margin-top: 34px;
}

.section-heading {
  margin-bottom: 14px;
}

.progress-track {
  width: 100%;
  height: 7px;
  background: #111b2a;
  border-radius: 100px;
  overflow: hidden;
  margin-bottom: 18px;
}

.progress-fill {
  height: 100%;
  background: #0877ff;
  border-radius: inherit;
  transition: width 0.3s ease;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.task-card {
  background: #090e17;
  border: 1px solid #172b47;
  border-radius: 15px;
  padding: 17px;
  display: flex;
  gap: 13px;
}

.completed-card {
  opacity: 0.55;
}

.task-number {
  width: 32px;
  height: 32px;
  min-width: 32px;
  border-radius: 9px;
  background: #071a33;
  color: #409cff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.task-content {
  flex: 1;
  min-width: 0;
}

.task-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.task-heading h3 {
  margin: 0;
  font-size: 15px;
  color: #ffffff;
}

.reward {
  white-space: nowrap;
  font-size: 12px;
  font-weight: 800;
  color: #3f9cff;
}

.task-content p {
  margin: 7px 0 14px;
  color: #7d8da6;
  font-size: 13px;
  line-height: 1.45;
}

.task-button,
.completed-button {
  width: 100%;
  border-radius: 9px;
  padding: 10px;
  font-size: 13px;
  font-weight: 750;
}

.task-button {
  border: 0;
  background: #0877ff;
  color: #ffffff;
}

.completed-button {
  border: 1px solid #20334d;
  background: #0c131e;
  color: #657791;
}
`;
const extraStyles = `
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 22px;
}

.login-card {
  width: min(430px, 100%);
  background: #090e17;
  border: 1px solid #193250;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 70px rgba(0, 82, 190, 0.16);
}

.login-card .brand {
  margin-bottom: 26px;
}

.login-card label,
.modal label {
  display: block;
  margin: 16px 0 7px;
  color: #9aabc2;
  font-size: 12px;
  font-weight: 750;
}

.login-card input,
.modal input {
  width: 100%;
  border: 1px solid #1b3453;
  border-radius: 10px;
  padding: 12px 13px;
  outline: none;
  background: #050a11;
  color: #ffffff;
}

.login-card input:focus,
.modal input:focus {
  border-color: #0877ff;
  box-shadow: 0 0 0 3px rgba(8, 119, 255, 0.12);
}

.language-select {
  display: flex;
  align-items: center;
  border: 1px solid #1b3453;
  border-radius: 10px;
  overflow: hidden;
  background: #050a11;
}

.selected-flag {
  padding-left: 12px;
  font-size: 20px;
}

.language-select select {
  flex: 1;
  border: 0;
  outline: 0;
  color: #ffffff;
  padding: 12px;
  background: transparent;
}

.language-select option {
  background: #0a1019;
}

.storage-note {
  margin: 16px 0 0;
  color: #687b96;
  text-align: center;
  font-size: 11px;
  line-height: 1.5;
}

.primary-button,
.secondary-button {
  width: 100%;
  border-radius: 10px;
  padding: 12px 15px;
  margin-top: 15px;
  font-weight: 750;
}

.primary-button {
  border: 0;
  background: #0877ff;
  color: #ffffff;
}

.secondary-button {
  border: 1px solid #1d4a7c;
  background: #0b1c30;
  color: #6fb5ff;
}

.text-button {
  width: 100%;
  border: 0;
  background: transparent;
  color: #737f92;
  padding: 12px;
  margin-top: 5px;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 3, 8, 0.84);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 18px;
  overflow-y: auto;
}

.modal {
  position: relative;
  width: min(440px, 100%);
  max-height: calc(100vh - 36px);
  overflow-y: auto;
  background: #090e17;
  border: 1px solid #1c3656;
  border-radius: 20px;
  padding: 27px;
  box-shadow: 0 25px 90px rgba(0, 70, 170, 0.2);
}

.back-button {
  border: 1px solid #1b3453;
  background: #0b1421;
  color: #75baff;
  border-radius: 9px;
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 750;
  margin-bottom: 18px;
}

.modal-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #071c38;
  color: #4ba3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 800;
}

.modal h2 {
  margin: 12px 0 8px;
  font-size: 23px;
  color: #ffffff;
}

.modal p {
  color: #7e90aa;
  font-size: 14px;
  line-height: 1.5;
}

.question-box {
  margin: 20px 0 14px;
  padding: 22px;
  border-radius: 13px;
  background: #07111e;
  border: 1px solid #193657;
  color: #ffffff;
  text-align: center;
  font-size: 28px;
  font-weight: 800;
}

.choose-label {
  margin-bottom: 8px !important;
  font-weight: 700;
}

.answer-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.answer-option {
  border: 1px solid #1c385a;
  background: #080f18;
  color: #dcecff;
  border-radius: 10px;
  padding: 14px;
  font-size: 17px;
  font-weight: 750;
}

.answer-option.selected {
  border-color: #0877ff;
  background: #0877ff;
  color: #ffffff;
}

.language-list {
  display: grid;
  gap: 8px;
}

.language-choice {
  width: 100%;
  border: 1px solid #1b3453;
  background: #080f18;
  color: #dcecff;
  border-radius: 10px;
  padding: 11px 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
}

.language-choice span:first-child {
  font-size: 21px;
}

.language-choice.selected {
  background: #0877ff;
  color: #ffffff;
  border-color: #0877ff;
}

.confirmation-box {
  margin-top: 17px;
  padding: 17px;
  border-radius: 12px;
  background: #07111e;
  border: 1px solid #193657;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.confirmation-box span {
  color: #778aa5;
  font-size: 13px;
}

.status-screen {
  min-height: 230px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.status-screen h2 {
  margin-top: 20px;
}

.spinner {
  width: 46px;
  height: 46px;
  border: 4px solid #17263a;
  border-top-color: #0877ff;
  border-radius: 50%;
  animation: rewards-spin 0.8s linear infinite;
}

.spinner.small {
  width: 30px;
  height: 30px;
  margin-top: 18px;
}

.success-circle,
.error-circle {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
  font-weight: 800;
}

.success-circle {
  background: #062844;
  color: #48a8ff;
}

.error-circle {
  background: #291017;
  color: #ff8292;
}

.support-links {
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.support-link {
  flex: 1;
  min-width: 120px;
  border: 1px solid #1b3c63;
  text-align: center;
  background: #0b1b2e;
  color: #72baff;
  border-radius: 9px;
  padding: 11px 13px;
  font-size: 13px;
  font-weight: 700;
}

.support-button {
  cursor: pointer;
}

@keyframes rewards-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 720px) {
  .topbar {
    padding: 11px 4%;
  }

  .brand h1 {
    font-size: 17px;
  }

  .brand-icon {
    width: 40px;
    height: 40px;
  }

  .top-actions {
    gap: 3px;
  }

  .language-mini select {
    max-width: 105px;
    padding: 8px 4px;
  }

  .logout-button {
    padding: 8px 4px;
    font-size: 12px;
  }

  .container {
    width: 92%;
    padding-top: 24px;
  }

  .welcome-row h2,
  .section-heading h2 {
    font-size: 23px;
  }

  .balance-card {
    padding: 22px;
    border-radius: 17px;
  }

  .balance-card h3 {
    font-size: 31px;
  }

  .withdraw-button {
    padding: 11px 13px;
  }

  .invite-card {
    flex-direction: column;
    align-items: stretch;
  }

  .invite-buttons {
    display: grid;
    grid-template-columns: 1fr;
  }

  .task-grid {
    grid-template-columns: 1fr;
  }

  .modal {
    padding: 23px;
    border-radius: 17px;
  }
}

@media (max-width: 420px) {
  .welcome-row {
    flex-direction: column;
    align-items: stretch;
  }

  .invite-count {
    flex-direction: row;
    justify-content: space-between;
  }

  .balance-card {
    flex-direction: column;
    align-items: stretch;
  }

  .withdraw-button {
    width: 100%;
  }

  .task-heading {
    flex-direction: column;
  }

  .login-card {
    padding: 23px;
  }

  .answer-grid {
    grid-template-columns: 1fr;
  }
}
`;

if (typeof document !== "undefined") {
  const styleId = "rewards-credits-extra-styles";

  if (!document.getElementById(styleId)) {
    const styleElement = document.createElement("style");
    styleElement.id = styleId;
    styleElement.textContent = extraStyles;
    document.head.appendChild(styleElement);
  }
}
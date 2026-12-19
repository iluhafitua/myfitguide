"use strict";
// FitGuide PWA. Всё хранится на устройстве (localStorage). Контент гайдов приходит с сервера один раз — по ключу.

const T = {
ru: {
  tabs:["Упражнения","Прогресс","Питание","Программы"], all_plans:"Все программы", bundle_tag:"Выгоднее всего", bundle_t:"Все 7 гайдов одним пакетом", price:"$9.90", bprice:"$37", oprice:"$69.30", saving:"Экономия $32.30 — это 47%", details:"Подробнее", buy_btn:"Купить", buy_bundle:"Купить пакет", open:"Открыть", owned:"Куплено", soon_t:"Оплата скоро откроется", soon_m:"Мы подключаем приём платежей. Загляните чуть позже — гайды уже готовы.", have_key:"Уже купили? Введите ключ из письма.", start_pos:"Начало", end_pos:"Конец", credits:"Фото упражнений: free-exercise-db (Unlicense). Карта мышц: react-body-highlighter (MIT, © 2020 GV79).", workouts_t:"Тренировки", days:["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],
  settings:"Настройки", lang:"Язык", key_title:"Ключ доступа", key_ph:"Например, ABCD-1234", key_btn:"Открыть гайд", key_bad:"Ключ не найден. Проверьте письмо после покупки.", key_net:"Нет соединения. Попробуйте ещё раз.", key_ok:"Готово! Гайды открыты.",
  key_hint:"Ключ приходит на почту после покупки гайда.", buy:"Купить гайд", my_guides:"Мои гайды", active:"Активный гайд", choose:"Выбрать",
  welcome:"Ваш план тренировок и питания", welcome_t:"Введите ключ из письма, чтобы открыть свой гайд. Упражнения и калькулятор калорий доступны сразу.",
  week:"Неделя {a} из {b}", phase:"Этап", today_plan:"План на сегодня", start:"Начать тренировку", next:"Следующая тренировка", home:"Дома", gym:"В зале",
  done_n:"Выполнено: {n}", warmup:"Разминка", cooldown:"Заминка", daily:"Ежедневный комплекс", stop:"Когда остановиться", finish:"Завершить тренировку", finished:"Тренировка записана. Отличная работа!",
  swap:"Заменить", swap_t:"Замена упражнения", swap_back:"Вернуть исходное", how:"Техника", rest:"Отдых", sets:"Подходы", skip:"Пропустить", plus15:"+15 с",
  mistake:"Частая ошибка", eq:"Инвентарь", muscles:"Мышцы", search:"Поиск упражнения", all:"Все",
  eqn:{bw:"Свой вес", db:"Гантели", band:"Резинка", bb:"Штанга", mach:"Тренажёр"},
  norm:"Норма калорий", profile:"Ваши данные", female:"Женщина", male:"Мужчина", age:"Возраст", height:"Рост, см", weight:"Вес, кг", activity:"Активность",
  acts:["Сидячая работа, мало шагов","2–3 тренировки + 6–8 тыс. шагов","3–5 тренировок + 8–10 тыс. шагов"], calc:"Рассчитать", kcal:"ккал", protein:"белок", g:"г",
  eaten:"Съедено", left:"Осталось", over:"Сверх нормы", day:"Меню на день", meals:["Завтрак","Обед","Перекус","Ужин"], add_food:"Своя еда", food_name:"Что съели", add:"Добавить",
  shop:"Список покупок", today_l:"Сегодня", search_food:"Продукт или блюдо", recent:"Недавние", favs:"Избранное", per100:"на 100 г", grams:"Вес порции, г", pcs:"шт", portion:"порция",
  to_diary:"+ В дневник", added:"Добавлено в дневник", custom_t:"Свой продукт", custom_btn:"+ Свой продукт", fat:"жиры", carbs:"углеводы", PFC:["Б","Ж","У"], no_res:"Ничего не нашлось. Добавьте свой продукт.",
  nofav:"Пока пусто. Отмечайте продукты звёздочкой.", norec:"Здесь появится то, что вы уже добавляли.", fav_t:"В избранное", menu_exact:"КБЖУ блюд посчитаны по базе продуктов. Масло для жарки и специи не учтены.", f_k100:"ккал на 100 г", f_p:"Белки", f_f:"Жиры", f_c:"Углеводы", meal_t:"Приём пищи", notes:"Принципы питания", est:"Калорийность блюд из меню — оценка по доле от дневной нормы меню.", formula:"Формула Миффлина — Сан-Жеора. Это ориентир: следите за весом 2–3 недели и корректируйте на 100–150 ккал.",
  prog:"Прогресс", add_entry:"Новая запись", date:"Дата", waist:"Талия, см", hips:"Бёдра, см", save:"Сохранить", none:"Пока нет записей. Взвешивайтесь утром натощак раз в неделю.",
  chart:"Вес", done_total:"Тренировок всего", this_week:"На этой неделе", del:"Удалить", last:"Последний вес",
  remind:"Напоминания", remind_t:"Добавьте тренировки в календарь телефона — он напомнит в нужное время, даже если приложение закрыто.", remind_days:"Дни", remind_time:"Время", remind_btn:"Добавить в календарь",
  install:"Установить на телефон", install_ios:"iPhone: нажмите «Поделиться» внизу Safari → «На экран „Домой“».", install_and:"Android: меню браузера ⋮ → «Установить приложение».",
  reset:"Удалить все данные", reset_q:"Удалить прогресс, дневник и ключи с этого устройства?", locked:"Откройте гайд ключом", locked_t:"Тренировки и меню появятся после ввода ключа из письма.",
  disc:"Материалы носят информационный характер и не заменяют консультацию врача. При боли, головокружении или ухудшении самочувствия прекратите тренировку.",
  info:"О программе", audience:"Для кого", principles:"Принципы", tips:"Советы", schedule:"Неделя", rest_day:"Сегодня по плану:", cal_today:"Калории сегодня", open_lib:"Открыть", replaced:"замена",
  free:"Без гайда: цель — поддержание веса, белок 1,6 г/кг.", goal:"Цель гайда", other:"Другое",
},
en: {
  tabs:["Exercises","Progress","Nutrition","Programs"], all_plans:"All programs", bundle_tag:"Best value", bundle_t:"All 7 guides in one bundle", price:"$9.90", bprice:"$37", oprice:"$69.30", saving:"You save $32.30 — that's 47%", details:"Details", buy_btn:"Buy", buy_bundle:"Buy the bundle", open:"Open", owned:"Purchased", soon_t:"Payment opens soon", soon_m:"We're setting up payments. Please check back a little later — the guides are ready.", have_key:"Already bought? Enter the key from your email.", start_pos:"Start", end_pos:"Finish", credits:"Exercise photos: free-exercise-db (Unlicense). Muscle map: react-body-highlighter (MIT, © 2020 GV79).", workouts_t:"Workouts", days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
  settings:"Settings", lang:"Language", key_title:"Access key", key_ph:"e.g. ABCD-1234", key_btn:"Unlock guide", key_bad:"Key not found. Please check your purchase email.", key_net:"No connection. Please try again.", key_ok:"Done! Your guides are unlocked.",
  key_hint:"You receive the key by email after buying a guide.", buy:"Buy a guide", my_guides:"My guides", active:"Active guide", choose:"Choose",
  welcome:"Your training and nutrition plan", welcome_t:"Enter the key from your email to unlock your guide. Exercises and the calorie calculator are free to use.",
  week:"Week {a} of {b}", phase:"Phase", today_plan:"Today's plan", start:"Start workout", next:"Next workout", home:"Home", gym:"Gym",
  done_n:"Done: {n}", warmup:"Warm-up", cooldown:"Cool-down", daily:"Daily routine", stop:"When to stop", finish:"Finish workout", finished:"Workout saved. Great job!",
  swap:"Swap", swap_t:"Swap exercise", swap_back:"Back to original", how:"Technique", rest:"Rest", sets:"Sets", skip:"Skip", plus15:"+15 s",
  mistake:"Common mistake", eq:"Equipment", muscles:"Muscles", search:"Search exercises", all:"All",
  eqn:{bw:"Bodyweight", db:"Dumbbells", band:"Band", bb:"Barbell", mach:"Machine"},
  norm:"Calorie target", profile:"Your details", female:"Female", male:"Male", age:"Age", height:"Height, cm", weight:"Weight, kg", activity:"Activity",
  acts:["Desk job, few steps","2–3 workouts + 6–8k steps","3–5 workouts + 8–10k steps"], calc:"Calculate", kcal:"kcal", protein:"protein", g:"g",
  eaten:"Eaten", left:"Left", over:"Over target", day:"Menu for the day", meals:["Breakfast","Lunch","Snack","Dinner"], add_food:"Your own food", food_name:"What you ate", add:"Add",
  shop:"Shopping list", today_l:"Today", search_food:"Food or dish", recent:"Recent", favs:"Favourites", per100:"per 100 g", grams:"Portion, g", pcs:"pc", portion:"portion",
  to_diary:"+ Add to diary", added:"Added to diary", custom_t:"Custom food", custom_btn:"+ Custom food", fat:"fat", carbs:"carbs", PFC:["P","F","C"], no_res:"Nothing found. Add a custom food.",
  nofav:"Empty for now. Star foods to keep them here.", norec:"Foods you add will show up here.", fav_t:"Favourite", menu_exact:"Macros are calculated from the food database. Cooking oil and spices are not counted.", f_k100:"kcal per 100 g", f_p:"Protein", f_f:"Fat", f_c:"Carbs", meal_t:"Meal", notes:"Nutrition principles", est:"Menu calories are estimated as a share of the menu's daily total.", formula:"Mifflin–St Jeor formula. It's a starting point: watch your weight for 2–3 weeks and adjust by 100–150 kcal.",
  prog:"Progress", add_entry:"New entry", date:"Date", waist:"Waist, cm", hips:"Hips, cm", save:"Save", none:"No entries yet. Weigh yourself once a week in the morning before breakfast.",
  chart:"Weight", done_total:"Workouts total", this_week:"This week", del:"Delete", last:"Latest weight",
  remind:"Reminders", remind_t:"Add your workouts to your phone's calendar — it will remind you on time, even when the app is closed.", remind_days:"Days", remind_time:"Time", remind_btn:"Add to calendar",
  install:"Install on your phone", install_ios:"iPhone: tap Share at the bottom of Safari → “Add to Home Screen”.", install_and:"Android: browser menu ⋮ → “Install app”.",
  reset:"Delete all data", reset_q:"Delete progress, diary and keys from this device?", locked:"Unlock your guide", locked_t:"Workouts and meal plans appear after you enter the key from your email.",
  disc:"This is general information and does not replace medical advice. Stop if you feel pain, dizziness or unwell.",
  info:"About the program", audience:"Who it's for", principles:"Principles", tips:"Tips", schedule:"Week", rest_day:"Today's plan:", cal_today:"Calories today", open_lib:"Open", replaced:"swapped",
  free:"No guide: goal is weight maintenance, protein 1.6 g/kg.", goal:"Guide goal", other:"Other",
},
de: {
  tabs:["Übungen","Fortschritt","Ernährung","Programme"], all_plans:"Alle Programme", bundle_tag:"Bestes Angebot", bundle_t:"Alle 7 Guides im Paket", price:"9,90 €", bprice:"37 €", oprice:"69,30 €", saving:"Du sparst 32,30 € – das sind 47 %", details:"Details", buy_btn:"Kaufen", buy_bundle:"Paket kaufen", open:"Öffnen", owned:"Gekauft", soon_t:"Bezahlung bald verfügbar", soon_m:"Wir richten gerade die Zahlung ein. Schau bald wieder vorbei – die Guides sind fertig.", have_key:"Schon gekauft? Gib den Schlüssel aus deiner E-Mail ein.", start_pos:"Start", end_pos:"Ende", credits:"Übungsfotos: free-exercise-db (Unlicense). Muskelkarte: react-body-highlighter (MIT, © 2020 GV79).", workouts_t:"Training", days:["Mo","Di","Mi","Do","Fr","Sa","So"],
  settings:"Einstellungen", lang:"Sprache", key_title:"Zugangsschlüssel", key_ph:"z. B. ABCD-1234", key_btn:"Guide freischalten", key_bad:"Schlüssel nicht gefunden. Prüfe die E-Mail zu deinem Kauf.", key_net:"Keine Verbindung. Bitte versuch es noch einmal.", key_ok:"Fertig! Deine Guides sind freigeschaltet.",
  key_hint:"Den Schlüssel bekommst du nach dem Kauf per E-Mail.", buy:"Guide kaufen", my_guides:"Meine Guides", active:"Aktiver Guide", choose:"Wählen",
  welcome:"Dein Trainings- und Ernährungsplan", welcome_t:"Gib den Schlüssel aus deiner E-Mail ein, um deinen Guide freizuschalten. Übungen und Kalorienrechner kannst du sofort nutzen.",
  week:"Woche {a} von {b}", phase:"Phase", today_plan:"Plan für heute", start:"Training starten", next:"Nächstes Training", home:"Zu Hause", gym:"Studio",
  done_n:"Erledigt: {n}", warmup:"Aufwärmen", cooldown:"Cool-down", daily:"Tägliches Programm", stop:"Wann aufhören", finish:"Training beenden", finished:"Training gespeichert. Starke Leistung!",
  swap:"Ersetzen", swap_t:"Übung ersetzen", swap_back:"Original wiederherstellen", how:"Technik", rest:"Pause", sets:"Sätze", skip:"Überspringen", plus15:"+15 s",
  mistake:"Häufiger Fehler", eq:"Ausrüstung", muscles:"Muskeln", search:"Übung suchen", all:"Alle",
  eqn:{bw:"Eigengewicht", db:"Kurzhanteln", band:"Band", bb:"Langhantel", mach:"Gerät"},
  norm:"Kalorienziel", profile:"Deine Daten", female:"Frau", male:"Mann", age:"Alter", height:"Größe, cm", weight:"Gewicht, kg", activity:"Aktivität",
  acts:["Bürojob, wenige Schritte","2–3 Trainings + 6.000–8.000 Schritte","3–5 Trainings + 8.000–10.000 Schritte"], calc:"Berechnen", kcal:"kcal", protein:"Eiweiß", g:"g",
  eaten:"Gegessen", left:"Übrig", over:"Über dem Ziel", day:"Menü des Tages", meals:["Frühstück","Mittagessen","Snack","Abendessen"], add_food:"Eigenes Essen", food_name:"Was du gegessen hast", add:"Hinzufügen",
  shop:"Einkaufsliste", today_l:"Heute", search_food:"Lebensmittel oder Gericht", recent:"Zuletzt", favs:"Favoriten", per100:"pro 100 g", grams:"Portion, g", pcs:"Stk.", portion:"Portion",
  to_diary:"+ Ins Tagebuch", added:"Zum Tagebuch hinzugefügt", custom_t:"Eigenes Lebensmittel", custom_btn:"+ Eigenes Lebensmittel", fat:"Fett", carbs:"Kohlenhydrate", PFC:["E","F","K"], no_res:"Nichts gefunden. Füge ein eigenes Lebensmittel hinzu.",
  nofav:"Noch leer. Markiere Lebensmittel mit dem Stern.", norec:"Hier erscheint, was du schon hinzugefügt hast.", fav_t:"Favorit", menu_exact:"Nährwerte aus der Lebensmitteldatenbank berechnet. Bratöl und Gewürze nicht mitgezählt.", f_k100:"kcal pro 100 g", f_p:"Eiweiß", f_f:"Fett", f_c:"Kohlenhydrate", meal_t:"Mahlzeit", notes:"Ernährungsprinzipien", est:"Die Kalorien der Menü-Gerichte sind ein Schätzwert anteilig am Tagesziel des Menüs.", formula:"Mifflin-St-Jeor-Formel. Ein Richtwert: Beobachte dein Gewicht 2–3 Wochen und passe um 100–150 kcal an.",
  prog:"Fortschritt", add_entry:"Neuer Eintrag", date:"Datum", waist:"Taille, cm", hips:"Hüfte, cm", save:"Speichern", none:"Noch keine Einträge. Wiege dich einmal pro Woche morgens vor dem Frühstück.",
  chart:"Gewicht", done_total:"Trainings gesamt", this_week:"Diese Woche", del:"Löschen", last:"Aktuelles Gewicht",
  remind:"Erinnerungen", remind_t:"Trag deine Trainings in den Kalender deines Handys ein – er erinnert dich pünktlich, auch wenn die App geschlossen ist.", remind_days:"Tage", remind_time:"Uhrzeit", remind_btn:"Zum Kalender hinzufügen",
  install:"Aufs Handy installieren", install_ios:"iPhone: In Safari unten auf „Teilen“ → „Zum Home-Bildschirm“.", install_and:"Android: Browsermenü ⋮ → „App installieren“.",
  reset:"Alle Daten löschen", reset_q:"Fortschritt, Tagebuch und Schlüssel von diesem Gerät löschen?", locked:"Schalte deinen Guide frei", locked_t:"Trainings und Menüs erscheinen, sobald du den Schlüssel aus deiner E-Mail eingibst.",
  disc:"Allgemeine Informationen, kein Ersatz für ärztlichen Rat. Hör bei Schmerzen, Schwindel oder Unwohlsein sofort auf.",
  info:"Über das Programm", audience:"Für wen", principles:"Prinzipien", tips:"Tipps", schedule:"Woche", rest_day:"Heute laut Plan:", cal_today:"Kalorien heute", open_lib:"Öffnen", replaced:"ersetzt",
  free:"Ohne Guide: Ziel ist Gewicht halten, Eiweiß 1,6 g/kg.", goal:"Ziel des Guides", other:"Sonstiges",
}};

const ICON = {
  today:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  train:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  food:'<path d="M12 7c-2-2-7-2-7 4 0 5 4 9 7 9s7-4 7-9c0-6-5-6-7-4zM12 7c0-2 1-4 3-5"/>',
  prog:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  lib:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  chev:'<path d="M9 5l7 7-7 7"/>', check:'<path d="M5 12l5 5 9-10"/>',
};
const svg = (p, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const $ = (s) => document.querySelector(s);
const ymd = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const today = () => ymd(new Date());
const dayIdx = (d = new Date()) => (d.getDay() + 6) % 7;

// ---------- состояние ----------
const KEY = "fg", CKEY = "fg-content";
const DEF = { lang:null, tab:"lib", gid:null, place:"home", start:null, unlocked:[], keys:[], done:{}, sets:{}, swaps:{}, profile:null, food:{}, custom:[], fav:[], log:[], remind:{ days:[0,2,4], time:"18:00" } };
let S = DEF, C = null, LIB = null, FOODS = null;
try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; C = JSON.parse(localStorage.getItem(CKEY) || "null"); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
if (!["lib", "prog", "food", "plans"].includes(S.tab)) S.tab = "lib";
if (!S.lang) { let n = (navigator.language || "ru").slice(0, 2); try { n = localStorage.getItem("lang") || n; } catch {} /* язык, выбранный на сайте */ S.lang = n === "de" ? "de" : n === "en" ? "en" : "ru"; }
const L = () => T[S.lang];
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const num = (n) => Math.round(n).toLocaleString(S.lang === "en" ? "en-US" : S.lang === "de" ? "de-DE" : "ru-RU");
const G = () => (C && S.gid && C[S.lang]?.guides[S.gid]) || null;
const ex = (id) => LIB.ex.find((e) => e.id === id);

// ---------- разбор строк из гайдов ----------
const setsCount = (s) => Math.min(8, Math.max(1, parseInt(String(s), 10) || 1));
function restSec(s) { const m = /(\d+)/.exec(String(s)); if (!m) return 0; return /мин|min/i.test(s) ? m[1] * 60 : +m[1]; }
function nums(s) { return (String(s).match(/\d[\d\s.,\u00a0\u202f]*\d|\d/g) || []).map((x) => +x.replace(/\D/g, "")); }
function curWeek(g) { const d = Math.floor((Date.now() - new Date(S.start || today())) / 864e5); return Math.min(g.weeks, Math.max(1, Math.floor(d / 7) + 1)); }
function phaseFor(g, w) { return g.phases.find((p) => { const n = nums(p[0]); return w >= n[0] && w <= (n[1] || n[0]); }) || g.phases[g.phases.length - 1]; }
const doneList = (gid, place) => (S.done[gid + "|" + place] ||= []);

// ---------- норма калорий ----------
function norm() {
  const p = S.profile; if (!p) return null;
  const g = G(), goal = g ? g.calc.goal : 0, pk = g ? g.calc.protein : 1.6, fk = g?.calc.fat || 0.9;
  const bmr = 10 * p.w + 6.25 * p.h - 5 * p.age + (p.sex === "m" ? 5 : -161);
  const kcal = bmr * [1.2, 1.375, 1.55][p.act] * (1 + goal), prot = p.w * pk, fat = p.w * fk;
  return { kcal, prot, fat, carb: Math.max(0, (kcal - 4 * prot - 9 * fat) / 4) };
}

// ---------- экраны ----------
const views = {
  plans() {
    const t = L(), g = G();
    if (g && state.w != null) return workout(g, state.w);
    if (!g) return `<h1 class="d title">${t.tabs[3]}</h1>${catalog()}<div class="card"><p class="muted" style="margin-top:0">${t.have_key}</p>${keyForm()}</div>`;
    const w = curWeek(g), ph = phaseFor(g, w), list = g.workouts[S.place], done = doneList(g.id, S.place), nx = done.length % list.length;
    return `<div class="eyebrow">${fmt(t.week, { a: w, b: g.weeks })}</div><h1 class="d title">${esc(g.title)}</h1>
    <div class="card"><h3>${t.today_plan}</h3><p style="margin:0 0 4px">${t.rest_day} <b>${esc(g.schedule[dayIdx()][1])}</b></p>
      <p class="muted small" style="margin:0 0 14px">${t.phase}: ${esc(ph[1])} · ${esc(ph[2])}</p>
      <div class="muted small">${t.next}</div><div style="font-weight:700;margin-bottom:12px">${esc(list[nx][0])}</div>
      <button class="btn full" data-act="open-w" data-w="${nx}">${t.start}</button></div>
    <h2 class="d" style="font-size:18px;margin:22px 0 10px">${t.workouts_t}</h2>${placeSeg()}
    <div class="card" style="margin-top:12px"><ul class="list">${list.map((x, i) => `<li><button class="item" data-act="open-w" data-w="${i}"><span class="grow"><span class="t">${esc(x[0])}</span><br><span class="s">${x[1].length} · ${fmt(t.done_n, { n: done.filter((d) => d.w === i).length })}</span></span>${svg(ICON.chev, "chev")}</button></li>`).join("")}</ul></div>
    ${g.daily.length ? `<details class="card"><summary>${t.daily}</summary>${simpleList(g.daily)}</details>` : ""}
    <details class="card"><summary>${t.warmup}</summary>${simpleList(C[S.lang].common.warmup)}</details>
    <details class="card"><summary>${t.cooldown}</summary>${simpleList(C[S.lang].common.cooldown)}</details>
    <details class="card warn"><summary>${t.stop}</summary><ul>${C[S.lang].common.stop.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${g.warning ? `<p class="small">${esc(g.warning)}</p>` : ""}</details>
    <details class="card"><summary>${t.schedule}</summary><ul class="list">${g.schedule.map((d, i) => `<li class="row" style="padding:8px 0;${i === dayIdx() ? "color:var(--g);font-weight:700" : ""}"><span style="width:36px">${esc(d[0])}</span><span>${esc(d[1])}</span></li>`).join("")}</ul></details>
    ${info(g)}
    <h2 class="d" style="font-size:18px;margin:26px 0 12px">${t.all_plans}</h2>${catalog()}<p class="disc">${t.disc}</p>`;
  },
  food() {
    const t = L(), g = G(), n = norm(), d = state.fd || today(), F = foodDay(d), tot = sumItems(F.items), isT = d === today();
    const dd = new Date(d + "T12:00"), dl = isT ? t.today_l : dd.toLocaleDateString(S.lang, { weekday: "short", day: "numeric", month: "short" });
    let h = `<h1 class="d title">${t.tabs[2]}</h1>
    <div class="row sp card" style="padding:6px"><button class="btn ghost sm" data-act="fdate" data-n="-1" aria-label="‹">‹</button><b>${esc(dl)}</b><button class="btn ghost sm" data-act="fdate" data-n="1" aria-label="›" ${isT ? "disabled" : ""}>›</button></div>`;
    const bar = (v, max) => `<div class="bar"><i style="width:${max ? Math.min(100, v / max * 100) : 0}%${v > max * 1.05 ? ";background:#ffb020" : ""}"></i></div>`;
    h += n ? `<div class="card"><div class="row sp"><h3>${t.norm}</h3><button class="link" data-act="profile">${t.profile}</button></div>
      <div class="big">${num(tot.k)} <span class="muted small">/ ${num(n.kcal)} ${t.kcal}</span></div>${bar(tot.k, n.kcal)}
      <div class="muted small">${n.kcal - tot.k >= 0 ? t.left : t.over}: <b style="color:#fff">${num(Math.abs(n.kcal - tot.k))} ${t.kcal}</b></div>
      <div class="grid3" style="margin-top:12px">${[[t.protein, tot.p, n.prot], [t.fat, tot.f, n.fat], [t.carbs, tot.u, n.carb]].map(([l, v, m]) => `<div class="small"><span class="muted">${l}</span><br><b>${num(v)}</b> <span class="muted">/ ${num(m)} ${t.g}</span>${bar(v, m)}</div>`).join("")}</div>
      <p class="muted small" style="margin:10px 0 0">${g ? `${t.goal}: ${esc(g.nutrition.deficit)}` : t.free}</p></div>`
      : `<div class="card"><h3>${t.norm}</h3>${profileForm()}</div>`;
    h += t.meals.map((ml, m) => { const its = F.items.map((x, i) => [x, i]).filter(([x]) => x.m === m), st = sumItems(its.map(([x]) => x));
      return `<div class="card"><div class="row sp"><h3 style="margin:0">${ml}${its.length ? ` <span class="muted small">· ${num(st.k)} ${t.kcal}</span>` : ""}</h3><button class="btn sm" data-act="fadd" data-m="${m}" aria-label="${t.add}: ${ml}">+</button></div>
      ${its.length ? `<ul class="list" style="margin-top:6px">${its.map(([x, i]) => { const f = food(x.f), r = macros(f, x.g); return `<li><button class="item" data-act="fedit" data-i="${i}" style="padding:10px 0;min-height:48px"><span class="grow"><span class="t">${esc(f.n)}</span><br><span class="s">${num(x.g)} ${t.g} · ${num(r.k)} ${t.kcal} · ${pfc(r)}</span></span></button></li>`; }).join("")}</ul>` : ""}</div>`; }).join("");
    if (g) {
      const m = g.nutrition.menu, di = F.day ?? dayIdx(dd), row = m.days[di], mi = g.menuItems?.[di]; // нет у контента, открытого до обновления — до повторного ввода ключа
      h += `<h2 class="d" style="font-size:18px;margin:22px 0 10px">${t.day}</h2><div class="card"><div class="chips" style="margin:0 -18px 6px;padding-inline:18px">${m.days.map((x, i) => `<button class="chip ${i === di ? "on" : ""}" data-act="mday" data-i="${i}">${esc(x[0])}</button>`).join("")}</div>
        ${row.slice(1).map((dish, i) => { const r = mi && sumItems(mi[i].map(([f, gr]) => ({ f, g: gr }))); return `<div class="meal" style="display:block"><div class="small muted">${t.meals[i]}${r ? ` · ${num(r.k)} ${t.kcal} · ${pfc(r)}` : ""}</div><div style="margin:2px 0 8px">${esc(dish)}</div>${mi ? `<button class="btn ghost sm" data-act="madd" data-i="${i}">${t.to_diary}</button>` : ""}</div>`; }).join("")}
        <p class="muted small" style="margin:8px 0 0">${t.menu_exact}</p></div>`;
      h += `<details class="card"><summary>${t.shop}</summary><ul>${Object.entries(m.shop).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul></details>
      <details class="card"><summary>${t.notes}</summary><ul><li>${t.protein}: ${esc(g.nutrition.protein)}</li><li>${esc(g.nutrition.fat)}</li>${g.nutrition.notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
    }
    if (n) h += `<p class="disc">${t.formula}</p>`;
    return h;
  },

  prog() {
    const t = L(), log = [...S.log].sort((a, b) => a.d.localeCompare(b.d)), all = Object.values(S.done).flat();
    const wk = all.filter((x) => Date.now() - new Date(x.d) < 7 * 864e5).length;
    return `<h1 class="d title">${t.prog}</h1>
    <div class="stats" style="margin-bottom:14px"><div class="stat"><span class="muted small">${t.done_total}</span><b>${all.length}</b></div><div class="stat"><span class="muted small">${t.this_week}</span><b>${wk}</b></div></div>
    <div class="card"><h3>${t.add_entry}</h3><form data-form="log"><div class="grid2"><label class="f">${t.date}<input name="d" type="date" value="${today()}" max="${today()}" required></label><label class="f">${t.weight}<input name="w" type="number" inputmode="decimal" step="0.1" min="30" max="300"></label></div>
      <div class="grid2"><label class="f">${t.waist}<input name="waist" type="number" inputmode="decimal" step="0.5" min="40" max="200"></label><label class="f">${t.hips}<input name="hips" type="number" inputmode="decimal" step="0.5" min="40" max="200"></label></div>
      <button class="btn full">${t.save}</button></form></div>
    ${log.filter((x) => x.w).length > 1 ? `<div class="card chart"><h3>${t.chart}</h3>${chart(log.filter((x) => x.w))}</div>` : ""}
    <div class="card">${log.length ? `<table><tr><th>${t.date}</th><th>${t.weight}</th><th>${t.waist}</th><th>${t.hips}</th><th></th></tr>${log.slice().reverse().map((x) => `<tr><td>${x.d.slice(5).split("-").reverse().join(".")}</td><td>${x.w ?? "–"}</td><td>${x.waist ?? "–"}</td><td>${x.hips ?? "–"}</td><td><button class="link small" data-act="log-del" data-d="${x.d}" aria-label="${t.del}">×</button></td></tr>`).join("")}</table>` : `<p class="muted" style="margin:0">${t.none}</p>`}</div>`;
  },
  lib() {
    const t = L(), q = (state.q || "").toLowerCase(), grp = state.grp || "";
    const items = LIB.ex.filter((e) => (!grp || (e.cats || [e.g]).includes(grp)) && (!q || e[S.lang].n.toLowerCase().includes(q)));
    return `<h1 class="d title">${t.tabs[0]}</h1>
    <label class="f"><span class="sr" style="position:absolute;left:-9999px">${t.search}</span><input id="q" type="search" placeholder="${t.search}" value="${esc(state.q || "")}" autocomplete="off"></label>
    <div class="chips"><button class="chip ${grp ? "" : "on"}" data-act="grp" data-g="">${t.all}</button>${(LIB.cats || Object.entries(LIB.groups).map(([k, v]) => [k, ...v])).map(([k, ...v]) => `<button class="chip ${grp === k ? "on" : ""}" data-act="grp" data-g="${k}">${esc(v[["ru","en","de"].indexOf(S.lang)])}</button>`).join("")}</div>
    <div class="card"><ul class="list">${items.map((e) => `<li><button class="item" data-act="ex" data-id="${e.id}"><span class="grow"><span class="t">${esc(e[S.lang].n)}</span><br><span class="s">${esc(grpName(e.g))} · ${t.eqn[e.eq]}</span></span>${svg(ICON.chev, "chev")}</button></li>`).join("")}</ul></div>`;
  },
};
const state = { w: null, q: "", grp: "" };
const grpName = (g) => LIB.groups[g][["ru","en","de"].indexOf(S.lang)];

function placeSeg() { const t = L(); return `<div class="seg" role="group"><button class="${S.place === "home" ? "on" : ""}" data-act="place" data-p="home" aria-pressed="${S.place === "home"}">${t.home}</button><button class="${S.place === "gym" ? "on" : ""}" data-act="place" data-p="gym" aria-pressed="${S.place === "gym"}">${t.gym}</button></div>`; }
function simpleList(rows) { return `<ul class="list">${rows.map((r) => `<li class="ex"><div class="name">${esc(r[0])}${r[3] ? ` <button class="link small" data-act="ex" data-id="${r[3]}">${L().how}</button>` : ""}</div><div class="meta">${esc(r[1])}</div><div class="tip" style="margin:0">${esc(r[2])}</div></li>`).join("")}</ul>`; }
function info(g) { const t = L(); return `<details class="card"><summary>${t.info}</summary><h3 style="margin-top:12px">${t.audience}</h3><ul>${g.audience.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h3 style="margin-top:12px">${t.principles}</h3><ul>${g.principles.map((x) => `<li><b>${esc(x[0])}.</b> ${esc(x[1])}</li>`).join("")}</ul><h3 style="margin-top:12px">${t.tips}</h3><ul>${g.extra.map((x) => `<li><b>${esc(x[0])}.</b> ${esc(x[1])}</li>`).join("")}</ul></details>`; }
function keyForm() { const t = L(); return `<form data-form="key"><label class="f">${t.key_title}<input name="key" placeholder="${t.key_ph}" autocomplete="off" autocapitalize="characters" spellcheck="false" required maxlength="100"></label><div class="err" id="key-msg" role="status"></div><button class="btn full">${t.key_btn}</button><p class="muted small" style="margin:10px 0 0">${t.key_hint} <a class="g" href="../#guides">${t.buy}</a></p></form>`; }
// ---------- каталог: как на сайте — карточки гайдов, подробности, покупка ----------
// Заглушка оплаты: сюда вставить ссылки платёжного сервиса (те же, что в landing/index.html → PAY_LINKS)
const PAY_LINKS = { "guide-01":"", "guide-02":"", "guide-03":"", "guide-04":"", "guide-05":"", "guide-06":"", "guide-07":"", "bundle":"" };
const cover = (i) => `../img/covers/${S.lang === "ru" ? "" : S.lang + "/"}${String(i + 1).padStart(2, "0")}.webp`;
function catalog() {
  const t = L(), cat = LIB.catalog[S.lang];
  return `<div class="card bundle"><span class="tag">${t.bundle_tag}</span><h3 class="d" style="font-size:20px;margin:10px 0 12px">${t.bundle_t}</h3>
    <div class="fan">${cat.map((_, i) => `<img src="${cover(i)}" alt="" width="44" height="62" loading="lazy">`).join("")}</div>
    <div class="row wrap" style="gap:4px 14px;margin:12px 0"><span class="big">${t.bprice}</span><s class="muted">${t.oprice}</s><span class="g small" style="font-weight:700;width:100%">${t.saving}</span></div>
    <button class="btn full" data-act="buy" data-id="bundle">${t.buy_bundle}</button></div>
  ${cat.map((c, i) => { const own = S.unlocked.includes(c.id); return `<div class="card gcard"><button class="gcover" data-act="gd" data-i="${i}" aria-label="${t.details}: ${esc(c.t)}"><img src="${cover(i)}" alt="" width="84" height="119" loading="lazy"></button>
    <div class="grow"><div class="eyebrow" style="font-size:11px">${esc(c.m)}</div><h3 style="margin:4px 0 6px">${esc(c.t)}</h3><div class="row wrap" style="gap:8px">
    ${own ? `<span class="tag">${t.owned}</span><button class="btn sm" data-act="pick" data-id="${c.id}">${t.open}</button>` : `<b class="price">${t.price}</b><button class="btn sm ghost" data-act="gd" data-i="${i}">${t.details}</button><button class="btn sm" data-act="buy" data-id="${c.id}">${t.buy_btn}</button>`}</div></div></div>`; }).join("")}`;
}
function guideSheet(i) {
  const t = L(), c = LIB.catalog[S.lang][i], own = S.unlocked.includes(c.id);
  openSheet(`<div class="row" style="gap:16px;align-items:center;padding-right:40px"><img src="${cover(i)}" alt="" width="92" height="130" style="border-radius:8px;flex:none;box-shadow:0 0 0 1px rgba(57,255,20,.25)"><div><div class="eyebrow" style="font-size:12px">${esc(c.m)}</div><h2 style="font-size:22px;margin-top:6px">${esc(c.t)}</h2></div></div>
    <p style="color:#cfd6dc">${esc(c.f)}</p><ul style="padding-left:20px">${c.l.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join("")}</ul>
    ${own ? `<button class="btn full" data-act="pick" data-id="${c.id}">${t.open}</button>` : `<div class="row sp" style="margin-top:18px"><span class="big">${t.price}</span><button class="btn" data-act="buy" data-id="${c.id}">${t.buy_btn}</button></div>`}`);
}
function buy(id) {
  const t = L(); if (PAY_LINKS[id]) { location.href = PAY_LINKS[id]; return; }
  openSheet(`<h2 class="d" style="font-size:20px;margin-bottom:10px;padding-right:40px">${t.soon_t}</h2><p class="muted">${t.soon_m}</p><p class="muted small">${t.key_hint}</p>`);
}

function workout(g, wi) {
  const t = L(), w = g.workouts[S.place][wi], k = `${g.id}|${S.place}|${wi}`, st = (S.sets[k] ||= {});
  return `<button class="link" data-act="back">← ${esc(g.title)}</button><h1 class="d title">${esc(w[0])}</h1>
  <details class="card"><summary>${t.warmup}</summary>${simpleList(C[S.lang].common.warmup)}</details>
  <div class="card"><ul class="list">${w[1].map((e, ei) => {
    const sw = S.swaps[`${k}|${ei}`], id = sw || e[4], le = id && ex(id), name = sw ? le[S.lang].n : e[0], n = setsCount(e[1]), done = st[ei] || [];
    return `<li class="ex"><div class="name">${esc(name)} ${sw ? `<span class="tag">${t.replaced}</span>` : ""}</div><div class="meta">${t.sets}: ${esc(e[1])} · ${t.rest}: ${esc(e[2])}</div>${sw ? "" : `<div class="tip">${esc(e[3])}</div>`}
      <div class="sets">${Array.from({ length: n }, (_, si) => `<button class="set ${done[si] ? "on" : ""}" data-act="set" data-e="${ei}" data-s="${si}" data-r="${restSec(e[2])}" aria-pressed="${!!done[si]}" aria-label="${t.sets} ${si + 1}">${si + 1}</button>`).join("")}</div>
      <div class="acts">${id ? `<button class="link" data-act="ex" data-id="${id}">${t.how}</button><button class="link" data-act="swap" data-e="${ei}" data-id="${e[4]}">${t.swap}</button>` : ""}</div></li>`;
  }).join("")}</ul></div>
  <details class="card"><summary>${t.cooldown}</summary>${simpleList(C[S.lang].common.cooldown)}</details>
  <button class="btn full" data-act="finish" data-w="${wi}">${t.finish}</button><p class="disc">${t.disc}</p>`;
}

function chart(pts) {
  const W = 320, H = 140, P = 24, ws = pts.map((p) => +p.w), lo = Math.min(...ws) - 1, hi = Math.max(...ws) + 1;
  const x = (i) => P + (i * (W - 2 * P)) / (pts.length - 1), y = (v) => H - P - ((v - lo) * (H - 2 * P)) / (hi - lo);
  const line = pts.map((p, i) => `${x(i).toFixed(1)},${y(p.w).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L().chart}"><polyline points="${line}" fill="none" stroke="#39FF14" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.w)}" r="3.5" fill="#39FF14"/>`).join("")}
  <text x="${P}" y="14" fill="#a3acb6" font-size="11">${ws[0]}</text><text x="${W - P}" y="14" fill="#fff" font-size="12" font-weight="700" text-anchor="end">${ws[ws.length - 1]} ${S.lang === "ru" ? "кг" : "kg"}</text></svg>`;
}

function profileForm() {
  const t = L(), p = S.profile || { sex: G()?.calc.sex === "m" ? "m" : "w", age: "", h: "", w: "", act: 1 };
  return `<form data-form="profile"><div class="seg" style="margin-bottom:12px"><label style="flex:1"><input type="radio" name="sex" value="w" ${p.sex !== "m" ? "checked" : ""} hidden><span class="chip ${p.sex !== "m" ? "on" : ""}" style="display:block;text-align:center;border:0">${t.female}</span></label><label style="flex:1"><input type="radio" name="sex" value="m" ${p.sex === "m" ? "checked" : ""} hidden><span class="chip ${p.sex === "m" ? "on" : ""}" style="display:block;text-align:center;border:0">${t.male}</span></label></div>
  <div class="grid3"><label class="f">${t.age}<input name="age" type="number" inputmode="numeric" min="14" max="90" value="${p.age}" required></label><label class="f">${t.height}<input name="h" type="number" inputmode="numeric" min="120" max="230" value="${p.h}" required></label><label class="f">${t.weight}<input name="w" type="number" inputmode="decimal" step="0.1" min="30" max="300" value="${p.w}" required></label></div>
  <label class="f">${t.activity}<select name="act">${t.acts.map((a, i) => `<option value="${i}" ${+p.act === i ? "selected" : ""}>${a}</option>`).join("")}</select></label><button class="btn full">${t.calc}</button></form>`;
}

// ---------- питание: дневник ----------
function foodDay(d) {
  const F = (S.food[d] ||= { items: [], day: null });
  // миграция старого формата: {n, k, p} → свой продукт на 100 г
  F.items = F.items.map((x) => { if (x.f) return x; const id = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); S.custom.push({ id, n: x.n, k: +x.k || 0, p: +x.p || 0, f: 0, u: 0 }); return { f: id, g: 100, m: 2 }; });
  delete F.menu; return F;
}
function food(id) {
  const c = S.custom.find((x) => x.id === id); if (c) return { ...c, g: 100, pc: 0, cat: "custom" };
  const r = FOODS.by[id]; return r ? { id, cat: r[1], k: r[2], p: r[3], f: r[4], u: r[5], g: r[6], pc: r[7], n: r[8 + ["ru","en","de"].indexOf(S.lang)] } : { id, n: "?", k: 0, p: 0, f: 0, u: 0, g: 100, pc: 0 };
}
const macros = (f, g) => ({ k: f.k * g / 100, p: f.p * g / 100, f: f.f * g / 100, u: f.u * g / 100 });
function sumItems(items) { const s = { k: 0, p: 0, f: 0, u: 0 }; items.forEach((x) => { const r = macros(food(x.f), x.g); for (const k in s) s[k] += r[k]; }); return s; }
const pfc = (r) => L().PFC.map((l, i) => `${l} ${num([r.p, r.f, r.u][i])}`).join(" · ");
function recent() { const out = []; Object.keys(S.food).sort().reverse().forEach((d) => S.food[d].items.slice().reverse().forEach((x) => { if (x.f && !out.includes(x.f)) out.push(x.f); })); return out.slice(0, 30); }
function foodSearch(m) {
  state.fm = m; state.fcat = state.fcat || "recent"; const t = L(), li = ["ru","en","de"].indexOf(S.lang);
  openSheet(`<h2 class="d" style="font-size:20px;margin-bottom:12px">${t.meals[m]}</h2>
    <label class="f"><span style="position:absolute;left:-9999px">${t.search_food}</span><input id="fq" type="search" placeholder="${t.search_food}" autocomplete="off"></label>
    <div class="chips" id="fcats">${[["recent", t.recent], ["fav", t.favs], ...Object.entries(FOODS.cats).map(([k, v]) => [k, v[li]])].map(([k, l]) => `<button class="chip ${state.fcat === k ? "on" : ""}" data-act="fcat" data-c="${k}">${esc(l)}</button>`).join("")}</div>
    <div id="fres"></div><button class="btn ghost full" data-act="fcustom" style="margin-top:12px">${t.custom_btn}</button>`);
  $("#fq").oninput = drawRes; drawRes();
}
function drawRes() {
  const t = L(), q = ($("#fq")?.value || "").trim().toLowerCase(), cat = state.fcat;
  let ids = q ? [...S.custom.map((c) => c.id), ...FOODS.f.map((r) => r[0])].filter((id) => food(id).n.toLowerCase().includes(q))
    : cat === "recent" ? recent() : cat === "fav" ? S.fav.slice() : FOODS.f.filter((r) => r[1] === cat).map((r) => r[0]);
  if (q) ids.sort((a, b) => food(a).n.toLowerCase().indexOf(q) - food(b).n.toLowerCase().indexOf(q));
  const empty = q ? t.no_res : cat === "fav" ? t.nofav : cat === "recent" ? t.norec : t.no_res;
  $("#fres").innerHTML = ids.length ? `<ul class="list">${ids.slice(0, 80).map((id) => { const f = food(id); return `<li><button class="item" data-act="fpick" data-id="${id}" style="padding:10px 0;min-height:48px"><span class="grow"><span class="t">${S.fav.includes(id) ? "★ " : ""}${esc(f.n)}</span><br><span class="s">${num(f.k)} ${t.kcal} ${t.per100} · ${pfc(f)}</span></span>${svg(ICON.chev, "chev")}</button></li>`; }).join("")}</ul>` : `<p class="muted">${empty}</p>`;
}
function portionSheet(id, m, i) { // i — индекс записи при редактировании
  const t = L(), f = food(id), x = i != null ? foodDay(state.fd || today()).items[i] : null, g0 = x ? x.g : f.g;
  const qs = [...new Set(f.pc ? [f.g, f.g * 2, f.g * 3] : [50, 100, 150, 200, f.g])].sort((a, b) => a - b);
  openSheet(`<div class="row sp" style="align-items:flex-start"><h2 class="d" style="font-size:20px;margin:0 0 6px">${esc(f.n)}</h2><button class="btn ghost sm" data-act="ffav" data-id="${id}" aria-pressed="${S.fav.includes(id)}" aria-label="${t.fav_t}">${S.fav.includes(id) ? "★" : "☆"}</button></div>
    <p class="muted small" style="margin:0 0 14px">${num(f.k)} ${t.kcal} ${t.per100} · ${pfc(f)}</p>
    <form data-form="portion"><input type="hidden" name="id" value="${id}"><input type="hidden" name="i" value="${i ?? ""}">
    <label class="f">${t.grams}<input id="fgr" name="g" type="number" inputmode="decimal" min="1" max="3000" step="1" value="${g0}" required></label>
    <div class="chips" style="margin-top:-4px">${qs.map((q) => `<button type="button" class="chip" data-act="fq" data-g="${q}">${f.pc ? `${Math.round(q / f.g)} ${t.pcs} · ` : ""}${q} ${t.g}</button>`).join("")}</div>
    <div class="card" style="margin:4px 0 14px"><div class="big" id="fmk"></div><div class="muted small" id="fmp"></div></div>
    <label class="f">${t.meal_t}<select name="m">${t.meals.map((ml, j) => `<option value="${j}" ${j === (x ? x.m : m) ? "selected" : ""}>${ml}</option>`).join("")}</select></label>
    <button class="btn full">${x ? t.save : t.add}</button>${x ? `<button type="button" class="btn ghost full" style="margin-top:10px" data-act="fdel" data-i="${i}">${t.del}</button>` : ""}</form>`);
  const upd = () => { const r = macros(f, +$("#fgr").value || 0); $("#fmk").innerHTML = `${num(r.k)} <span class="muted small">${t.kcal}</span>`; $("#fmp").textContent = pfc(r); };
  $("#fgr").oninput = upd; upd();
}
function customSheet() {
  const t = L();
  openSheet(`<h2 class="d" style="font-size:20px;margin-bottom:12px">${t.custom_t}</h2><form data-form="custom"><label class="f">${t.food_name}<input name="n" required maxlength="60" autocomplete="off"></label>
    <div class="grid2"><label class="f">${t.f_k100}<input name="k" type="number" inputmode="decimal" step="0.1" min="0" max="900" required></label><label class="f">${t.f_p}, ${t.g}<input name="p" type="number" inputmode="decimal" step="0.1" min="0" max="100" value="0"></label>
    <label class="f">${t.f_f}, ${t.g}<input name="f" type="number" inputmode="decimal" step="0.1" min="0" max="100" value="0"></label><label class="f">${t.f_c}, ${t.g}<input name="u" type="number" inputmode="decimal" step="0.1" min="0" max="100" value="0"></label></div>
    <p class="muted small" style="margin-top:0">${t.per100}</p><button class="btn full">${t.add}</button></form>`);
}

// ---------- окно (лист снизу) ----------
const sheet = $("#sheet");
function openSheet(html) { $("#sheet-body").innerHTML = html; if (!sheet.open) sheet.showModal(); }
$("#sheet-x").onclick = () => sheet.close();
sheet.addEventListener("click", (e) => { if (e.target === sheet) { const r = sheet.getBoundingClientRect(); if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right) sheet.close(); } });

function body(m) { // анатомическая карта мышц спереди и сзади (контуры: react-body-highlighter, MIT)
  const side = (k, vb) => `<svg viewBox="0 0 1000 ${vb}" aria-hidden="true">${LIB.body[k].map(([mk, pts]) => `<polygon points="${pts}" class="${mk ? (m.includes(mk) ? "hit" : "mus") : "base"}"/>`).join("")}</svg>`;
  return `<div class="body">${side("front", 1960)}${side("back", 2210)}</div>`;
}
function exSheet(id) {
  const e = ex(id), t = L(), x = e[S.lang], mn = { ru:{chest:"грудь",abs:"пресс",obliques:"косые",biceps:"бицепс",triceps:"трицепс",quads:"квадрицепс",adductors:"приводящие",traps:"трапеция",lats:"широчайшие",lowback:"поясница",glutes:"ягодицы",hams:"бицепс бедра",delts:"дельты",calves:"икры"},
    en:{chest:"chest",abs:"abs",obliques:"obliques",biceps:"biceps",triceps:"triceps",quads:"quads",adductors:"adductors",traps:"traps",lats:"lats",lowback:"lower back",glutes:"glutes",hams:"hamstrings",delts:"shoulders",calves:"calves"},
    de:{chest:"Brust",abs:"Bauch",obliques:"seitliche Bauchmuskeln",biceps:"Bizeps",triceps:"Trizeps",quads:"Quadrizeps",adductors:"Adduktoren",traps:"Trapez",lats:"Latissimus",lowback:"unterer Rücken",glutes:"Po",hams:"Beinbeuger",delts:"Schultern",calves:"Waden"} }[S.lang];
  openSheet(`<div class="eyebrow">${esc(grpName(e.g))}</div><h2 class="d" style="font-size:22px;margin:6px 0 4px;padding-right:40px">${esc(x.n)}</h2>
    <p class="muted small" style="margin:0 0 12px">${t.eq}: ${t.eqn[e.eq]} · ${t.muscles}: ${e.m.map((k) => mn[k]).join(", ")}</p>
    ${e.ph ? `<div class="poses"><figure><img src="img/ex/${e.ph}-0.webp" alt="${esc(x.n)}: ${t.start_pos}" width="480" height="320"><figcaption>1 · ${t.start_pos}</figcaption></figure><span class="arrow" aria-hidden="true">${svg('<path d="M5 12h13M13 6l6 6-6 6"/>')}</span><figure><img src="img/ex/${e.ph}-1.webp" alt="${esc(x.n)}: ${t.end_pos}" width="480" height="320"><figcaption>2 · ${t.end_pos}</figcaption></figure></div>` : ""}
    ${body(e.m)}
    <h3>${t.how}</h3><ol style="padding-left:20px;margin:6px 0 14px">${x.s.map((s) => `<li style="margin-bottom:6px">${esc(s)}</li>`).join("")}</ol>
    <div class="card warn" style="margin:0"><b>${t.mistake}:</b> ${esc(x.x)}</div>`);
}
function swapSheet(ei, origId) {
  const t = L(), o = ex(origId), home = S.place === "home";
  const alts = LIB.ex.filter((e) => e.g === o.g && e.id !== origId && (!home || !["bb", "mach"].includes(e.eq)));
  openSheet(`<h2 class="d" style="font-size:20px;margin-bottom:10px;padding-right:40px">${t.swap_t}</h2><p class="muted small" style="margin-top:0">${esc(o[S.lang].n)} · ${esc(grpName(o.g))}</p>
    <ul class="list"><li><button class="item" data-act="swap-to" data-e="${ei}" data-id=""><span class="t">${t.swap_back}</span></button></li>${alts.map((e) => `<li><button class="item" data-act="swap-to" data-e="${ei}" data-id="${e.id}"><span class="grow"><span class="t">${esc(e[S.lang].n)}</span><br><span class="s">${t.eqn[e.eq]}</span></span></button></li>`).join("")}</ul>`);
}
function settingsSheet() {
  const t = L(), g = C && C[S.lang]?.guides, ids = S.unlocked;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  openSheet(`<h2 class="d" style="font-size:22px;margin-bottom:14px">${t.settings}</h2>
    <h3>${t.lang}</h3><div class="seg" style="margin:8px 0 18px">${["ru","en","de"].map((l) => `<button class="${S.lang === l ? "on" : ""}" data-act="lang" data-l="${l}" aria-pressed="${S.lang === l}">${l.toUpperCase()}</button>`).join("")}</div>
    ${ids.length ? `<h3>${t.my_guides}</h3><ul class="list" style="margin-bottom:18px">${ids.map((id) => `<li><button class="item" data-act="pick" data-id="${id}"><span class="check ${S.gid === id ? "on" : ""}">${svg(ICON.check)}</span><span class="grow t">${esc(g[id].title)}</span></button></li>`).join("")}</ul>` : ""}
    <h3>${t.key_title}</h3>${keyForm()}
    <h3 style="margin-top:22px">${t.remind}</h3><p class="muted small">${t.remind_t}</p>
    <div class="chips" style="margin:0 0 10px;padding:0">${t.days.map((d, i) => `<button class="chip ${S.remind.days.includes(i) ? "on" : ""}" data-act="rday" data-i="${i}" aria-pressed="${S.remind.days.includes(i)}">${d}</button>`).join("")}</div>
    <label class="f">${t.remind_time}<input type="time" id="rtime" value="${S.remind.time}"></label><button class="btn ghost full" data-act="ics">${t.remind_btn}</button>
    <h3 style="margin-top:22px">${t.install}</h3>${state.installEvt ? `<button class="btn full" data-act="install">${t.install}</button>` : `<p class="muted small">${ios ? t.install_ios : t.install_and}</p>`}
    <p class="disc">${t.disc}</p><p class="disc">${t.credits}</p><button class="link" style="color:#ff8a7a" data-act="reset">${t.reset}</button>`);
}

// ---------- напоминания: файл календаря .ics с еженедельным повтором ----------
function ics() {
  const t = L(), [hh, mm] = S.remind.time.split(":"), BY = ["MO","TU","WE","TH","FR","SA","SU"], days = S.remind.days.slice().sort();
  if (!days.length) return;
  const d = new Date(); d.setDate(d.getDate() + ((days[0] - dayIdx(d) + 7) % 7));
  const p2 = (n) => String(n).padStart(2, "0"), dt = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${hh}${mm}00`;
  const title = `FitGuide · ${G() ? G().title : t.tabs[3]}`;
  const txt = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//FitGuide//App//EN","BEGIN:VEVENT",`UID:fitguide-${Date.now()}@myfitguide`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART:${dt}`,"DURATION:PT1H",`RRULE:FREQ=WEEKLY;BYDAY=${days.map((i) => BY[i]).join(",")}`,`SUMMARY:${title.replace(/[,;]/g, " ")}`,"URL:https://iluhafitua.github.io/myfitguide/app/",
    "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-PT15M",`DESCRIPTION:${title.replace(/[,;]/g, " ")}`,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/calendar" })); a.download = "fitguide.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ---------- таймер отдыха ----------
let tmr = null;
function startTimer(sec) {
  if (!sec) return; clearInterval(tmr); const el = $("#timer"), t = L(); let end = Date.now() + sec * 1000;
  const draw = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.innerHTML = `<span class="muted small">${t.rest}</span><span class="big">${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}</span><button class="btn ghost sm" data-act="t15">${t.plus15}</button><button class="btn sm" data-act="tskip">${t.skip}</button>`;
    if (s <= 0) { stopTimer(); navigator.vibrate?.([200, 100, 200]); } };
  el.hidden = false; draw(); tmr = setInterval(draw, 250);
  state.addTime = (n) => { end += n * 1000; draw(); };
}
function stopTimer() { clearInterval(tmr); $("#timer").hidden = true; }

// ---------- ключ ----------
async function unlock(key, msg) {
  const t = L(); msg.className = "err"; msg.textContent = "…";
  try {
    const r = await fetch("/.netlify/functions/unlock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key }) });
    if (r.status === 404) { msg.textContent = t.key_bad; return; }
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    C = C || { ru: { guides: {} }, en: { guides: {} }, de: { guides: {} } };
    for (const l of ["ru", "en", "de"]) { C[l].common = j.data[l].common; Object.assign(C[l].guides, j.data[l].guides); }
    localStorage.setItem(CKEY, JSON.stringify(C));
    S.unlocked = [...new Set([...S.unlocked, ...j.guides])]; S.keys = [...new Set([...S.keys, key])];
    if (!S.gid) { S.gid = j.guides[0]; S.start = today(); }
    save(); msg.className = "ok"; msg.textContent = t.key_ok;
    setTimeout(() => { sheet.close(); render(); }, 700);
  } catch { msg.textContent = t.key_net; }
}

// ---------- отрисовка и события ----------
function render() {
  const t = L(), tabs = ["lib", "prog", "food", "plans"], ic = { lib: ICON.lib, prog: ICON.prog, food: ICON.food, plans: ICON.train };
  document.documentElement.lang = S.lang;
  $("#tabs").innerHTML = tabs.map((k, i) => `<button class="${S.tab === k ? "on" : ""}" data-act="tab" data-tab="${k}" ${S.tab === k ? 'aria-current="page"' : ""}>${svg(ic[k])}<span>${t.tabs[i]}</span></button>`).join("");
  $("#hguide").textContent = G() ? G().title : "";
  $("#settings").setAttribute("aria-label", t.settings);
  const v = $("#view"); v.innerHTML = views[S.tab](); v.classList.remove("view-in"); void v.offsetWidth; v.classList.add("view-in");
  const q = $("#q"); if (q) q.oninput = () => { state.q = q.value; const pos = q.selectionStart; render(); const n = $("#q"); n.focus(); n.setSelectionRange(pos, pos); };
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, d = b.dataset, g = G();
  if (a === "tab") { S.tab = d.tab; state.w = null; save(); render(); scrollTo(0, 0); }
  else if (a === "place") { S.place = d.p; save(); render(); }
  else if (a === "open-w") { S.tab = "plans"; state.w = +d.w; save(); render(); scrollTo(0, 0); }
  else if (a === "back") { state.w = null; render(); }
  else if (a === "set") {
    const k = `${g.id}|${S.place}|${state.w}`, st = (S.sets[k] ||= {}), arr = (st[d.e] ||= []); arr[d.s] = !arr[d.s]; save();
    b.classList.toggle("on", arr[d.s]); b.setAttribute("aria-pressed", arr[d.s]); if (arr[d.s]) startTimer(+d.r);
  }
  else if (a === "finish") { doneList(g.id, S.place).push({ d: today(), w: +d.w }); delete S.sets[`${g.id}|${S.place}|${d.w}`]; save(); stopTimer(); state.w = null; render(); toast(L().finished); }
  else if (a === "ex") exSheet(d.id);
  else if (a === "gd") guideSheet(+d.i);
  else if (a === "buy") buy(d.id);
  else if (a === "swap") swapSheet(d.e, d.id);
  else if (a === "swap-to") { const k = `${g.id}|${S.place}|${state.w}|${d.e}`; if (d.id) S.swaps[k] = d.id; else delete S.swaps[k]; save(); sheet.close(); render(); }
  else if (a === "grp") { state.grp = d.g; render(); }
  else if (a === "mday") { foodDay(state.fd || today()).day = +d.i; save(); render(); }
  else if (a === "fdate") { const x = new Date((state.fd || today()) + "T12:00"); x.setDate(x.getDate() + +d.n); const v = ymd(x); state.fd = v >= today() ? null : v; render(); }
  else if (a === "fadd") foodSearch(+d.m);
  else if (a === "fcat") { state.fcat = d.c; $("#fq").value = ""; document.querySelectorAll("#fcats .chip").forEach((c) => c.classList.toggle("on", c === b)); drawRes(); }
  else if (a === "fpick") portionSheet(d.id, state.fm);
  else if (a === "fedit") { const x = foodDay(state.fd || today()).items[+d.i]; portionSheet(x.f, x.m, +d.i); }
  else if (a === "fq") { $("#fgr").value = d.g; $("#fgr").oninput(); }
  else if (a === "ffav") { S.fav = S.fav.includes(d.id) ? S.fav.filter((x) => x !== d.id) : [d.id, ...S.fav]; save(); const on = S.fav.includes(d.id); b.textContent = on ? "★" : "☆"; b.setAttribute("aria-pressed", on); }
  else if (a === "fdel") { foodDay(state.fd || today()).items.splice(+d.i, 1); save(); sheet.close(); render(); }
  else if (a === "fcustom") customSheet();
  else if (a === "madd") { const F = foodDay(state.fd || today()); g.menuItems[F.day ?? dayIdx(new Date((state.fd || today()) + "T12:00"))][d.i].forEach(([f, gr]) => F.items.push({ f, g: gr, m: +d.i })); save(); render(); toast(L().added); }
  else if (a === "log-del") { S.log = S.log.filter((x) => x.d !== d.d); save(); render(); }
  else if (a === "profile") openSheet(`<h2 class="d" style="font-size:20px;margin-bottom:12px">${L().profile}</h2>${profileForm()}`);
  else if (a === "lang") { S.lang = d.l; save(); render(); settingsSheet(); }
  else if (a === "pick") { if (S.gid !== d.id) { S.gid = d.id; S.start = today(); } S.tab = "plans"; state.w = null; save(); if (sheet.open) sheet.close(); render(); scrollTo(0, 0); }
  else if (a === "rday") { const i = +d.i; S.remind.days = S.remind.days.includes(i) ? S.remind.days.filter((x) => x !== i) : [...S.remind.days, i]; save(); b.classList.toggle("on"); b.setAttribute("aria-pressed", S.remind.days.includes(i)); }
  else if (a === "ics") { S.remind.time = $("#rtime").value || "18:00"; save(); ics(); }
  else if (a === "install") { state.installEvt.prompt(); state.installEvt = null; }
  else if (a === "reset") { if (confirm(L().reset_q)) { localStorage.removeItem(KEY); localStorage.removeItem(CKEY); location.reload(); } }
  else if (a === "t15") state.addTime(15);
  else if (a === "tskip") stopTimer();
});
document.addEventListener("change", (e) => { if (e.target.name === "sex") { e.target.form.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.previousElementSibling.checked)); } });
document.addEventListener("submit", (e) => {
  const f = e.target, kind = f.dataset.form; if (!kind) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  if (kind === "key") unlock(String(v.key).trim().toUpperCase(), f.querySelector(".err"));
  else if (kind === "profile") { S.profile = { sex: v.sex === "m" ? "m" : "w", age: +v.age, h: +v.h, w: +v.w, act: +v.act }; save(); if (sheet.open) sheet.close(); render(); }
  else if (kind === "portion") {
    const F = foodDay(state.fd || today()), r = { f: v.id, g: Math.min(3000, Math.max(1, +v.g || 0)), m: +v.m };
    if (v.i !== "") F.items[+v.i] = r; else F.items.push(r); save(); sheet.close(); render();
  }
  else if (kind === "custom") { const id = "c" + Date.now().toString(36); S.custom.push({ id, n: String(v.n).slice(0, 60), k: +v.k || 0, p: +v.p || 0, f: +v.f || 0, u: +v.u || 0 }); save(); portionSheet(id, state.fm); }
  else if (kind === "log") {
    const n = (x) => (x === "" ? null : +x), r = { d: v.d, w: n(v.w), waist: n(v.waist), hips: n(v.hips) };
    if (r.w == null && r.waist == null && r.hips == null) return;
    S.log = [...S.log.filter((x) => x.d !== r.d), r]; if (r.w && S.profile) S.profile.w = r.w; save(); render();
  }
});
function toast(msg) { const el = document.createElement("div"); el.className = "card ok"; el.setAttribute("role", "status"); el.textContent = msg; el.style.cssText = "position:fixed;left:16px;right:16px;top:calc(70px + var(--top));z-index:8;max-width:568px;margin:0 auto;animation:up .3s"; document.body.append(el); setTimeout(() => el.remove(), 2600); }
$("#settings").onclick = settingsSheet;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); state.installEvt = e; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

Promise.all(["lib.json", "foods.json"].map((u) => fetch(u).then((r) => r.json()))).then(([j, f]) => { LIB = j; FOODS = { ...f, by: Object.fromEntries(f.f.map((r) => [r[0], r])) }; render(); })
  .catch(() => { $("#view").innerHTML = `<div class="card">${L().key_net}</div>`; });

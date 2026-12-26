import { groupDates } from './group-times.js';
import { calendarFor, revolut } from './paid-booking.js';

(() => {
  const language = document.documentElement.lang;
  const kids = document.body.classList.contains('children');
  const copy = {
    ru: {
      duration: '60–90 мин', buffer: 'В календаре я резервирую 90 минут, чтобы у нас был запас времени.',
      pay: "Выбрать время в Google", chooseTime: "Выбрать время",
      paymentInfo: kids ? "Выберите пакет и забронируйте первое занятие в Google Календаре. В поле «training format» укажите размер пакета и язык. После подтверждения вернитесь на сайт и нажмите «Оплатить» под своим тарифом." : "Выберите время в Google Календаре. В поле «training format» укажите формат и язык. После подтверждения вернитесь сюда для оплаты через Revolut.",
      bookingIntro: kids ? "Для пробной тренировки отправьте заявку. Для регулярных занятий выберите пакет и забронируйте первое занятие в Google Календаре. В поле «training format» укажите размер пакета и язык." : "В Google Календаре можно записаться на персональную или парную тренировку, а также на занятие для мам. Для записи на пробную тренировку или групповой пилатес отправьте заявку.",
      proceedAfter: "Оплатить после подтверждения",
      requestTime: "Запросить другое время",
      payLabel: "Оплатить",
      checkout: "Оплата через Revolut",
      confirm: "Время занятия согласовано с Асей",
      instructions: "Введите указанную сумму в евро. В примечании укажите имя при записи и дату занятия. Получатель — Anastasia P (Le Rituel).",
      proceed: "Перейти в Revolut",
      date: "Желаемая дата",
      clock: "Время в Вене",
      intro: "Отправьте заявку и дождитесь подтверждения времени. Затем оплатите занятие через Revolut.",
      note: "Это запрос на запись. Время подтверждаю в переписке. Для оплаты вернитесь к выбранному тарифу.",
      future: "Выберите будущее время по Вене.",
      warning: "Платёж не бронирует время автоматически.",
      title: kids ? 'Запись ребёнка' : 'Запись на тренировку',
      help: 'Помоги выбрать', choice: 'Формат',
      lang: 'Язык занятия', languages: ['Русский','Английский','Немецкий'],
      step:'Шаг', next:'Проверить заявку', close:'Закрыть', back:'Изменить',
      review:'Проверка заявки',
      greeting: kids ? 'Ася, здравствуйте! Хочу записать ребёнка.' : 'Ася, привет! Хочу записаться на тренировку.',
      unsure:kids ? 'Помогите, пожалуйста, выбрать пакет.' : 'Помоги, пожалуйста, с выбором.', email:'По почте', telegram:'Открыть Telegram',
      duplicate:'Скопировать текст', done:'Скопировано', manual:'Выделенный текст можно скопировать вручную',
      insta:'Для Instagram скопируйте текст и вставьте его в чат.', start:'Оформить заявку'
    },
    en: {
      duration: '60–90 min', buffer: 'I reserve 90 minutes in the calendar so we have time to spare.',
      pay: "Choose a time in Google", chooseTime: "Choose a time",
      paymentInfo: kids ? "Choose a package and book the first session in Google Calendar. Enter the package size and language under “training format”. After confirmation, return to the site and select “Pay” under your chosen option." : "Choose a time in Google Calendar. Enter the session type and language under “training format”. Once confirmed, come back here to pay via Revolut.",
      bookingIntro: kids ? "Send a request for a trial session. For regular sessions, choose a package and book the first session in Google Calendar. Enter the package size and language under “training format”." : "Book personal, duo and moms’ sessions in Google Calendar. For a trial session or group Pilates, send a request.",
      proceedAfter: "Pay after confirmation",
      requestTime: "Request another time",
      payLabel: "Pay",
      checkout: "Pay with Revolut",
      confirm: "Asya has confirmed my session time",
      instructions: "Enter the amount shown in euros. Add your booking name and session date in the note. Recipient — Anastasia P (Le Rituel).",
      proceed: "Open Revolut",
      date: "Preferred date",
      clock: "Vienna time",
      intro: "Send a request and wait for confirmation before paying via Revolut.",
      note: "This is a request. I’ll confirm your time by message. Then return to your chosen option to pay.",
      future: "Choose a future time in Vienna.",
      warning: "Payment alone does not reserve a time.",
      title: kids ? 'Book for your child' : 'Book a session',
      help:'Help me choose', choice: 'Session type',
      lang:'Coaching language', languages:['Russian','English','German'],
      step:'Step', next:'Review request', close:'Close', back:'Edit',
      review:'Review your request',
      greeting:kids ? 'Hi Asya! I’d like to book training for my child.' : 'Hi Asya! I’d like to book a session.',
      unsure:'Please help me choose.', email:'Email', telegram:'Open Telegram',
      duplicate:'Copy message', done:'Copied', manual:'Please copy the selected text manually',
      insta:'For Instagram, copy the message and paste it into the chat.', start:'Start a request'
    },
    de: {
      duration: '60–90 min', buffer: 'Ich reserviere im Kalender 90 Minuten, damit wir genug Zeit haben.',
      pay: "Termin bei Google wählen", chooseTime: "Termin wählen",
      paymentInfo: kids ? "Wähle dein Paket und buche die erste Einheit in Google Kalender. Gib unter „training format“ die Paketgröße und Sprache an. Kehre nach der Bestätigung zur Website zurück und wähle „Bezahlen“ bei deinem Angebot." : "Wähle einen Termin in Google Kalender. Gib unter „training format“ die Trainingsform und Sprache an. Kehre nach der Bestätigung zur Zahlung per Revolut hierher zurück.",
      bookingIntro: kids ? "Für ein Probetraining schick mir eine Anfrage. Für regelmäßige Termine wähle dein Paket und buche die erste Einheit in Google Kalender. Gib unter „training format“ die Paketgröße und Sprache an." : "Buche Einzeltraining, Training zu zweit oder Training für Mamas in Google Kalender. Für ein Probetraining oder Pilates in der Gruppe schick mir eine Anfrage.",
      proceedAfter: "Nach Bestätigung bezahlen",
      requestTime: "Andere Zeit anfragen",
      payLabel: "Bezahlen",
      checkout: "Mit Revolut bezahlen",
      confirm: "Asya hat meinen Termin bestätigt",
      instructions: "Gib den angezeigten Eurobetrag ein. Vermerke den Namen der buchenden Person und das Datum der Einheit. Empfängerin — Anastasia P (Le Rituel).",
      proceed: "Revolut öffnen",
      date: "Wunschdatum",
      clock: "Wiener Zeit",
      intro: "Sende eine Anfrage und warte auf die Terminbestätigung, bevor du über Revolut bezahlst.",
      note: "Das ist eine Anfrage. Ich bestätige deinen Termin per Nachricht. Kehre danach zum Bezahlen zu deinem Angebot zurück.",
      future: "Wähle einen zukünftigen Termin in Wiener Zeit.",
      warning: "Die Zahlung allein reserviert keinen Termin.",
      title:kids ? 'Kind anmelden' : 'Training anfragen',
      help:'Hilf mir bei der Auswahl', choice: 'Trainingsform',
      lang:'Trainingssprache', languages:['Russisch','Englisch','Deutsch'],
      step:'Schritt', next:'Anfrage prüfen', close:'Schließen', back:'Bearbeiten',
      review:'Deine Anfrage',
      greeting:kids ? 'Hallo Asya! Ich möchte mein Kind zum Training anmelden.' : 'Hallo Asya! Ich möchte ein Training buchen.',
      unsure:'Bitte hilf mir bei der Auswahl.', email:'E-Mail', telegram:'Telegram öffnen',
      duplicate:'Text kopieren', done:'Kopiert', manual:'Bitte kopiere den markierten Text manuell',
      insta:'Für Instagram kopiere den Text und füge ihn im Chat ein.', start:'Anfrage starten'
    }
  }[language];
  const cards = [...document.querySelectorAll('article[data-offer]')];
  const contacts = document.querySelector('.contacts');
  if (!cards.length || !contacts || !window.HTMLDialogElement) return;
  const contact = prefix => contacts.querySelector('a[href^="'+prefix+'"]').href;
  const offers = cards.map(card => ({
    trial: card.dataset.offer === 'trial',
    calendar: calendarFor(card.dataset.offer),
    group: card.dataset.offer === 'group'
      ? card.querySelector('.time').textContent + ' · ' + card.querySelector('.group-info').textContent
      : null,
    name: card.querySelector('h3, h4').textContent,
    price: card.querySelector('.price').firstChild.textContent.trim() +
      ' (' + card.querySelector('.price small').textContent.trim() + ')'
  }));
  const dialog = document.createElement('dialog');
  dialog.className = 'booking';
  dialog.setAttribute('aria-labelledby','booking-title');
  dialog.innerHTML = `
    <button class="close" aria-label="${copy.close}">×</button>
    <div class="step"></div>
    <h2 tabindex="-1" id="booking-title"></h2>
    <form>
      <label>${copy.choice}<select name="offer"></select></label>
      <div class="summary" aria-live="polite"></div>
      <div class="paid" hidden>
        <p>${copy.buffer}</p>
        <p>${copy.paymentInfo}</p>
        <a class="pill calendar" target="_blank" rel="noreferrer">${copy.pay}</a>
        <button type="button" class="after-calendar" hidden>${copy.proceedAfter}</button>
        <button type="button" class="ask">${copy.requestTime}</button>
      </div>
      <div class="enquiry">
      <label class="fridays" hidden>${copy.date}<select name="friday"></select></label>
      <fieldset class="flexible">
      <label>${copy.lang}<select name="locale"></select></label>
      <div class="when">
        <label>${copy.date}<input name="day" type="date"></label>
        <label>${copy.clock}<input name="slot" type="time"></label>
      </div>
      </fieldset>
      <button class="pill">${copy.next}</button>
      </div>
    </form>
    <div class="review" hidden>
      <p>${copy.note}</p>
      <textarea readonly rows="5" aria-label="${copy.review}"></textarea>
      <button class="copy" aria-live="polite">${copy.duplicate}</button>
      <a class="pill tg" target="_blank" rel="noopener noreferrer">${copy.telegram}</a>
      <div class="secondary">
        <button class="back">← ${copy.back}</button>
        <a class="email">${copy.email}</a>
        <a class="instagram" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
      </div>
      <small>${copy.insta}</small>
    </div>`;
  document.body.append(dialog);
  const get = selector => dialog.querySelector(selector);
  const form = get('form');
  const {offer, locale, day, slot, friday} = form.elements;
  const draft = get('textarea');
  const addOptions = (select, values) => values.forEach(text => select.add(new Option(text)));
  addOptions(offer, [...offers.map(item => item.name),copy.help]);
  addOptions(locale,copy.languages);
  function viennaNow(){
    return new Intl.DateTimeFormat('sv-SE', {
      timeZone:'Europe/Vienna', year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', hourCycle:'h23'
    }).format(new Date());
  }
  day.oninput = slot.oninput = () => slot.setCustomValidity('');
  locale.selectedIndex = ['ru','en','de'].indexOf(language);
  function showCalendar(url){
    const link = get('.calendar');
    if (url) link.href = url;
    else link.removeAttribute('href');
    get('.paid').hidden = !url;
    get('.after-calendar').hidden = true;
    get('.step').hidden = !!url;
    get('.enquiry').hidden = !!url;
  }
  get('.calendar').onclick = () => {
    get('.after-calendar').hidden = false;
  };
  get('.after-calendar').onclick = () => {
    const card = cards[offer.selectedIndex];
    dialog.close();
    card.querySelector('.pay-link').click();
  };
  get('.ask').onclick = () => {
    showCalendar(null);
    locale.focus();
  };
  function refreshFridays(){
    const previous = friday.value;
    const dates = groupDates(viennaNow());
    const fmt = new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : language, {
      weekday:'short', day:'numeric', month:'long', year:'numeric', timeZone:'Europe/Vienna'
    });
    friday.replaceChildren(...dates.map(date =>
      new Option(fmt.format(new Date(date+'T12:00:00Z'))+' · 17:30',date)));
    if (dates.includes(previous)) friday.value = previous;
    friday.setCustomValidity('');
  }
  friday.onchange = () => friday.setCustomValidity('');
  function updatePrice(){
    const item = offers[offer.selectedIndex];
    showCalendar(item?.calendar);
    get('.flexible').hidden = get('.flexible').disabled = !!item?.group;
    get('.fridays').hidden = friday.disabled = !item?.group;
    if (item?.group) refreshFridays();
    get('.summary').hidden = !item;
    const duration = item?.trial ? '' : item?.group || copy.duration;
    get('.summary').textContent = [item?.price, duration].filter(Boolean).join(' · ');
  }
  offer.onchange = updatePrice;
  function showReview(review){
    get('.step').textContent = copy.step + (review ? ' 2 / 2' : ' 1 / 2');
    get('h2').textContent = review ? copy.review : copy.title;
    form.hidden = review;
    get('.review').hidden = !review;
    dialog.scrollTop = 0;
    get('h2').focus({preventScroll:true});
  }
  function open(index){
    day.min = viennaNow().slice(0,10);
    offer.selectedIndex = index;
    updatePrice();
    dialog.showModal();
    showReview(false);
  }
  get('.close').onclick = () => dialog.close();
  get('.back').onclick = () => showReview(false);
  get('.instagram').href = contact('https://www.instagram');
  form.onsubmit = event => {
    event.preventDefault();
    if (get('.enquiry').hidden) return;
    const item = offers[offer.selectedIndex];
    if (item?.group && !groupDates(viennaNow()).includes(friday.value)){
      refreshFridays();
      friday.setCustomValidity(copy.future);
      friday.reportValidity();
      return;
    }
    if (!item?.group && day.value && slot.value && day.value+' '+slot.value <= viennaNow()){
      slot.setCustomValidity(copy.future);
      slot.reportValidity();
      return;
    }
    const preferences = item?.group ? [friday.value+' · '+item.group+' (Europe/Vienna)'] : [
      copy.lang+' — '+locale.value, day.value && copy.date+' — '+day.value,
      slot.value && copy.clock+' — '+slot.value];
    draft.value = [copy.greeting, item ? item.name+' · '+item.price : copy.unsure,
      ...preferences].filter(Boolean).join('\n');
    const text = encodeURIComponent(draft.value);
    get('.tg').href = contact('https://t.me/')+'?text='+text;
    get('.email').href = contact('mailto:')+'?subject='+encodeURIComponent(copy.title)+'&body='+text;
    get('.copy').textContent = copy.duplicate;
    showReview(true);
  };
  get('.copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      get('.copy').textContent = copy.done;
    } catch {
      draft.select();
      get('.copy').textContent = copy.manual;
    }
  };
  const section = cards[0].closest('section');
  const help = document.createElement('button');
  help.className = 'booking-help';
  help.textContent = copy.help;
  help.onclick = () => open(offers.length);
  section.append(help);
  const start = document.createElement('div');
  start.className = 'booking-start';
  start.innerHTML = `<p>${copy.intro}</p><a class="pill" href="#contact">${copy.start}</a>`;
  contacts.before(start);
  const checkout = document.createElement('dialog');
  checkout.className = 'booking';
  checkout.setAttribute('aria-labelledby','checkout-title');
  checkout.innerHTML = `
    <button class="close" aria-label="${copy.close}">×</button>
    <div class="checkout">
      <h2 id="checkout-title">${copy.checkout}</h2>
      <div class="summary"><span></span><strong></strong></div>
      <p>${copy.instructions}</p>
      <p>${copy.warning}</p>
      <label class="confirm"><input type="checkbox">${copy.confirm}</label>
      <a class="pill revolut" aria-disabled="true" target="_blank" rel="noopener noreferrer">${copy.proceed}</a>
    </div>`;
  document.body.append(checkout);
  const confirmed = checkout.querySelector('input');
  const payment = checkout.querySelector('.revolut');
  checkout.querySelector('.close').onclick = () => checkout.close();
  confirmed.onchange = () => {
    payment.setAttribute('aria-disabled',String(!confirmed.checked));
    if (confirmed.checked) payment.href = revolut;
    else payment.removeAttribute('href');
  };
  cards.forEach((card,index) => {
    const button = document.createElement('button');
    button.className = 'pay-link';
    button.setAttribute('aria-haspopup','dialog');
    button.textContent = copy.payLabel;
    button.onclick = () => {
      confirmed.checked = false;
      confirmed.onchange();
      checkout.querySelector('span').textContent = [offers[index].name, offers[index].group].filter(Boolean).join(' · ');
      checkout.querySelector('strong').textContent = offers[index].price;
      checkout.showModal();
    };
    (card.querySelector('.actions') || card).append(button);
  });
  const firstPaid = offers.findIndex(item => item.calendar);
  const defaultChoice = firstPaid < 0 ? offers.length : firstPaid;
  function connect(link,index){
    link.setAttribute('aria-haspopup','dialog');
    link.onclick = event => {
      event.preventDefault();
      open(index);
    };
  }
  cards.forEach((card,index) => connect(card.querySelector('.pill'),index));
  connect(document.querySelector('header .pill'),defaultChoice);
  if (firstPaid >= 0) {
    start.querySelector('p').textContent = copy.bookingIntro;
    start.querySelector('a').textContent = copy.pay;
    cards.forEach((card, index) => {
      if (offers[index].calendar) card.querySelector('.pill').textContent = copy.chooseTime;
    });
  }
  connect(start.querySelector('a'),defaultChoice);
})();

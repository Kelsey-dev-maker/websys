/* =========================================================
   SugboDrive - faq.js
   Edit the two lists below. Everything else builds the FAQ for you.
   ========================================================= */

/* 1. CATEGORIES: "id" is used by the questions below, "label" is the button text */
const FAQ_CATEGORIES = [
  { id: 'booking',      label: 'Booking' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'pickup',       label: 'Pick-up & return' },
  { id: 'payment',      label: 'Payment' },
  { id: 'road',         label: 'On the road' },
  { id: 'support',      label: 'Changes & support' }
];

/* 2. QUESTIONS: "cat" must match a category id above.
   Replace the [YOUR ...] parts with your own policies. */
const FAQS = [
  // BOOKING
  {
    cat: 'booking',
    q: 'How do I book a car?',
    a: 'Choose your dates and a car on the home page or on the Available units page, then press Reserve. You will see the car’s details and our contact numbers, so you can call or message us with your dates.'
  },
  {
    cat: 'booking',
    q: 'Which car is right for my trip?',
    a: 'Use the Compare button on the Available units page to put two cars side by side, or look at the “Best ride” suggestions under Where will you go?. Still not sure? Tell us where you are going and how many of you are traveling, and we will help you choose.'
  },
  {
    cat: 'booking',
    q: 'How far ahead should I book?',
    a: '[YOUR ADVICE, for example how early to book for holidays and peak season].'
  },

  // REQUIREMENTS
  {
    cat: 'requirements',
    q: 'What do I need to rent a car?',
    a: '[YOUR REQUIREMENTS, for example a valid driver’s license and a valid government ID]. If you are not sure what to bring, message us before your trip.'
  },
  {
    cat: 'requirements',
    q: 'Is there a minimum age to rent?',
    a: '[YOUR MINIMUM AGE AND ANY LICENSE-HOLDING PERIOD].'
  },
  {
    cat: 'requirements',
    q: 'Can I rent with a driver?',
    a: '[YOUR ANSWER, for example self-drive only, or driver available for an extra fee].'
  },

  // PICK-UP & RETURN
  {
    cat: 'pickup',
    q: 'Where can I pick up and return the car?',
    a: 'You can choose Mactan-Cebu Airport, Cebu City or Mandaue as your pick-up location in the booking bar at the top of the home page.'
  },
  {
    cat: 'pickup',
    q: 'Can you meet me at the airport?',
    a: '[YOUR AIRPORT PICK-UP DETAILS, for example where we meet you and any fee]. Message us your flight time so we are ready when you land.'
  },
  {
    cat: 'pickup',
    q: 'What happens if I return the car late?',
    a: '[YOUR LATE RETURN POLICY].'
  },

  // PAYMENT
  {
    cat: 'payment',
    q: 'How do I pay?',
    a: '[YOUR PAYMENT POLICY, for example accepted payment methods and any deposit]. The daily rate of each car is shown on its card and in its details window.'
  },
  {
    cat: 'payment',
    q: 'Is a security deposit required?',
    a: '[YOUR DEPOSIT AMOUNT AND WHEN IT IS RETURNED].'
  },
  {
    cat: 'payment',
    q: 'What is included in the daily rate?',
    a: '[YOUR INCLUSIONS, for example insurance, mileage limit, and any extra fees].'
  },

  // ON THE ROAD
  {
    cat: 'road',
    q: 'What is the fuel policy?',
    a: '[YOUR FUEL POLICY, for example return with the same fuel level].'
  },
  {
    cat: 'road',
    q: 'Can I take the car to other islands?',
    a: '[YOUR POLICY ON FERRY TRIPS AND TRAVEL OUTSIDE CEBU].'
  },
  {
    cat: 'road',
    q: 'What if the car breaks down or I have an accident?',
    a: 'Call our Concern line right away. You can find the number by pressing the headset button in the menu. [YOUR BREAKDOWN AND ACCIDENT PROCEDURE]'
  },

  // CHANGES & SUPPORT
  {
    cat: 'support',
    q: 'What if I need to change my booking or have a problem?',
    a: 'Call or message our Concern line, the number for a booking or rental you already have. You can find it by pressing the headset button in the menu. [YOUR CHANGE AND CANCELLATION POLICY]'
  },
  {
    cat: 'support',
    q: 'Can I cancel and get a refund?',
    a: '[YOUR CANCELLATION AND REFUND POLICY].'
  }
];


/* =========================================================
   BUILDER: you should not need to edit below this line
   ========================================================= */
(function () {
  const root = document.getElementById('faq-list');
  if (!root) return;

  const PLUS = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

  // Filter buttons
  const cats = document.createElement('div');
  cats.className = 'faq__cats';
  cats.setAttribute('role', 'group');
  cats.setAttribute('aria-label', 'Filter questions by topic');

  const allCats = [{ id: 'all', label: 'All' }].concat(FAQ_CATEGORIES);
  allCats.forEach(function (c, i) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'faq__cat';
    b.dataset.cat = c.id;
    b.textContent = c.label;
    b.setAttribute('aria-pressed', String(i === 0));
    cats.appendChild(b);
  });
  root.appendChild(cats);

  // Questions
  FAQS.forEach(function (item, i) {
    const d = document.createElement('details');
    d.className = 'faq__item';
    d.setAttribute('name', 'faq');
    d.dataset.category = item.cat;
    if (i === 0) d.open = true;

    const s = document.createElement('summary');
    s.className = 'faq__q';
    const q = document.createElement('span');
    q.textContent = item.q;
    const icon = document.createElement('span');
    icon.className = 'faq__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = PLUS;
    s.append(q, icon);

    const a = document.createElement('p');
    a.className = 'faq__a';
    a.textContent = item.a;

    d.append(s, a);
    root.appendChild(d);
  });

  // Filtering
  const buttons = root.querySelectorAll('.faq__cat');
  const items = root.querySelectorAll('.faq__item');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.dataset.cat;
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });

      let first = null;
      items.forEach(function (item) {
        const show = cat === 'all' || item.dataset.category === cat;
        item.hidden = !show;
        item.open = false;
        if (show && !first) first = item;
      });
      if (first) first.open = true;
    });
  });
})();
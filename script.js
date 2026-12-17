const stories = [
  {
    id: 'last-house', category: 'ghost', minutes: 6, art: 'house',
    title: 'ផ្ទះចុងផ្លូវ',
    summary: 'ឡានក្រុងពេលយប់ឈប់នៅកន្លែងដែលមិនគួរមានភូមិ។ អ្នកដំណើរម្នាក់ស្គាល់ផ្លូវត្រឡប់ទៅផ្ទះ។',
    body: [
      'នៅចុងវាលស្រែ អ្នកបើកបរបិទម៉ាស៊ីន។ ក្រោយកញ្ចក់ មានផ្ទះឈើលើសសរមួយ ខណៈបង្អួចក្រហមភ្លឺក្នុងភ្លៀង។ «ចំណតចុងក្រោយហើយ» គាត់និយាយ ទោះបីផ្លូវនៅតែបន្តចូលទៅក្នុងភាពងងឹតក៏ដោយ។',
      'សុភាចុះពីឡាន។ អ្នកដំណើរផ្សេងទៀតបែរមុខចេញ។ នាងធ្លាប់ឃើញផ្ទះនេះម្ដងហើយ ក្នុងរូបថតយប់ដែលជីដូនរបស់នាងបាត់ខ្លួន។',
      'ស្ត្រីម្នាក់កំពុងរង់ចាំលើជណ្ដើរ។ «កូនមកយឺតហើយ» គាត់និយាយ។ ទ្វារឡានបិទ ហើយភ្លើងមុខរថយន្តបំភ្លឺវាលស្រែទទេ។ សុភាឮសំឡេងម៉ាស៊ីនរលាយបាត់។ ស្ត្រីនោះលូកដៃស្ងួតមក។ «ចូលមក។ គ្រួសារកូនកំពុងរង់ចាំ។»'
    ]
  },
  {
    id: 'river-light', category: 'ghost', minutes: 5, art: 'water',
    title: 'ពន្លឺក្រោមទឹកទន្លេ',
    summary: 'រៀងរាល់យប់ គោមមួយអណ្តែតឡើងទឹក។ អ្នកចម្លងទូកចាស់មិនព្រមតាមវាទេ។',
    body: [
      'ទឹកទន្លេខ្មៅងងឹតក្រោមពន្លឺព្រះចន្ទ។ ដារ៉ាមើលគោមមួយអណ្តែតបញ្ច្រាសទឹក ពន្លឺមាសញ័រលើផ្ទៃទឹក។ អ្នកចម្លងទូកធ្វើសញ្ញាការពារខ្លួន ហើយអូសទូកចូលច្រាំង។',
      '«ពន្លឺនោះជារបស់កូនក្រមុំម្នាក់ដែលមិនបានទៅដល់ត្រើយម្ខាង» គាត់និយាយ។ «នាងកំពុងស្វែងរកអ្នកចូលរួមពិធីមង្គលការរបស់នាងអស់មួយរយឆ្នាំហើយ។»',
      'ដារ៉ាឱនមើលចុះទៅក្នុងទឹក។ នៅក្រោមផ្ទៃទឹក មានមុខស្លេកៗរាប់សិបងើបមើល។ ម្នាក់ពាក់ក្រមាក្រហម។ ពេលនាងញញឹម គោមក៏រលត់ទៅ។'
    ]
  },
  {
    id: 'forest-guardian', category: 'folklore', minutes: 7, art: 'tree',
    title: 'អ្នកតាក្រោមដើមជ្រៃ',
    summary: 'ក្មេងប្រុសម្នាក់ភ្លេចយកតង្វាយទៅថ្វាយនៅដើមឈើចាស់។ ព្រៃក៏បានដឹង។',
    body: [
      'នៅកណ្តាលភូមិ មានដើមជ្រៃមួយចាស់ជាងរឿងចាស់បំផុតដែលអ្នកណាម្នាក់ចាំបាន។ មុនប្រមូលផល គ្រួសារនានាយកផ្លែឈើនិងធូបទៅថ្វាយនៅគល់ដើមឈើ ដល់អ្នកតាដែលថែរក្សាវាលស្រែ។',
      'វណ្ណភ្លេច។ គេរត់កាត់ទីសក្ការៈពេលព្រលប់ដោយសើចលេងជាមួយមិត្តភក្តិ។ យប់នោះ មានសំឡេងគោះចេញពីក្នុងជញ្ជាំងឈើរបស់គេ៖ បីដងយឺតៗ។ ព្រឹកឡើង ស្លឹកឈើស្រស់ៗគ្របពេញគ្រែ ទោះបង្អួចបិទជិតក៏ដោយ។',
      'ជីដូនរបស់គេយកផ្លែឈើទៅដើមជ្រៃ។ គាត់និយាយសុំទោសយ៉ាងស្ងាត់ ហើយទុកទៀនឱ្យឆេះ។ ល្ងាចនោះ ខ្យល់ក៏ត្រឡប់មកវាលស្រែវិញ។ វណ្ណមិនដែលរត់កាត់ដើមឈើចាស់នោះទៀតឡើយ។'
    ]
  },
  {
    id: 'three-knocks', category: 'camping', minutes: 8, art: 'camp',
    title: 'សំឡេងគោះបីដងខាងក្រៅតង់',
    summary: 'មិត្តភក្តិឮឈ្មោះរបស់ពួកគេក្នុងព្រៃ ជាសំឡេងរបស់អ្នកដែលកំពុងដេកក្បែរគ្នា។',
    body: [
      'ពួកគេបោះតង់នៅខាងលើទឹកជ្រោះ ត្រង់កន្លែងផ្លូវបញ្ចប់ ហើយដើមឈើឱនមកជិត។ មុនចូលដេក លីណាឱ្យអ្នកទាំងអស់សន្យាថា បើមានអ្នកហៅពីខាងក្រៅ គ្មាននរណាឆ្លើយឡើយ។',
      'ម៉ោងពីរនិងដប់បីនាទី មានសំឡេងគោះបីដងប៉ះក្រណាត់តង់។ បន្ទាប់មក ជាសំឡេងម៉ាការ៉ាខ្សឹបពីក្រោមភ្លៀង៖ «បើកទ្វារ។ ខ្ញុំរងា»។ ម៉ាការ៉ាកំពុងដេកក្បែរពួកគេ ដកដង្ហើមស្មើៗ។',
      'សំឡេងគោះវិលជុំវិញតង់។ រាល់លើក សំឡេងនោះជារបស់មនុស្សម្នាក់នៅក្នុងតង់។ ព្រឹកឡើង មានដានជើងប្រាំមួយជុំវិញជម្រក។ ដានមួយចាប់ផ្តើមពីមាត់តង់ ហើយដើរចូលទន្លេ។'
    ]
  },
  {
    id: 'red-threads', category: 'folklore', minutes: 6, art: 'ritual',
    title: 'ខ្សែអំបោះក្រហម',
    summary: 'ខ្សែដៃមរតករឹតតែតឹង រាល់ពេលអ្នកពាក់និយាយកុហកពីអតីតកាល។',
    body: [
      'មីងចងខ្សែដៃជុំវិញកដៃស្រី ដោយប្រាប់ថាខ្សែអំបោះក្រហមផ្ទុកសន្យាមួយ។ «រក្សាវាទុករហូតដល់កូនដឹងថាម្តាយកូនបានទុកអ្វីចោល»។',
      'ឆ្នាំកន្លងផុតទៅ។ រាល់ពេលស្រីសួរ មីងប្រាប់ថាគ្មានអ្វីទេ។ ប៉ុន្តែរាល់ការកុហកធ្វើឱ្យខ្សែរឹតតែចូលសាច់។ ល្ងាចភ្លៀងមួយ ចំណងក៏រលុងដោយខ្លួនឯង ហើយបង្ហាញសោតូចមួយជាប់ក្នុងខ្សែ។',
      'សោនោះបើកប្រអប់មួយក្រោមកម្រាលឈើ។ ខាងក្នុងមានសំបុត្ររបស់ម្តាយនាង និងផ្កាឈូកស្ងួតមួយ។ ខ្សែអំបោះក៏របូតចេញយ៉ាងថ្នម។ ខាងក្រៅ មាននរណាម្នាក់ខ្សឹបក្រោមភ្លៀងថា «ឥឡូវកូនចាំបានហើយ»។'
    ]
  },
  {
    id: 'mile-marker', category: 'camping', minutes: 5, art: 'road',
    title: 'បង្គោលគីឡូម៉ែត្រដែលផ្លាស់ទី',
    summary: 'រាល់ពេលបើកកាត់ព្រៃស្រល់ ផ្លូវកាត់មួយនេះបែរជាវែងថែមមួយគីឡូម៉ែត្រ។',
    body: [
      'បង្គោលសរសេរលេខដប់ប្រាំបី។ សុខាពិនិត្យផែនទី៖ កន្លែងបោះតង់នៅសល់ពីរគីឡូម៉ែត្រ។ ពួកគេបើកទៅដប់នាទី ហើយឃើញបង្គោលដដែលម្ដងទៀត។',
      'លើកនេះ លេខគឺដប់ប្រាំបួន។ ដើមឈើឈរជិតផ្លូវជាងមុន។ ពួកគេបត់ឡានត្រឡប់ក្រោយ។ មួយគីឡូម៉ែត្រក្រោយ បង្គោលនៅតែឈររង់ចាំនៅខាងមុខ មុខបេតុងសើមដោយភ្លៀងថ្មីៗ។',
      'ពេលលេខប្តូរទៅម្ភៃ វិទ្យុចាប់ផ្តើមចាក់បទចម្រៀងដែលម្តាយសុខាធ្លាប់ច្រៀងឱ្យគេស្តាប់។ នៅកៅអីក្រោយ ថង់គេងដែលពួកគេខ្ចប់ទុកសើមអស់។ មានអ្វីមួយកម្រើកនៅខាងក្នុង។'
    ]
  }
];

const categoryNames = { ghost: 'រឿងខ្មោច', folklore: 'រឿងព្រេង', camping: 'រឿងបោះតង់' };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = value => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
let activeFilter = 'all';

function renderStories() {
  const query = $('#story-search').value.trim().toLocaleLowerCase('km');
  const visibleStories = stories.filter(story =>
    (activeFilter === 'all' || story.category === activeFilter) &&
    `${story.title} ${story.summary}`.toLocaleLowerCase('km').includes(query)
  );

  $('#story-grid').innerHTML = visibleStories.map(story => `
    <article class="story-card">
      <a href="/klach-mes/stories/${story.id}.html" aria-label="អានរឿង៖ ${escapeHtml(story.title)}">
        <div class="story-art art-${story.art}" role="img" aria-label="រូបគំនូរបរិយាកាសរឿង៖ ${escapeHtml(story.title)}"></div>
        <div class="story-card-body">
          <div class="story-meta"><span>${categoryNames[story.category]}</span><span>${story.minutes} នាទី</span></div>
          <h3>${escapeHtml(story.title)}</h3>
          <p>${escapeHtml(story.summary)}</p>
          <span class="read-link">អានរឿង <span aria-hidden="true">⟶</span></span>
        </div>
      </a>
    </article>`).join('');
  $('#empty-state').hidden = visibleStories.length > 0;
}

function renderStory(id) {
  const story = stories.find(item => item.id === id);
  const reader = $('#story-reader');
  if (!story) {
    reader.innerHTML = `<div class="reader"><a class="reader-back" href="#stories">← ត្រឡប់ទៅរឿងរ៉ាវ</a><h1>រកមិនឃើញរឿងនេះទេ។</h1></div>`;
  } else {
    reader.innerHTML = `<article class="reader reader-khmer">
      <a class="reader-back" href="#stories">← ត្រឡប់ទៅរឿងរ៉ាវ</a>
      <p class="eyebrow" style="margin-top:46px"><span></span>រឿងនិទានខ្មែរ<span></span></p>
      <h1>${escapeHtml(story.title)}</h1>
      <div class="reader-meta">${story.minutes} នាទី · ${categoryNames[story.category]}</div>
      <p class="reader-summary">${escapeHtml(story.summary)}</p>
      <div class="reader-body">${story.body.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
    </article>`;
  }
  reader.hidden = false;
  $$('main>section:not(.story-reader)').forEach(section => { section.hidden = true; });
  window.scrollTo(0, 0);
}

function showPage() {
  if (location.hash.startsWith('#story/')) {
    renderStory(location.hash.slice(7));
    return;
  }
  $('#story-reader').hidden = true;
  $$('main>section:not(.story-reader)').forEach(section => { section.hidden = false; });
}

$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(item => item.classList.toggle('active', item === button));
  activeFilter = button.dataset.filter;
  renderStories();
}));
$('#story-search').addEventListener('input', renderStories);
$('.menu-toggle').addEventListener('click', event => {
  const isOpen = $('.nav').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
  event.currentTarget.setAttribute('aria-label', isOpen ? 'បិទម៉ឺនុយ' : 'បើកម៉ឺនុយ');
});
$$('.nav a').forEach(link => link.addEventListener('click', () => {
  $('.nav').classList.remove('open');
  $('.menu-toggle').setAttribute('aria-expanded', 'false');
}));
window.addEventListener('hashchange', showPage);
$('#year').textContent = new Date().getFullYear().toLocaleString('km-KH');
renderStories();
showPage();

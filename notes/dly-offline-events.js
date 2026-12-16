(() => {
  const { checked, events } = dlyEventData;
  const ko = document.documentElement.lang === 'ko';
  const text = (kr, en) => ko ? kr : en;
  const local = value => Array.isArray(value) ? text(...value) : value;
  const directory = document.getElementById('event-list');
  const filters = directory.querySelector('form');
  const table = directory.querySelector('table');
  const body = table.tBodies[0];
  const csv = directory.querySelector('#event-csv');
  const reset = directory.querySelector('[type=reset]');
  const count = directory.querySelector('#event-count');
  const kinds = { conference: text('학회·컨퍼런스·교육', 'Conference / course'),
    vendor: text('데이터 공급사', 'Data provider'), team: text('대학·프로 구단', 'University / pro team') };
  const periods = { dated: text('날짜 확정', 'Dated'), pending: text('날짜 미정', 'Day pending'),
    past: text('지난 회차', 'Past edition') };
  const regionName = key => filters.elements.region.querySelector('[value="' + key + '"]').textContent;
  directory.querySelector('#event-date').textContent = text(checked + ' 확인', 'Checked ' + checked) + ' · ';

  // Classify against the research date so that archived notes retain their original context.
  function periodOf(event) {
    const last = event.end || event.start;
    if (last < checked.slice(0, last.length)) return 'past';
    return event.start.length === 7 ? 'pending' : 'dated';
  }

  function dateLabel({ start, end }) {
    const date = start.replaceAll('-', '.');
    if (!end) return date;
    const cut = start.slice(0, 7) === end.slice(0, 7) ? 8 : start.slice(0, 4) === end.slice(0, 4) ? 5 : 0;
    return date + '–\u200b' + end.slice(cut).replaceAll('-', '.');
  }

  function add(parent, tag, value, className) {
    const element = document.createElement(tag);
    element.textContent = local(value);
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function link(parent, url, label, className) {
    const anchor = add(parent, 'a', label, className);
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }

  function rowFor(event) {
    const row = document.createElement('tr');
    const when = row.insertCell();
    add(when, 'span', dateLabel(event), 'when');
    add(when, 'span', event.place, 'place');
    if (event.period !== 'dated') add(when, 'span', periods[event.period], event.period);
    const title = row.insertCell();
    link(title, event.url, event.name, 'event-link');
    add(title, 'span', kinds[event.kind], 'event-kind');
    const program = row.insertCell();
    add(program, 'span', event.program);
    if (event.programUrl) link(program, event.programUrl, text('관련 자료', 'More details'), 'more');
    const question = row.insertCell();
    add(question, 'span', text('DLY 질문', 'DLY question'), 'question-label');
    add(question, 'span', event.question);
    return row;
  }

  const records = events.map(event => {
    const period = periodOf(event);
    // A month without a confirmed day goes after its dated entries.
    const order = event.start.length === 7 ? event.start + '-99' : event.start;
    const search = [event.name, event.place, event.program, event.question, regionName(event.region), kinds[event.kind]]
      .flat().join(' ').toLowerCase();
    return { ...event, period, order, search };
  }).sort((a, b) => {
    if (a.period === 'past' && b.period === 'past') return b.order.localeCompare(a.order);
    if (a.period === 'past') return 1;
    if (b.period === 'past') return -1;
    return a.order.localeCompare(b.order);
  });

  let matches;
  function render() {
    const { period, region, kind, keyword } = filters.elements;
    const terms = keyword.value.toLowerCase().trim().split(/\s+/);
    matches = records.filter(event =>
      (!period.value || event.period === period.value) &&
      (!region.value || event.region === region.value) &&
      (!kind.value || event.kind === kind.value) &&
      terms.every(term => event.search.includes(term)));
    body.replaceChildren(...matches.map(rowFor));
    const totals = Object.keys(periods).map(key => {
      const n = matches.filter(event => event.period === key).length;
      const label = { dated: 'confirmed', pending: 'pending', past: 'past' };
      return n ? text(periods[key] + ' ' + n, n + ' ' + label[key]) : '';
    }).filter(Boolean);
    const n = matches.length;
    count.textContent = n ? [text(n + '건', n + (n === 1 ? ' event' : ' events')), ...totals].join(' · ')
      : text('조건에 맞는 행사가 없습니다.', 'No matching events.');
    table.hidden = !n;
    csv.disabled = !n;
    reset.hidden = ![period, region, kind, keyword].some(control => control.value);
  }

  function download() {
    const heading = text(
      ['확인일', '상태', '시작일 또는 월', '종료일', '국가', '장소', '유형', '행사', '공개 내용', 'DLY 질문', '원문', '관련 자료'],
      ['Checked', 'Status', 'Start or month', 'End', 'Country', 'Location', 'Type', 'Event', 'Published details', 'DLY question', 'Source', 'More details']);
    const rows = matches.map(e => [checked, periods[e.period], e.start, e.end || '', regionName(e.region), e.place,
      kinds[e.kind], e.name, e.program, e.question, e.url, e.programUrl || '']);
    const quote = value => '"' + local(value).replaceAll('"', '""') + '"';
    const data = [heading, ...rows].map(row => row.map(quote).join(',')).join('\r\n');
    const file = new Blob(['\ufeff', data], { type: 'text/csv;charset=utf-8' });
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(file);
    anchor.download = 'dly-events-' + checked + '-' + document.documentElement.lang + '.csv';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  }

  filters.hidden = csv.hidden = false;
  filters.addEventListener('input', render);
  filters.addEventListener('submit', event => event.preventDefault());
  reset.addEventListener('click', event => {
    event.preventDefault();
    filters.reset();
    render();
  });
  csv.addEventListener('click', download);
  render();
})();

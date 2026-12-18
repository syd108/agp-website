'use strict';
(function () {
  const records = [
    {id:'R1', recordedOn:'2026-01-02', eventOn:'2026-01-01', label:'opening log'},
    {id:'R2', recordedOn:'2026-01-08', eventOn:'2025-12-30', label:'correction'}
  ];
  const newest = list => list.slice().sort((a,b) => b.recordedOn.localeCompare(a.recordedOn))[0] || null;
  const byDate = (list, cutoff) => newest(list.filter(r => r.recordedOn <= cutoff));
  if (typeof module !== 'undefined') module.exports = { records, newest, byDate };
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id);
  const pretty = date => new Intl.DateTimeFormat('en-US', {month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
  function render(cutoff) {
    const raw = newest(records), eligible = byDate(records, cutoff);
    $('new-answer').textContent = pretty(raw.eventOn);
    $('new-note').textContent = raw.label + ' ' + raw.id + (raw.recordedOn > cutoff ? ' · Not yet in the record at the selected date.' : ' · Available by the selected date.');
    $('known-answer').textContent = eligible ? pretty(eligible.eventOn) : 'Not enough evidence';
    $('known-note').textContent = eligible ? eligible.label + ' ' + eligible.id + ' · Recorded ' + pretty(eligible.recordedOn) + '.' : 'Neither record had been created yet. The rule abstains.';
    records.forEach(r => { $(r.id.toLowerCase()).textContent = r.id + (r.recordedOn <= cutoff ? ' · In scope' : ' · Not yet recorded'); });
    $('lesson').textContent = !eligible ? 'Before the first record, an answer would be a guess.' : eligible.id !== raw.id ? 'The newest correction can be true today and still be the wrong evidence for a question about January 4.' : 'Both rules now agree. The earlier opening date is supported by a later correction.';
  }
  $('lab-controls').hidden = false; $('results').hidden = false;
  $('lab-controls').addEventListener('change',event => {
    if (event.target.name === 'cutoff') render(event.target.value);
  });
  render(document.querySelector('input[name="cutoff"]:checked').value);
})();

'use strict';

// Accept decimal quantities and reject empty fields or oversized lists.
function list(input) {
  const fields = input.split(',');
  if (fields.length > 100) throw Error('Use up to 100 values.');
  return fields.map((token) => {
    const s = token.trim();
    if (
      !/^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(s) ||
      Number(s) <= 0 ||
      Number(s) > 1000000
    )
      throw Error(
        'Use positive decimals up to 1000000 with at most three decimal places.',
      );
    return Number(s);
  });
}
// Keep display precision consistent across the timeline.
function fmt(amount) {
  return String(Number(amount.toFixed(3)));
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Turn shot durations into a cut sheet with start times, end times and a running total.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  let end = 0;
  const rows = list(input).map((duration, i) => {
    const start = end;
    end += duration;
    return [
      String(i + 1).padStart(2, '0'),
      fmt(start) + ' s',
      fmt(end) + ' s',
      duration + ' s',
    ];
  });
  return result(
    fmt(end) + ' s',
    rows.length + ' shot timeline · hard cuts',
    ['Shot', 'In', 'Out', 'Length'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;

# TrendToVideo · Shot list planner

A standalone companion to [TrendToVideo](https://trendtovideo.com/).

Turn shot durations into a cut sheet with start times, end times and a running total.

![Shot list planner cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

A 1.5 s opening, a 3 s demonstration and a 2 s reaction leave half a second for an end card in a seven-second edit. Use the out column to place markers on the timeline. Hard cuts are assumed. Overlapping transitions shorten the edit.

| Input | Example |
| --- | --- |
| Shot lengths in seconds, separated by commas | `1.5, 3, 2, 0.5` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('1.5, 3, 2, 0.5');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.

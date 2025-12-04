const fs = require('fs');
const readline = require('readline');

// Input Example
// L23
// R14
// L50
// R27
// L33
// R36

var numOf0 = 0;
var startingPoint = 50;
var lowNum = 0;
var highNum = 99;

const rl = readline.createInterface({
  input: fs.createReadStream('input.txt'),
  output: process.stdout,
  terminal: false
});

rl.on('line', (line) => {
  if(line.startsWith('L')) {
    var num = parseInt(line.split('L')[1]);
    var difference = startingPoint - num;
    if(difference < lowNum) {
      startingPoint = 100 + difference;
      if(startingPoint == 0) {
        numOf0++;
      }
    }
    else {
      startingPoint -= num;
      if(startingPoint == 0 || startingPoint == 100) {
        numOf0++;
      }
    }
  }
  else if(line.startsWith('R')) {
    var num = parseInt(line.split('R')[1]);
    var difference = startingPoint + num;
    if(difference > highNum) {
      startingPoint = difference - 100;
      if(startingPoint == 0) {
        numOf0++;
      }
    }
    else {
      startingPoint += num;
      if(startingPoint == 0 || startingPoint == 100) {
        numOf0++;
      }
    }
  }
  console.log(numOf0);
});
'use strict';

let ausgabe = '';

function taschenrechner(zahl1, zahl2, operator) {
  let ergebnis;

  if (operator === "+") {
      ergebnis = zahl1 + zahl2;
  } else if (operator === "-"){
      ergebnis = zahl1 - zahl2;
  } else if (operator === "*") {
      ergebnis = zahl1 * zahl2;

  } else if (operator === "/") {
      if (zahl2 === 0) {
        ausgabe = "Eine Zahl kann nicht durch Null dividiert werden.";
      } else {
        ergebnis = zahl1 / zahl2;
      }

  } else {
      ausgabe = `Unbekannter Operator: ${operator}. Nur + - * / möglich!`;
  }

  if(ergebnis) {
    ausgabe = `Das Ergebnis von ${zahl1} ${operator} ${zahl2} ist ${ergebnis} !`;
  }

    document.body.innerHTML += '<p>'+ausgabe+'</p>';
}

// Aufrufe 
taschenrechner(10, 5, "+");
taschenrechner(10, 0, "/");
taschenrechner(10, i, "+");










  //Aufgabe 1
function reverseString(str) {
    return str.split("").reverse().join("");
}
reverseString("hello");



  //Aufgabe 2
  function istSchaltjahr(jahr) {
  if (jahr % 400 === 0) {
    return true; // durch 400 teilbar = Schaltjahr
  }

  if (jahr % 100 === 0) {
    return false; // Jahrhundert, aber nicht durch 400 teilbar = kein Schaltjahr
  }

  return jahr % 4 === 0; // sonst: durch 4 teilbar = Schaltjahr, sonst nicht
}
console.log(istSchaltjahr(1989));


  //Aufgabe 3
  function istPangram(satz) {
  const kleinbuchstaben = satz.toLowerCase(); // Alles in Kleinbuchstaben umwandeln
  const buchstaben = new Set();

  for (let i = 0; i < kleinbuchstaben.length; i++) {
    const zeichen = kleinbuchstaben[i];
    if (zeichen >= 'a' && zeichen <= 'z') { // Nur Buchstaben a-z berücksichtigen
      buchstaben.add(zeichen);
    }
  }
  // Wenn wir 26 verschiedene Buchstaben haben → Pangramm
  return buchstaben.size === 26;
}
console.log(istPangram("The quick brown fox jumps over the lazy dog")); 
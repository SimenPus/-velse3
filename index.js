
//Oppgave 1

// document.getElementById("sjekkOpp1").addEventListener("click", function () {
//   let minTekst = document.getElementById("opg1").value;
//   let ordliste = minTekst.toLowerCase().split(" ");
//   minTekst = [];

//   for (let i = 0; i < ordliste.length; i++) {
//     minTekst.push(ordliste[i][0].toUpperCase() + ordliste[i].slice(1));
//   }

//   console.log(minTekst.join(" "));
// });


//Oppgave 2

  // document.getElementById("sjekkOpp2").addEventListener("click", function () {
  //   let tekst = document.getElementById("opg2").value;
  //   let antallBokstaver = tekst.replace().length;
  //   document.getElementById("resultat2").innerText = "Antall bokstaver: " + antallBokstaver;
  // });



  //Oppgave 3

//   document.getElementById("sjekkOpp3").addEventListener("click", function () {
//   let tekst = document.getElementById("opg3").value;
//   let nyTekst = tekst.replaceAll("a","@");
//   nyTekst = tekst.replaceAll("A","@");
//   document.getElementById("resultat3").innerText = nyTekst;
// });



//Oppgave 4

// document.getElementById("sjekkOpp4").addEventListener("click", function () {
//   let tekst = document.getElementById("opg4").value;
//   let sortert = tekst.split("").sort().join("");
//   document.getElementById("resultat4").innerText = sortert;
// });


//Oppgave 5

// document.getElementById("sjekkOpp5").addEventListener("click", function () {
//   let tekst = document.getElementById("opg5").value;
//   let renset = tekst.replace().toLowerCase();
//   let reversert = renset.split("").reverse().join("");
//   let erPalindrom = renset === reversert;
//   document.getElementById("resultat5").innerText = erPalindrom ? "True" : "False";
// });


//Oppgave 6

// document.getElementById("sjekkOpp6").addEventListener("click", function () {
//   let tekst = document.getElementById("opg6_tekst").value.toLowerCase();
//   let tegn = document.getElementById("opg6_tegn").value.toLowerCase();
//   let antall = tekst.split(tegn).length - 1;
  
//   document.getElementById("resultat6").textContent =   "Det er " + antall + " " + tegn + " i " + tekst;
// }); 


//Oppgave 7

// document.getElementById("sjekkOpp7").addEventListener("click", function () {
//     let tekst = document.getElementById("opg7").value.toLowerCase();
//     const vokaler = "aeiouyåæø";
//     let antall = 0;

//     for (let char of tekst) {
//         if (vokaler.includes(char)) {
//             antall++;
//         }
//     }

//     document.getElementById("resultat7").textContent = "Antall norske vokaler: " + antall;
// });


//Oppgave 8

//Oppgave 8 (enkel versjon)

// document.getElementById("sjekkOpp8").addEventListener("click", function () {
//     let tekst = document.getElementById("opg8").value;
//     let funnet = "ingen";

//     for (let i = 0; i < tekst.length; i++) {
//         let char = tekst[i];
//         let teller = 0;

//         for (let j = 0; j < tekst.length; j++) {
//             if (tekst[j] === char) {
//                 teller++;
//             }
//         }

//         if (teller === 1) {
//             funnet = char;
//             break;
//         }
//     }

//     document.getElementById("resultat8").textContent = funnet;
// });





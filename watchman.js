// Day 1 - Part 1: Rule wala watchman

// Watchman 1: sirf ek rule, naam bilkul "Rahul" hona chahiye
function watchman(name) {
  if (name === "Rahul") {
    return "Andar aao";
  }
  return "Ruko";
}

console.log("--- Watchman 1 ---");
console.log("Rahul :", watchman("Rahul"));
console.log("Amit  :", watchman("Amit"));
console.log("rahul :", watchman("rahul"));

// Watchman 2: pehle naam ko chhote letters mein badlo, phir check karo
function betterWatchman(name) {
  if (name.toLowerCase() === "rahul") {
    return "Andar aao";
  }
  return "Ruko";
}

console.log("--- Watchman 2 ---");
console.log("Rahul :", betterWatchman("Rahul"));
console.log("Amit  :", betterWatchman("Amit"));
console.log("rahul :", betterWatchman("rahul"));
console.log("Rahull:", betterWatchman("Rahull"));

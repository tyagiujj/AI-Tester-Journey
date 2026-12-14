// Day 1 - Part 3: Agla word guess karne wala computer

// Computer ne ye sentences padhe hain (training data)
const sentences = [
  "mujhe chai pasand hai",
  "mujhe chai chahiye",
  "mujhe coffee pasand hai",
];

// Diye gaye word ke baad kaunsa word kitni baar aaya, wo gino
function countNextWords(word) {
  const count = {};
  for (const sentence of sentences) {
    const words = sentence.split(" ");
    for (let i = 0; i < words.length - 1; i++) {
      if (words[i] === word) {
        const next = words[i + 1];
        count[next] = (count[next] || 0) + 1;
      }
    }
  }
  return count;
}

console.log("mujhe ___  :", countNextWords("mujhe"));
console.log("pasand ___ :", countNextWords("pasand"));

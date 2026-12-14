// Day 1 - Part 2: Examples dekhkar seekhne wala computer

// Ye examples hain (inhe "training data" kehte hain)
const examples = [
  { weight: 3, animal: "Billi" },
  { weight: 4, animal: "Billi" },
  { weight: 5, animal: "Billi" },
  { weight: 20, animal: "Kutta" },
  { weight: 25, animal: "Kutta" },
  { weight: 30, animal: "Kutta" },
   { weight: 2, animal: "Kutta" },
];

// Naye janwar ka weight lo, aur sabse milta-julta example dhundo
function guess(weight) {
  let best = examples[0];
  for (const example of examples) {
    const newGap = Math.abs(example.weight - weight);
    const bestGap = Math.abs(best.weight - weight);
    if (newGap < bestGap) {
      best = example;
    }
  }
  return best.animal;
}

console.log("6 kg  :", guess(6));
console.log("22 kg :", guess(22));
console.log("2 kg  :", guess(2));




// Day 1 - Part 4: Chatbot ke jawab ko test karna
// Sawaal: "Refund kab milega?"   Company ki policy: 5-7 din

const answers = [
  "Refund 5-7 din mein aa jayega",
  "Aapka paisa 5-7 din mein wapas mil jayega",
  "Refund 30 din mein aa jayega",
];

// Test 1: purana tareeka, sentence bilkul same hona chahiye
function exactTest(answer) {
  return answer === "Refund 5-7 din mein aa jayega" ? "PASS" : "FAIL";
}

// Test 2: sirf zaroori baat check karo
function factTest(answer) {
  return answer.includes("5-7 din") ? "PASS" : "FAIL";
}

for (const answer of answers) {
  console.log(answer);
  console.log("   exactTest:", exactTest(answer), "| factTest:", factTest(answer));
}

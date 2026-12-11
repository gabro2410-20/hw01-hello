// ეს ფაილი ჩემს შესახებ ინფორმაციას ინახავს და ბეჭდავს.

const name = "შალვა";
const city = "თბილისი";

let age = 21;
let completedLessons = 0;

const isLearningJavaScript = true;

// გავლილი ლექციების რაოდენობა გაიზარდა
completedLessons = completedLessons + 1;

// ჩემი პროფილის ბარათი
console.log(`
ჩემი პროფილი:
სახელი: ${name}
ქალაქი: ${city}
ასაკი: ${age}
გავლილი ლექციები: ${completedLessons}
JavaScript-ს ვსწავლობ: ${isLearningJavaScript}
`);

// ცვლადების ტიპები
console.log(typeof name);
console.log(typeof age);
console.log(typeof isLearningJavaScript);
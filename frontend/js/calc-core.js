/* Kalóriaszámítás (Mifflin–St Jeor) – tiszta függvény, DOM nélkül.
   Böngészőben: window.CalcCore, Node-ban: require('../js/calc-core.js'). */
(function (root) {
  // Cél → napi kalória eltérés (heti 0,5 kg ≈ napi 550 kcal)
  const GOALS = [
    ['Fogyás, heti 0,5 kg', -550],
    ['Fogyás, heti 0,25 kg', -275],
    ['Súlytartás', 0],
    ['Tömegnövelés, heti 0,25 kg', 275],
    ['Tömegnövelés, heti 0,5 kg', 550]
  ];
  const MIN_KCAL = 1200; // ennél kevesebbet nem javaslunk

  // Bemenet ellenőrzése: üres string = rendben, különben magyar hibaüzenet
  function validate(input) {
    const { age, weight, height } = input;
    const ok = age >= 14 && age <= 80 && weight >= 35 && weight <= 250 && height >= 130 && height <= 230;
    return ok ? '' : 'Adj meg valós értékeket: életkor 14–80, testsúly 35–250 kg, magasság 130–230 cm.';
  }

  // input: { sex: 'm'|'f', age, weight (kg), height (cm), activity (szorzó), delta (kcal) }
  // Visszaad: { error } vagy { tdee, kcal, protein, carbs, fat } (egész számok)
  function calculate(input) {
    const data = {
      sex: input.sex === 'f' ? 'f' : 'm',
      age: Number(input.age),
      weight: Number(input.weight),
      height: Number(input.height),
      activity: Number(input.activity) || 1.2,
      delta: Number(input.delta) || 0
    };
    const error = validate(data);
    if (error) return { error };

    const bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age + (data.sex === 'm' ? 5 : -161);
    const tdee = bmr * data.activity;
    const kcal = Math.max(MIN_KCAL, tdee + data.delta);
    const protein = 1.8 * data.weight;           // 1,8 g / testsúlykg
    const fat = 0.25 * kcal / 9;                 // a kalória 25%-a zsírból
    const carbs = Math.max(0, (kcal - protein * 4 - fat * 9) / 4); // a maradék szénhidrát

    return {
      tdee: Math.round(tdee),
      kcal: Math.round(kcal),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat)
    };
  }

  const CalcCore = { GOALS, MIN_KCAL, validate, calculate };
  if (typeof module !== 'undefined' && module.exports) module.exports = CalcCore;
  else root.CalcCore = CalcCore;
})(typeof window !== 'undefined' ? window : globalThis);

// challenges.test.js
const {
  findEvenNumbers,
  doubleNumbers,
  filterValuableCards,
  catchPokemonStartingWithP,
  sumNumbers,
  inventoryWithinLimit,
  highestScoringPlayer
} = require("./index");

// 1. Find Even Numbers
test("findEvenNumbers should return only even numbers", () => {
  expect(findEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  expect(findEvenNumbers([7, 11, 13])).toEqual([]); // FAILS right now
});

// 2. Double the Numbers
test("doubleNumbers should double each number", () => {
  expect(doubleNumbers([3, 7, 10])).toEqual([6, 14, 20]);
  expect(doubleNumbers([1, 2])).toEqual([2, 4]);
});

// 3. Trading Card Sales
test("filterValuableCards should only return cards with salePrice > 5", () => {
  const cards = [
    { name: "Blue Dragon", salePrice: 3 },
    { name: "Fire Wizard", salePrice: 10 },
    { name: "Stone Golem", salePrice: 7 },
    { name: "Tiny Elf", salePrice: 2 }
  ];

  expect(filterValuableCards(cards)).toEqual([
    { name: "Fire Wizard", salePrice: 10 },
    { name: "Stone Golem", salePrice: 7 }
  ]);
});

// 4. Pokémon Catcher
test("catchPokemonStartingWithP should return only Pokémon starting with 'P'", () => {
  expect(
    catchPokemonStartingWithP(["Pikachu", "Charmander", "Pidgey", "Bulbasaur", "Psyduck"])
  ).toEqual(["Pikachu", "Pidgey", "Psyduck"]);

  // This will FAIL until fixed:
  expect(
    catchPokemonStartingWithP(["Squirtle", "Poliwag", "Snorlax"])
  ).toEqual(["Poliwag"]);
});

// 5. Sum of Numbers
test("sumNumbers should return the total sum", () => {
  expect(sumNumbers([4, 8, 15, 16, 23, 42])).toBe(108);
  expect(sumNumbers([1, 1, 1, 1])).toBe(4);
});

// 6. Inventory Weight Limit
test("inventoryWithinLimit should return items until the maxWeight is reached", () => {
  const items = [
    { name: "Iron Sword", weight: 10 },
    { name: "Health Potion", weight: 2 },
    { name: "Steel Shield", weight: 15 },
    { name: "Magic Scroll", weight: 1 }
  ];

  expect(inventoryWithinLimit(items, 12)).toEqual([
    { name: "Iron Sword", weight: 10 },
    { name: "Health Potion", weight: 2 }
  ]);

  // Should stop before going over weight
  expect(inventoryWithinLimit(items, 11)).toEqual([
    { name: "Iron Sword", weight: 10 }
  ]);
});

// 7. Highest Scoring Player
test("highestScoringPlayer should return the username of the top scorer", () => {
  const players = [
    { username: "DragonSlayer", score: 72 },
    { username: "NoobMaster69", score: 105 },
    { username: "ShadowNinja", score: 88 }
  ];

  expect(highestScoringPlayer(players)).toBe("NoobMaster69");

  // FAILING TEST: ties should return the first max scorer
  expect(
    highestScoringPlayer([
      { username: "Player1", score: 50 },
      { username: "Player2", score: 50 }
    ])
  ).toBe("Player1");
});

// 8. Quest Completion Check
test("checkQuestCompletion should confirm if all quests are completed", () => {
  const quests1 = [
    { title: "Defeat the Goblin King", completed: true },
    { title: "Rescue the Villagers", completed: false },
    { title: "Find the Lost Sword", completed: true }
  ];

  const quests2 = [
    { title: "Collect 10 Herbs", completed: true },
    { title: "Defeat the Dragon", completed: true }
  ];

  expect(checkQuestCompletion(quests1)).toBe("You still have quests to finish.");
  expect(checkQuestCompletion(quests2)).toBe("All quests complete!");
});

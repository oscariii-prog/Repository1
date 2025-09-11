// Write your solutions inside each function below

////////////////////////////////////////////////////////////

// 1. Find Even Numbers
// Example Input Array -> [1, 2, 3, 4, 5, 6]
// Example Output Array -> [2, 4, 6]
function findEvenNumbers(array) {
  // TODO: return only the even numbers
  return [];
}

////////////////////////////////////////////////////////////

// 2. Double the Numbers

// Example Input Array -> [1, 2, 3, 4, 5, 6]
// Example Output Array -> [2, 4, 6, 8, 10, 12]

function doubleNumbers(array) {
  // TODO: return each number doubled
  return [];
}

////////////////////////////////////////////////////////////

// 3. Trading Card Sales

// Return only cards with salePrice > 5

// Example Input Array -> [
//     { name: "Blue Dragon", salePrice: 3 },
//     { name: "Fire Wizard", salePrice: 10 },
//     { name: "Stone Golem", salePrice: 7 },
//     { name: "Tiny Elf", salePrice: 2 }
//   ]

// Example Output Array -> [
//     { name: "Fire Wizard", salePrice: 10 },
//     { name: "Stone Golem", salePrice: 7 }
//   ]

function filterValuableCards(cards) {
  return [];
}

////////////////////////////////////////////////////////////

// 4. Pokémon Catcher

// Return only Pokémon whose name starts with "P"

// Example Input Array -> ["Pikachu", "Charmander", "Pidgey", "Bulbasaur", "Psyduck"]
// Example Output Array -> ["Pikachu", "Pidgey", "Psyduck"]

function catchPokemonStartingWithP(pokemonList) {
  return [];
}

////////////////////////////////////////////////////////////

// 5. Write a function that gives the sum of all the numbers in an array
// Assume that the array will always ONLY contain numbers

function sumNumbers(array) {
  return 0;
}

////////////////////////////////////////////////////////////

// ADDITIONAL PROBLEMS - EXTRA CREDIT/MORE DIFFICULT

// 6. Inventory Weight Limit

// Problem:
// You are building an RPG inventory system. 
// Each item in the player’s bag is an object with a name and weight. 
// Write a function that takes in an array of items and a maxWeight, 
// and returns a new array of items that the player can carry without exceeding the max weight.

// The function should stop adding items as soon as the weight limit would be passed.

function inventoryWithinLimit(arrayOfItems, currentInventoryCapacity) {
    // Your code goes here
}

//Example Input

//const items = [
//   { name: "Iron Sword", weight: 10 },
//   { name: "Health Potion", weight: 2 },
//   { name: "Steel Shield", weight: 15 },
//   { name: "Magic Scroll", weight: 1 }
// ];

// inventoryWithinLimit(items, 12);

// Example Output
// [
//   { name: "Iron Sword", weight: 10 },
//   { name: "Health Potion", weight: 2 }
// ]

////////////////////////////////////////////////////////////

// 7. Highest Scoring Player

// Problem:
// You have a leaderboard from a multiplayer match. Each player is an object with username and score. Write a function that returns the username of the highest-scoring player.

function highestScoringPlayer() {
    // Your code goes here
}

// Example Input:

// const players = [
//   { username: "DragonSlayer", score: 72 },
//   { username: "NoobMaster69", score: 105 },
//   { username: "ShadowNinja", score: 88 }
// ];

// highestScoringPlayer(players);

// Expected Output:
// "NoobMaster69"

////////////////////////////////////////////////////////////

// 8. Quest Completion Check

// Problem:
// You are tracking quests in an RPG. Each quest is an object with title and completed (boolean). 
// Write a function that checks if all quests are completed.

// If all quests are completed, return "All quests complete!".

// If not, return "You still have quests to finish.".

function checkQuestCompletion() {
    // Your code goes here
}

// Example Input:

// const quests = [
//   { title: "Defeat the Goblin King", completed: true },
//   { title: "Rescue the Villagers", completed: false },
//   { title: "Find the Lost Sword", completed: true }
// ];

// checkQuestCompletion(quests);

// Expected Output:
// "You still have quests to finish."

////////////////////////////////////////////////////////////

// Ignore this block, but basically it exports the above functions so the test file
// can find them and use them.

module.exports = {
  findEvenNumbers,
  doubleNumbers,
  filterValuableCards,
  catchPokemonStartingWithP,
  sumNumbers,
  inventoryWithinLimit,
  highestScoringPlayer
};

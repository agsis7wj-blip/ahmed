// Cooking Game Logic

class CookingGame {
    constructor() {
        this.ingredients = [];
        this.score = 0;
    }

    addIngredient(ingredient) {
        this.ingredients.push(ingredient);
    }

    cook() {
        // Implement cooking logic here
        // For example, using ingredients to make a dish
        this.score += 10; // Increase score
        console.log('Cooking done! Score: ' + this.score);
    }

    getScore() {
        return this.score;
    }
}

// Instantiate and use the game
const game = new CookingGame();
game.addIngredient('Tomato');
game.cook();
console.log('Current score: ' + game.getScore());

export interface Recipe{
    // _id:string;
    name:string;
    ingredients:string[];
    instructions:string[];
    prepTimeMinutes:string;
    cookTimeMinutes:string;
    servings:string;
    difficulty:string;
    cuisine:string;
    caloriesPerServing:string;
    image:string;
    mealType:string[];
}
export interface Recipe{
    _id:string;
    name:string;
    ingredients:string[];
    instructions:string[];
    prepTimeMinutes:number;
    cookTimeMinutes:number;
    servings:number;
    difficulty:string;
    cuisine:string;
    caloriesPerServing:number;
    image:string;
    mealType:string[];
}
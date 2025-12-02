# Mirrored food database for Python service
# This allows the AI service to return nutrition estimates directly

food_database = {
    # --- FRUITS ---
    'apple': {'calories': 52, 'protein': 0.3, 'carbs': 14, 'fat': 0.2, 'servingSize': '1 medium (182g)'},
    'banana': {'calories': 89, 'protein': 1.1, 'carbs': 23, 'fat': 0.3, 'servingSize': '1 medium (118g)'},
    'orange': {'calories': 47, 'protein': 0.9, 'carbs': 12, 'fat': 0.1, 'servingSize': '1 medium (131g)'},
    'strawberry': {'calories': 32, 'protein': 0.7, 'carbs': 7.7, 'fat': 0.3, 'servingSize': '1 cup (152g)'},
    'grape': {'calories': 69, 'protein': 0.7, 'carbs': 18, 'fat': 0.2, 'servingSize': '1 cup (151g)'},
    'blueberry': {'calories': 57, 'protein': 0.7, 'carbs': 14, 'fat': 0.3, 'servingSize': '1 cup (148g)'},
    'mango': {'calories': 60, 'protein': 0.8, 'carbs': 15, 'fat': 0.4, 'servingSize': '1 cup (165g)'},
    'pineapple': {'calories': 50, 'protein': 0.5, 'carbs': 13, 'fat': 0.1, 'servingSize': '1 cup (165g)'},
    'watermelon': {'calories': 30, 'protein': 0.6, 'carbs': 8, 'fat': 0.2, 'servingSize': '1 cup (152g)'},
    'peach': {'calories': 39, 'protein': 0.9, 'carbs': 10, 'fat': 0.3, 'servingSize': '1 medium (150g)'},
    'pear': {'calories': 57, 'protein': 0.4, 'carbs': 15, 'fat': 0.1, 'servingSize': '1 medium (178g)'},
    'cherry': {'calories': 50, 'protein': 1, 'carbs': 12, 'fat': 0.3, 'servingSize': '1 cup (138g)'},
    'kiwi': {'calories': 61, 'protein': 1.1, 'carbs': 15, 'fat': 0.5, 'servingSize': '1 medium (69g)'},
    'avocado': {'calories': 160, 'protein': 2, 'carbs': 9, 'fat': 15, 'servingSize': '1/2 medium'},
    'lemon': {'calories': 29, 'protein': 1.1, 'carbs': 9, 'fat': 0.3, 'servingSize': '1 fruit'},
    'lime': {'calories': 30, 'protein': 0.7, 'carbs': 11, 'fat': 0.2, 'servingSize': '1 fruit'},
    'pomegranate': {'calories': 83, 'protein': 1.7, 'carbs': 19, 'fat': 1.2, 'servingSize': '100g'},
    'coconut': {'calories': 354, 'protein': 3.3, 'carbs': 15, 'fat': 33, 'servingSize': '100g'},

    # --- VEGETABLES ---
    'broccoli': {'calories': 34, 'protein': 2.8, 'carbs': 7, 'fat': 0.4, 'servingSize': '1 cup (91g)'},
    'carrot': {'calories': 41, 'protein': 0.9, 'carbs': 10, 'fat': 0.2, 'servingSize': '1 medium (61g)'},
    'cucumber': {'calories': 16, 'protein': 0.7, 'carbs': 4, 'fat': 0.1, 'servingSize': '1 cup (104g)'},
    'tomato': {'calories': 18, 'protein': 0.9, 'carbs': 3.9, 'fat': 0.2, 'servingSize': '1 medium (123g)'},
    'spinach': {'calories': 23, 'protein': 2.9, 'carbs': 3.6, 'fat': 0.4, 'servingSize': '1 cup (30g)'},
    'lettuce': {'calories': 15, 'protein': 1.4, 'carbs': 2.9, 'fat': 0.2, 'servingSize': '1 cup (36g)'},
    'onion': {'calories': 40, 'protein': 1.1, 'carbs': 9, 'fat': 0.1, 'servingSize': '1 medium (110g)'},
    'potato': {'calories': 77, 'protein': 2, 'carbs': 17, 'fat': 0.1, 'servingSize': '1 medium (173g)'},
    'sweet potato': {'calories': 86, 'protein': 1.6, 'carbs': 20, 'fat': 0.1, 'servingSize': '1 medium (130g)'},
    'corn': {'calories': 86, 'protein': 3.2, 'carbs': 19, 'fat': 1.2, 'servingSize': '1 ear'},
    'pepper': {'calories': 31, 'protein': 1, 'carbs': 6, 'fat': 0.3, 'servingSize': '1 medium'},
    'mushroom': {'calories': 22, 'protein': 3.1, 'carbs': 3.3, 'fat': 0.3, 'servingSize': '1 cup'},
    'zucchini': {'calories': 17, 'protein': 1.2, 'carbs': 3.1, 'fat': 0.3, 'servingSize': '1 cup'},
    'eggplant': {'calories': 25, 'protein': 1, 'carbs': 6, 'fat': 0.2, 'servingSize': '1 cup'},
    'cauliflower': {'calories': 25, 'protein': 1.9, 'carbs': 5, 'fat': 0.3, 'servingSize': '1 cup'},
    'asparagus': {'calories': 20, 'protein': 2.2, 'carbs': 3.9, 'fat': 0.1, 'servingSize': '1 cup'},
    'green bean': {'calories': 31, 'protein': 1.8, 'carbs': 7, 'fat': 0.2, 'servingSize': '1 cup'},
    'kale': {'calories': 49, 'protein': 4.3, 'carbs': 8.8, 'fat': 0.9, 'servingSize': '1 cup'},
    'cabbage': {'calories': 25, 'protein': 1.3, 'carbs': 6, 'fat': 0.1, 'servingSize': '1 cup'},

    # --- PROTEINS ---
    'chicken': {'calories': 239, 'protein': 27, 'carbs': 0, 'fat': 14, 'servingSize': '100g'},
    'chicken breast': {'calories': 165, 'protein': 31, 'carbs': 0, 'fat': 3.6, 'servingSize': '100g'},
    'steak': {'calories': 271, 'protein': 25, 'carbs': 0, 'fat': 19, 'servingSize': '100g'},
    'beef': {'calories': 250, 'protein': 26, 'carbs': 0, 'fat': 15, 'servingSize': '100g'},
    'ground beef': {'calories': 250, 'protein': 26, 'carbs': 0, 'fat': 17, 'servingSize': '100g'},
    'pork': {'calories': 242, 'protein': 27, 'carbs': 0, 'fat': 14, 'servingSize': '100g'},
    'bacon': {'calories': 541, 'protein': 37, 'carbs': 1.4, 'fat': 42, 'servingSize': '100g'},
    'salmon': {'calories': 208, 'protein': 20, 'carbs': 0, 'fat': 13, 'servingSize': '100g'},
    'tuna': {'calories': 132, 'protein': 28, 'carbs': 0, 'fat': 1, 'servingSize': '100g'},
    'shrimp': {'calories': 99, 'protein': 24, 'carbs': 0.2, 'fat': 0.3, 'servingSize': '100g'},
    'fish': {'calories': 206, 'protein': 22, 'carbs': 0, 'fat': 12, 'servingSize': '100g'},
    'egg': {'calories': 155, 'protein': 13, 'carbs': 1.1, 'fat': 11, 'servingSize': '2 large'},
    'tofu': {'calories': 76, 'protein': 8, 'carbs': 1.9, 'fat': 4.8, 'servingSize': '100g'},
    'beans': {'calories': 127, 'protein': 9, 'carbs': 23, 'fat': 0.5, 'servingSize': '100g'},
    'lentils': {'calories': 116, 'protein': 9, 'carbs': 20, 'fat': 0.4, 'servingSize': '100g'},
    'chickpeas': {'calories': 164, 'protein': 9, 'carbs': 27, 'fat': 2.6, 'servingSize': '100g'},

    # --- GRAINS & STARCHES ---
    'rice': {'calories': 130, 'protein': 2.7, 'carbs': 28, 'fat': 0.3, 'servingSize': '100g'},
    'brown rice': {'calories': 111, 'protein': 2.6, 'carbs': 23, 'fat': 0.9, 'servingSize': '100g'},
    'bread': {'calories': 265, 'protein': 9, 'carbs': 49, 'fat': 3.2, 'servingSize': '1 slice'},
    'toast': {'calories': 293, 'protein': 10, 'carbs': 54, 'fat': 4, 'servingSize': '1 slice'},
    'pasta': {'calories': 131, 'protein': 5, 'carbs': 25, 'fat': 1.1, 'servingSize': '100g'},
    'spaghetti': {'calories': 158, 'protein': 6, 'carbs': 31, 'fat': 0.9, 'servingSize': '100g'},
    'noodle': {'calories': 138, 'protein': 4.5, 'carbs': 25, 'fat': 2.1, 'servingSize': '100g'},
    'oats': {'calories': 389, 'protein': 16.9, 'carbs': 66, 'fat': 6.9, 'servingSize': '100g'},
    'quinoa': {'calories': 120, 'protein': 4.4, 'carbs': 21, 'fat': 1.9, 'servingSize': '100g'},
    'cereal': {'calories': 379, 'protein': 7, 'carbs': 84, 'fat': 1, 'servingSize': '1 cup'},
    'bagel': {'calories': 250, 'protein': 10, 'carbs': 49, 'fat': 1.5, 'servingSize': '1 bagel'},
    'croissant': {'calories': 406, 'protein': 8.2, 'carbs': 46, 'fat': 21, 'servingSize': '1 croissant'},

    # --- FAST FOOD & MEALS ---
    # --- FAST FOOD & MEALS ---
    'pizza': {'calories': 266, 'protein': 11, 'carbs': 33, 'fat': 10, 'servingSize': '1 slice'},
    'pepperoni pizza': {'calories': 298, 'protein': 13, 'carbs': 34, 'fat': 12, 'servingSize': '1 slice'},
    'cheese pizza': {'calories': 266, 'protein': 11, 'carbs': 33, 'fat': 10, 'servingSize': '1 slice'},
    'margherita pizza': {'calories': 250, 'protein': 10, 'carbs': 30, 'fat': 9, 'servingSize': '1 slice'},
    'burger': {'calories': 295, 'protein': 17, 'carbs': 30, 'fat': 14, 'servingSize': '1 burger'},
    'cheeseburger': {'calories': 303, 'protein': 15, 'carbs': 30, 'fat': 14, 'servingSize': '1 burger'},
    'cheese burger': {'calories': 303, 'protein': 15, 'carbs': 30, 'fat': 14, 'servingSize': '1 burger'},
    'bacon cheeseburger': {'calories': 460, 'protein': 26, 'carbs': 35, 'fat': 24, 'servingSize': '1 burger'},
    'double cheeseburger': {'calories': 450, 'protein': 25, 'carbs': 32, 'fat': 24, 'servingSize': '1 burger'},
    'chicken burger': {'calories': 350, 'protein': 20, 'carbs': 40, 'fat': 15, 'servingSize': '1 burger'},
    'fries': {'calories': 312, 'protein': 3.4, 'carbs': 41, 'fat': 15, 'servingSize': '1 medium'},
    'french fries': {'calories': 312, 'protein': 3.4, 'carbs': 41, 'fat': 15, 'servingSize': '1 medium'},
    'onion rings': {'calories': 411, 'protein': 4, 'carbs': 44, 'fat': 25, 'servingSize': '1 serving'},
    'hot dog': {'calories': 290, 'protein': 10, 'carbs': 4, 'fat': 26, 'servingSize': '1 hot dog'},
    'taco': {'calories': 226, 'protein': 9, 'carbs': 20, 'fat': 13, 'servingSize': '1 taco'},
    'burrito': {'calories': 206, 'protein': 8, 'carbs': 33, 'fat': 5, 'servingSize': '1 burrito'},
    'quesadilla': {'calories': 529, 'protein': 27, 'carbs': 43, 'fat': 28, 'servingSize': '1 quesadilla'},
    'nachos': {'calories': 306, 'protein': 4, 'carbs': 36, 'fat': 16, 'servingSize': '1 serving'},
    'lasagna': {'calories': 135, 'protein': 7, 'carbs': 15, 'fat': 5, 'servingSize': '1 piece'},
    'spaghetti bolognese': {'calories': 300, 'protein': 15, 'carbs': 40, 'fat': 10, 'servingSize': '1 bowl'},
    'pasta carbonara': {'calories': 350, 'protein': 12, 'carbs': 35, 'fat': 18, 'servingSize': '1 bowl'},
    'macaroni and cheese': {'calories': 164, 'protein': 7, 'carbs': 19, 'fat': 6.5, 'servingSize': '100g'},
    'fried chicken': {'calories': 320, 'protein': 20, 'carbs': 15, 'fat': 20, 'servingSize': '1 piece'},
    'chicken nuggets': {'calories': 296, 'protein': 15, 'carbs': 18, 'fat': 18, 'servingSize': '6 pieces'},
    'sandwich': {'calories': 250, 'protein': 12, 'carbs': 30, 'fat': 9, 'servingSize': '1 sandwich'},
    'club sandwich': {'calories': 590, 'protein': 28, 'carbs': 45, 'fat': 32, 'servingSize': '1 sandwich'},
    'grilled cheese': {'calories': 370, 'protein': 13, 'carbs': 30, 'fat': 22, 'servingSize': '1 sandwich'},
    'soup': {'calories': 40, 'protein': 2, 'carbs': 5, 'fat': 1, 'servingSize': '1 bowl'},
    'chicken soup': {'calories': 75, 'protein': 4, 'carbs': 9, 'fat': 2.5, 'servingSize': '1 bowl'},
    'tomato soup': {'calories': 74, 'protein': 1.7, 'carbs': 13, 'fat': 1.8, 'servingSize': '1 bowl'},
    'stew': {'calories': 90, 'protein': 6, 'carbs': 8, 'fat': 4, 'servingSize': '1 bowl'},
    'curry': {'calories': 120, 'protein': 5, 'carbs': 10, 'fat': 7, 'servingSize': '1 bowl'},
    'sushi': {'calories': 140, 'protein': 5, 'carbs': 28, 'fat': 1, 'servingSize': '1 roll'},
    'sashimi': {'calories': 40, 'protein': 8, 'carbs': 0, 'fat': 0.5, 'servingSize': '1 piece'},
    'ramen': {'calories': 436, 'protein': 10, 'carbs': 55, 'fat': 20, 'servingSize': '1 bowl'},
    'dumpling': {'calories': 112, 'protein': 4, 'carbs': 20, 'fat': 2, 'servingSize': '1 dumpling'},
    'spring roll': {'calories': 150, 'protein': 3, 'carbs': 20, 'fat': 6, 'servingSize': '1 roll'},
    'fried rice': {'calories': 163, 'protein': 3, 'carbs': 32, 'fat': 2.5, 'servingSize': '1 cup'},
    'pancake': {'calories': 227, 'protein': 6, 'carbs': 28, 'fat': 10, 'servingSize': '1 pancake'},
    'waffle': {'calories': 291, 'protein': 8, 'carbs': 33, 'fat': 14, 'servingSize': '1 waffle'},
    'omelette': {'calories': 154, 'protein': 11, 'carbs': 0.6, 'fat': 12, 'servingSize': '1 omelette'},
    'scrambled eggs': {'calories': 148, 'protein': 10, 'carbs': 1, 'fat': 11, 'servingSize': '2 eggs'},
    'salad': {'calories': 15, 'protein': 1, 'carbs': 3, 'fat': 0.2, 'servingSize': '1 bowl'},
    'caesar salad': {'calories': 190, 'protein': 4, 'carbs': 8, 'fat': 16, 'servingSize': '1 bowl'},
    'greek salad': {'calories': 106, 'protein': 3, 'carbs': 6, 'fat': 8, 'servingSize': '1 bowl'},
    'fruit salad': {'calories': 50, 'protein': 0.7, 'carbs': 13, 'fat': 0.2, 'servingSize': '1 cup'},
    'mac and cheese': {'calories': 164, 'protein': 7, 'carbs': 19, 'fat': 6.5, 'servingSize': '100g'},
    'meatball': {'calories': 197, 'protein': 14, 'carbs': 6, 'fat': 13, 'servingSize': '100g'},
    'kebab': {'calories': 215, 'protein': 18, 'carbs': 4, 'fat': 14, 'servingSize': '1 skewer'},
    'shawarma': {'calories': 350, 'protein': 25, 'carbs': 30, 'fat': 15, 'servingSize': '1 wrap'},

    # --- SNACKS & DESSERTS ---
    'ice cream': {'calories': 207, 'protein': 3.5, 'carbs': 24, 'fat': 11, 'servingSize': '1 scoop'},
    'cake': {'calories': 371, 'protein': 5, 'carbs': 53, 'fat': 15, 'servingSize': '1 slice'},
    'chocolate': {'calories': 546, 'protein': 4.9, 'carbs': 61, 'fat': 31, 'servingSize': '1 bar'},
    'cookie': {'calories': 502, 'protein': 5, 'carbs': 64, 'fat': 24, 'servingSize': '1 cookie'},
    'donut': {'calories': 452, 'protein': 4.9, 'carbs': 51, 'fat': 25, 'servingSize': '1 donut'},
    'muffin': {'calories': 377, 'protein': 5, 'carbs': 54, 'fat': 16, 'servingSize': '1 muffin'},
    'chips': {'calories': 536, 'protein': 7, 'carbs': 53, 'fat': 35, 'servingSize': '1 bag'},
    'popcorn': {'calories': 387, 'protein': 13, 'carbs': 78, 'fat': 4.5, 'servingSize': '1 cup'},
    'yogurt': {'calories': 59, 'protein': 10, 'carbs': 3.6, 'fat': 0.4, 'servingSize': '1 cup'},
    'nuts': {'calories': 607, 'protein': 20, 'carbs': 21, 'fat': 54, 'servingSize': '1 handful'},

    # --- DRINKS ---
    'espresso': {'calories': 9, 'protein': 0.1, 'carbs': 1.7, 'fat': 0.2, 'servingSize': '1 cup'},
    'coffee': {'calories': 0, 'protein': 0, 'carbs': 0, 'fat': 0, 'servingSize': '1 cup'},
    'tea': {'calories': 1, 'protein': 0, 'carbs': 0.2, 'fat': 0, 'servingSize': '1 cup'},
    'soda': {'calories': 40, 'protein': 0, 'carbs': 10, 'fat': 0, 'servingSize': '1 can'},
    'juice': {'calories': 45, 'protein': 0.7, 'carbs': 10, 'fat': 0.2, 'servingSize': '1 glass'},
    'milk': {'calories': 42, 'protein': 3.4, 'carbs': 5, 'fat': 1, 'servingSize': '1 glass'},
    'beer': {'calories': 43, 'protein': 0.5, 'carbs': 3.6, 'fat': 0, 'servingSize': '1 pint'},
    'wine': {'calories': 83, 'protein': 0.1, 'carbs': 2.6, 'fat': 0, 'servingSize': '1 glass'},
    'water': {'calories': 0, 'protein': 0, 'carbs': 0, 'fat': 0, 'servingSize': '1 bottle'},
}

def get_nutrition(label):
    lower_label = label.lower()
    
    # 1. Exact match
    if lower_label in food_database:
        return food_database[lower_label]
        
    # 2. Partial match
    for key, data in food_database.items():
        if key in lower_label:
            return data
            
    # 3. Reverse partial
    for key, data in food_database.items():
        if lower_label in key:
            return data
            
    # 4. Default
    return {
        'calories': 100,
        'protein': 5,
        'carbs': 10,
        'fat': 5,
        'servingSize': '100g (Estimated)'
    }

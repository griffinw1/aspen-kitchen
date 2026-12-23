# Aspen dinners

Live: https://griffinw1.github.io/aspen-kitchen/ (linked from the Aspen itinerary, Day II and Day VI)

The two nights we cook at 42 Nighthawk:
- **Tue Dec 29, ~7:00 PM**: fajita night (skirt steak, chicken thighs, chili-lime cod, peppers + onions, guac, taco bar)
- **Sat Jan 2, ~7:30 PM**: grill night (3 ribeyes, salmon for 2, chicken thighs for 1, potatoes, asparagus, Caesar)

Built on the meal-prep board engine (`~/code/meal-prep`): `recipes.js` (recipes, with a `night` field), `foods.js`
(Clark's Market products + Dec 22 prices; `aisle` = which Clark's order it comes in), `engine.js`, `index.html`
(SPEC + the two-night cooking timeline). Ticks sync through Firestore doc `mealprep/aspen-dinners-2026`.

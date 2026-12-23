/* ASPEN DINNERS: the two nights we cook at 42 Nighthawk. Same format as the meal-prep board.
   Ingredient lines: {id, food, qty, unit, item, say, prep, how}   food = a key in foods.js; qty + unit = the amount for one batch.
   {id, item, amount} = pantry line (salt, oil), never on the shopping list.
   night: which dinner it belongs to. Nutrition is a rough per-serving guess, not measured.
   Every id is permanent (checkmarks are saved by id): never reuse or renumber.
   None of these come from a video: they're written for this house and this group. */
window.RECIPES={
 /* ================= TUE DEC 29: FAJITA NIGHT (dinner ~7:00) ================= */
 steak:{night:'tue',name:'Skirt Steak Fajitas',short:'skirt steak',tag:'Steak',author:'Trip plan',video:'',cover:[],
  yield:{n:4,unit:'servings'},nutrition:{calories:330,proteinContent:30,carbohydrateContent:3,fatContent:22},
  note:'Skirt is thin. Get the pan screaming hot and don’t walk away: 3–4 minutes a side is medium.',
  ingredients:[
   {id:'steak.skirt',food:'skirt',qty:1.5,unit:'lb',item:'Inside skirt steak',say:'1.5 lb, the whole pack'},
   {id:'steak.siete',food:'sietebeef',qty:24,item:'Siete beef fajita seasoning',say:'the packet, minus 2 tsp for the cod'},
   {id:'steak.lime',food:'lime',qty:2,unit:'ea',item:'Lime juice',say:'2 limes'},
   {id:'steak.oil',item:'Olive or vegetable oil',amount:'3 tbsp (2 in the marinade, 1 in the pan)'}],
  steps:[
   {id:'steak.st1',text:'Cut the skirt into pieces that fit the pan (about 6 in long). Rub with 2 tbsp oil, the lime juice and the seasoning. Bag it and refrigerate, 1–3 hours.'},
   {id:'steak.st2',text:'Take it out 30 min before cooking. Pat off the wet marinade so it sears instead of steaming.'},
   {id:'steak.st3',text:'Cast iron on high until it smokes, 1 tbsp oil. Sear 3–4 min a side, in 2 batches. 130–135°F is medium-rare to medium.'},
   {id:'steak.st4',text:'Rest 5 min on a board, then slice thin ACROSS the grain (the lines run the short way on skirt, so cut each piece lengthwise first).'}],
  staples:['oil'],gear:[{item:'cast iron or heavy skillet',n:1},{item:'gallon zip bags',n:2},{item:'meat thermometer',n:1}]},

 chix:{night:'tue',name:'Chicken Thigh Fajitas',short:'chicken',tag:'Chicken',author:'Trip plan',video:'',cover:[],
  yield:{n:3,unit:'servings'},nutrition:{calories:250,proteinContent:28,carbohydrateContent:2,fatContent:14},
  ingredients:[
   {id:'chix.thighs',food:'thighs',qty:1,unit:'lb',item:'Boneless skinless chicken thighs',say:'1 lb'},
   {id:'chix.siete',food:'sietechx',qty:24,item:'Siete chicken fajita seasoning',say:'the packet, minus 2 tsp for the cod'},
   {id:'chix.lime',food:'lime',qty:1,unit:'ea',item:'Lime juice',say:'1 lime'},
   {id:'chix.oil',item:'Oil',amount:'2 tbsp'}],
  steps:[
   {id:'chix.st1',text:'Toss the thighs with 1 tbsp oil, the lime and the seasoning. In the same fridge as the steak, 1–3 hours.'},
   {id:'chix.st2',text:'Medium-high, 1 tbsp oil. Cook 5–6 min a side until 175°F inside. Thighs stay juicy past 165°F, so don’t pull them early.'},
   {id:'chix.st3',text:'Rest 5 min under foil, slice into strips.'}],
  staples:['oil']},

 cod:{night:'tue',name:'Chili-Lime Cod Tacos',short:'cod',tag:'Cod',author:'Trip plan',video:'',cover:[],
  yield:{n:4,unit:'servings'},nutrition:{calories:150,proteinContent:30,carbohydrateContent:1,fatContent:3},
  note:'There’s no separate fish seasoning, so it borrows 2 tsp from each Siete packet. Cook it last: it’s done in 8 minutes and doesn’t hold.',
  ingredients:[
   {id:'cod.cod',food:'cod',qty:1.5,unit:'lb',item:'Pacific cod',say:'1.5 lb'},
   {id:'cod.siete',item:'Siete seasoning saved from the two packets',amount:'2 tsp beef + 2 tsp chicken'},
   {id:'cod.lime',food:'lime',qty:2,unit:'ea',item:'Lime, zest + juice',say:'2 limes'},
   {id:'cod.salt',item:'Salt',amount:'½ tsp'},
   {id:'cod.oil',item:'Oil',amount:'2 tbsp'}],
  steps:[
   {id:'cod.st1',text:'Pat the cod very dry. Cut into 4 pieces. Season with the saved Siete mix, the zest of 1 lime and the salt.'},
   {id:'cod.st2',text:'Nonstick or well-oiled cast iron, medium-high, 2 tbsp oil. 3–4 min a side without moving it, until it flakes (145°F).'},
   {id:'cod.st3',text:'Squeeze the limes over it, break into big flakes with a fork right before it goes on the table.'}],
  staples:['salt','oil']},

 veg:{night:'tue',name:'Peppers & Onions',short:'peppers',tag:'Peppers',author:'Trip plan',video:'',cover:['onion'],
  yield:{n:6,unit:'servings'},nutrition:{calories:70,proteinContent:2,carbohydrateContent:10,fatContent:3},
  ingredients:[
   {id:'veg.pepper',food:'pepper',qty:6,unit:'ea',item:'Bell peppers, sliced ¼ in',say:'6 (2 of each color)',prep:'Slice',how:' into ¼ in strips'},
   {id:'veg.onion',food:'onion',qty:2.75,unit:'ea',item:'Yellow onions, sliced',say:'2¾ (save ¼ for the guac)',prep:'Slice',how:', root to tip'},
   {id:'veg.oil',item:'Oil, salt',amount:'2 tbsp, 1 tsp'}],
  steps:[
   {id:'veg.st1',text:'Same hot pan, 1 tbsp oil. Half the peppers and onions, ½ tsp salt. Let them char 2 min before stirring, then 8–10 min total. Leave some crunch.'},
   {id:'veg.st2',text:'Into an oven dish at 200°F. Repeat with the second half.'}],
  staples:['oil','salt'],gear:[{item:'oven-safe dish to hold food warm',n:2}]},

 guac:{night:'tue',name:'Guacamole',short:'guac',tag:'Guac',author:'Trip plan',video:'',cover:['onion'],
  yield:{n:6,unit:'servings'},nutrition:{calories:110,proteinContent:1,carbohydrateContent:6,fatContent:10},
  ingredients:[
   {id:'guac.avo',food:'avocado',qty:4,unit:'ea',item:'Ripe avocados',say:'4'},
   {id:'guac.onion',food:'onion',qty:0.25,unit:'ea',item:'Onion, very finely diced',say:'¼ onion, 2 tbsp',prep:'Dice',how:' very fine (guac)'},
   {id:'guac.cil',food:'cilantro',qty:0.5,unit:'ea',item:'Cilantro, chopped',say:'½ bunch (the rest goes on the tacos)',prep:'Chop'},
   {id:'guac.lime',food:'lime',qty:2,unit:'ea',item:'Lime juice',say:'2 limes'},
   {id:'guac.salt',item:'Salt',amount:'¾ tsp, then taste'}],
  steps:[
   {id:'guac.st1',text:'Check the avocados when the groceries come Sunday. Hard ones: leave them on the counter. Ripe by Monday: fridge until Tuesday.'},
   {id:'guac.st2',text:'Mash the avocados chunky with the lime and salt, fold in the onion and cilantro. Taste: more salt or lime almost always.'},
   {id:'guac.st3',text:'Make it last. If it has to wait, press plastic wrap right onto the surface.'}],
  staples:['salt']},

 table:{night:'tue',name:'Tortillas & the Taco Bar',short:'taco bar',tag:'Taco bar',author:'Trip plan',video:'',cover:[],
  yield:{n:6,unit:'servings'},nutrition:{calories:520,proteinContent:14,carbohydrateContent:58,fatContent:26},
  ingredients:[
   {id:'table.tort',food:'tortilla',qty:3,unit:'ea',item:'Fajita flour tortillas',say:'3 packs'},
   {id:'table.sc',food:'sourcream',qty:397,item:'Sour cream',say:'1 tub'},
   {id:'table.cheese',food:'cheese',qty:454,item:'Mexican shredded cheese',say:'2 bags'},
   {id:'table.salsa',food:'salsa',qty:2,unit:'ea',item:'Salsa, medium + hot',say:'2 jars'},
   {id:'table.cil',food:'cilantro',qty:0.5,unit:'ea',item:'Cilantro leaves',say:'the other ½ bunch'},
   {id:'table.lime',food:'lime',qty:2,unit:'ea',item:'Lime wedges',say:'2 limes, in wedges',prep:'Cut',how:' into wedges'},
   {id:'table.chips',food:'chips',qty:2,unit:'ea',item:'Tortilla chips',say:'2 bags'}],
  steps:[
   {id:'table.st1',text:'Set out bowls: sour cream, cheese, both salsas, cilantro, lime wedges, chips.'},
   {id:'table.st2',text:'Tortillas: wrap stacks of 10 in foil, 200°F oven 15 min. Or a dry hot pan, 20–30 s a side, into a towel.'}],
  gear:[{item:'foil',n:1},{item:'serving bowls',n:7}]},

 /* ================= SAT JAN 2: GRILL NIGHT (dinner ~7:30) ================= */
 ribeye:{night:'sat',name:'Grilled Ribeyes',short:'ribeyes',tag:'Ribeye',author:'Trip plan',video:'',cover:['garlic'],
  yield:{n:3,unit:'steaks'},nutrition:{calories:850,proteinContent:62,carbohydrateContent:0,fatContent:66},
  note:'The grill at the house isn’t confirmed. If there isn’t one, use the cast iron + butter version in step 4.',
  ingredients:[
   {id:'rib.steak',food:'ribeye',qty:3,unit:'ea',item:'Boneless ribeyes, ~1 lb each',say:'3'},
   {id:'rib.salt',item:'Kosher salt, black pepper',amount:'1 tsp salt per steak, pepper to taste'},
   {id:'rib.butter',food:'butter',qty:57,item:'Butter (from order 1)',say:'4 tbsp'},
   {id:'rib.garlic',food:'garlic',qty:20,item:'Garlic, smashed',say:'4 cloves',prep:'Smash'}],
  steps:[
   {id:'rib.st1',text:'An hour before: salt both sides and leave them out on a rack or plate.'},
   {id:'rib.st2',text:'Grill as hot as it goes, lid down 15 min first. Pepper the steaks, 4–5 min a side, lid closed. Flip once.'},
   {id:'rib.st3',text:'Pull at 125–128°F for medium-rare (it climbs 5° resting). Melt the butter with the garlic and spoon it over.'},
   {id:'rib.st4',text:'No grill: cast iron smoking hot, 3 min a side, then butter + garlic in the pan and baste 1–2 min until 125°F.'},
   {id:'rib.st5',text:'Rest 10 min. Slice off the bone-side fat cap edge, cut ½ in slices across the grain and share them out.'}],
  staples:['kosher salt','black pepper'],gear:[{item:'grill (or cast iron)',n:1},{item:'meat thermometer',n:1},{item:'tongs',n:1}]},

 salmon:{night:'sat',name:'Lemon-Garlic Salmon',short:'salmon',tag:'Salmon',author:'Trip plan',video:'',cover:['lemon','garlic'],
  yield:{n:2,unit:'servings'},nutrition:{calories:420,proteinContent:46,carbohydrateContent:2,fatContent:25},
  ingredients:[
   {id:'sal.fish',food:'salmon',qty:454,item:'Atlantic salmon fillet, cut in 2',say:'1 lb'},
   {id:'sal.lemon',food:'lemon',qty:1,unit:'ea',item:'Lemon: half sliced, half for squeezing',say:'1'},
   {id:'sal.garlic',food:'garlic',qty:10,item:'Garlic, minced',say:'2 cloves',prep:'Mince'},
   {id:'sal.oil',item:'Oil, salt, pepper',amount:'1 tbsp, ½ tsp, a pinch'}],
  steps:[
   {id:'sal.st1',text:'Oil, salt and pepper the salmon. Top with the garlic and lemon slices.'},
   {id:'sal.st2',text:'Grill: on a sheet of oiled foil, skin down, lid closed, 8–10 min until 125–130°F in the middle. No flipping.'},
   {id:'sal.st3',text:'No grill: 400°F oven on a lined sheet, 12–14 min.'},
   {id:'sal.st4',text:'Squeeze the other half of the lemon over it.'}],
  staples:['oil','salt','pepper'],gear:[{item:'foil',n:1}]},

 thigh2:{night:'sat',name:'Grilled Lemon Chicken Thighs',short:'chicken thighs',tag:'Chicken',author:'Trip plan',video:'',cover:['lemon'],
  yield:{n:1,unit:'serving'},nutrition:{calories:560,proteinContent:62,carbohydrateContent:3,fatContent:32},
  ingredients:[
   {id:'th2.thighs',food:'thighs2',qty:1,unit:'lb',item:'Boneless skinless chicken thighs',say:'1 lb'},
   {id:'th2.lemon',food:'lemon',qty:0.5,unit:'ea',item:'Lemon juice',say:'½ lemon'},
   {id:'th2.garlic',food:'garlic',qty:10,item:'Garlic, minced',say:'2 cloves',prep:'Mince'},
   {id:'th2.oil',item:'Oil, salt, pepper',amount:'1 tbsp, ¾ tsp, a pinch'}],
  steps:[
   {id:'th2.st1',text:'Toss with the oil, lemon, garlic, salt and pepper when the groceries come (up to 3 hours).'},
   {id:'th2.st2',text:'Grill on medium-high, 5–6 min a side, to 175°F. Or cast iron, medium-high, same time.'},
   {id:'th2.st3',text:'Rest 5 min.'}],
  staples:['oil','salt','pepper']},

 potato:{night:'sat',name:'Crispy Roast Potatoes',short:'potatoes',tag:'Potatoes',author:'Trip plan',video:'',cover:['babypotato','garlic'],
  yield:{n:6,unit:'servings'},nutrition:{calories:190,proteinContent:4,carbohydrateContent:32,fatContent:5},
  ingredients:[
   {id:'pot.pot',food:'potato',qty:1361,item:'Petite potatoes, halved',say:'the 3 lb bag',prep:'Halve'},
   {id:'pot.garlic',food:'garlic',qty:20,item:'Garlic, smashed',say:'4 cloves',prep:'Smash'},
   {id:'pot.oil',item:'Oil, salt, pepper',amount:'3 tbsp, 1½ tsp, ½ tsp'}],
  steps:[
   {id:'pot.st1',text:'Oven 425°F. Halve the potatoes, toss with oil, salt, pepper and the garlic on 2 sheet pans, cut side down.'},
   {id:'pot.st2',text:'Roast 30–35 min without touching, until the cut sides are deep brown. Hold in a 200°F oven if the steaks run late.'}],
  staples:['oil','salt','pepper'],gear:[{item:'sheet pan',n:2}]},

 asparagus:{night:'sat',name:'Asparagus',short:'asparagus',tag:'Asparagus',author:'Trip plan',video:'',cover:['lemon'],
  yield:{n:6,unit:'servings'},nutrition:{calories:45,proteinContent:2,carbohydrateContent:4,fatContent:2.5},
  ingredients:[
   {id:'asp.asp',food:'asparagus',qty:940,item:'Asparagus, woody ends snapped off',say:'2 bunches',prep:'Snap',how:' off the woody ends'},
   {id:'asp.lemon',food:'lemon',qty:0.5,unit:'ea',item:'Lemon juice',say:'½ lemon'},
   {id:'asp.oil',item:'Oil, salt',amount:'1 tbsp, ½ tsp'}],
  steps:[
   {id:'asp.st1',text:'Toss with oil and salt. Grill crosswise on the grates 5–7 min, rolling once. Or roast at 425°F on a sheet pan 10–12 min (it can go in when the potatoes come out).'},
   {id:'asp.st2',text:'Squeeze the lemon over it.'}],
  staples:['oil','salt']},

 caesar:{night:'sat',name:'Caesar Salad',short:'Caesar',tag:'Caesar',author:'Trip plan',video:'',cover:[],
  yield:{n:6,unit:'servings'},nutrition:{calories:160,proteinContent:3,carbohydrateContent:9,fatContent:13},
  ingredients:[
   {id:'cae.kit',food:'caesar',qty:2,unit:'ea',item:'Caesar salad kits',say:'2 kits'}],
  steps:[
   {id:'cae.st1',text:'Dress and toss right before you sit down. Both kits in the biggest bowl in the house.'}],
  gear:[{item:'big salad bowl',n:1}]}
};

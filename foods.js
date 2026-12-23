/* FOOD CATALOG: one entry per thing you buy, keyed by a permanent id (also the shop checkmark id: shop.<key>).
   base: the unit recipes are counted in: 'g', 'ml' or 'ea'.
   sold: how the store prices it
     {by:'lb', price}                       priced by weight
     {by:'each', price, g, word}            priced per item; g = grams in one
     {by:'pack', price, size, word, show}   priced per pack; size in base units
   aisle here = which Clark's order it comes in (the Shop tab groups by it).
   Prices: Clark's Market Aspen, shop.clarksmarket.com, Dec 22, 2026. */
const O1='Order 1, arrives Sun Dec 27', O2='Order 2, for Sat Jan 2';
window.FOODS={
 /* ---- order 1 (placed Dec 22) ---- */
 skirt:{name:'Inside skirt steak',aisle:O1,base:'g',sold:{by:'lb',price:19.99},label:'Inside Skirt Steak'},
 thighs:{name:'Chicken thighs',aisle:O1,base:'g',sold:{by:'lb',price:6.99},label:'Boneless Skinless Chicken Thighs'},
 cod:{name:'Pacific cod',aisle:O1,base:'g',sold:{by:'lb',price:21.99},label:'Pacific Cod Fillet, Skinless, Pin Bone Out, MSC'},
 tortilla:{name:'Fajita tortillas',aisle:O1,base:'ea',sold:{by:'pack',price:4.29,size:1,word:'pack',show:'23 oz'},label:'Mission Super Soft Fajita Flour Tortillas (23 oz)'},
 sietebeef:{name:'Siete beef fajita seasoning',aisle:O1,base:'g',sold:{by:'pack',price:2.99,size:28,word:'packet',show:'1 oz'}},
 sietechx:{name:'Siete chicken fajita seasoning',aisle:O1,base:'g',sold:{by:'pack',price:2.99,size:28,word:'packet',show:'1 oz'}},
 pepper:{name:'Bell peppers',aisle:O1,base:'ea',sold:{by:'each',price:1.89,g:170,word:'pepper'},note:'2 red, 2 green, 2 yellow.'},
 onion:{name:'Yellow onions',aisle:O1,img:'onion',base:'ea',sold:{by:'each',price:0.88,g:400,word:'onion'},prep:'onions'},
 lime:{name:'Limes',aisle:O1,base:'ea',sold:{by:'each',price:0.69,g:65,word:'lime'},note:'15 are coming. The 6 not used here are for the mules.'},
 avocado:{name:'Hass avocados',aisle:O1,base:'ea',sold:{by:'each',price:2.50,g:200,word:'avocado'}},
 sourcream:{name:'Sour cream',aisle:O1,base:'g',sold:{by:'pack',price:3.39,size:397,word:'tub',show:'14 oz'},label:'Daisy Sour Cream'},
 cheese:{name:'Mexican shredded cheese',aisle:O1,base:'g',sold:{by:'pack',price:3.59,size:227,word:'bag',show:'8 oz'},label:'Cache Valley Four Cheese Mexican, thick cut'},
 salsa:{name:'Salsa (1 medium, 1 hot)',aisle:O1,base:'ea',sold:{by:'pack',price:7.19,size:1,word:'jar',show:'16 oz'},label:'Green Mountain Gringo'},
 cilantro:{name:'Cilantro',aisle:O1,base:'ea',sold:{by:'each',price:0.99,g:60,word:'bunch'}},
 chips:{name:'Tortilla chips',aisle:O1,base:'ea',sold:{by:'pack',price:5.79,size:1,word:'bag',show:'12 oz'},label:'Tostitos Original Restaurant Style'},
 butter:{name:'Salted butter',aisle:O1,base:'g',sold:{by:'pack',price:6.99,size:454,word:'box',show:'1 lb'},label:'Tillamook Sea Salted Extra Creamy',note:'Comes with the breakfast stuff; the steaks borrow 4 tbsp.'},

 /* ---- order 2 (not placed yet; place it around Dec 28 for a Sat Jan 2, 4–5 PM delivery) ---- */
 ribeye:{name:'Boneless ribeyes, ~1 lb each',aisle:O2,base:'ea',sold:{by:'pack',price:24.99,size:1,word:'steak',show:'1 lb'},label:'Certified Angus Beef Boneless Rib Eye Steak, 1.0 lb package'},
 salmon:{name:'Atlantic salmon fillet',aisle:O2,base:'g',sold:{by:'pack',price:21.09,size:454,word:'fillet',show:'16 oz'},label:'Ocean Beauty Seafoods Atlantic Salmon Fillet, 16 oz'},
 thighs2:{name:'Chicken thighs',aisle:O2,base:'g',sold:{by:'lb',price:6.99},label:'Boneless Skinless Chicken Thighs'},
 potato:{name:'Petite potatoes',aisle:O2,img:'babypotato',base:'g',sold:{by:'pack',price:5.49,size:1361,word:'bag',show:'3 lb'},ea:{g:35,word:'potato'},label:'Basket & Bushel Petite Medley Potatoes, 3 lb',prep:'potatoes'},
 asparagus:{name:'Asparagus',aisle:O2,base:'g',sold:{by:'each',price:5.19,g:470,word:'bunch'},label:'Asparagus, about 1 lb a bunch'},
 caesar:{name:'Caesar salad kits',aisle:O2,base:'ea',sold:{by:'pack',price:5.19,size:1,word:'kit',show:'11.3 oz'},label:'Dole Ultimate Caesar Salad Kit'},
 garlic:{name:'Garlic',aisle:O2,img:'garlic',base:'g',sold:{by:'pack',price:3.79,size:150,word:'pack',show:'3-head'},ea:{g:5,word:'clove'},label:'Spice World Organic Garlic, 3 ct',prep:'garlic'},
 lemon:{name:'Lemons',aisle:O2,img:'lemon',base:'ea',sold:{by:'each',price:0.99,g:100,word:'lemon'}}
};

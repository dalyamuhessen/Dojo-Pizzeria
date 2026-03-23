function pizzaOven(crust, sauce, cheeses, toppings) {
    var pizza = {};
    pizza.crust = crust;
    pizza.sauce = sauce;
    pizza.cheeses = cheeses;
    pizza.toppings = toppings;
    return pizza;
}
var pizza1 = pizzaOven("deep dish","traditional",["mozzarella"],["pepperoni", "sausage"]);
var pizza2 = pizzaOven("hand tossed","marinara",["mozzarella", "feta"],["mushrooms", "olives", "onions"]);
var pizza3 = pizzaOven("thin crust","pesto",["parmesan"],["spinach", "tomatoes"]);
var pizza4 = pizzaOven("stuffed crust", "bbq", ["cheddar"], ["chicken", "onions"]);
console.log("Pizza 1:", pizza1);
console.log("Pizza 2:", pizza2);
console.log("Pizza 3:", pizza3);
console.log("Pizza 4:", pizza4);

function randomPizza() {
    var crusts = ["deep dish", "hand tossed", "thin crust"];
    var sauces = ["traditional", "marinara", "pesto"];
    var cheeses = ["mozzarella", "feta", "cheddar"];
    var toppings = ["pepperoni", "mushrooms", "olives", "onions"];

    return pizzaOven(
        crusts[Math.floor(Math.random() * crusts.length)],
        sauces[Math.floor(Math.random() * sauces.length)],
        [cheeses[Math.floor(Math.random() * cheeses.length)]],
        [   toppings[Math.floor(Math.random() * toppings.length)],
          toppings[Math.floor(Math.random() * toppings.length)] ]
    );
}
console.log("Random Pizza:", randomPizza());










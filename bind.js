const person = {
  name: "John Doe",
};

function displayName(age, city, state) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
  console.log("State: ", state);
}

Function.prototype.customBind = function (context, ...args) {
  context = context ?? globalThis;
  const fnSymbol = Symbol("fn");
  context[fnSymbol] = this;
  return function (...args2) {
    context[fnSymbol](...args, ...args2);
  };
};

const show = displayName.bind(person, 24, "Pune");
show("MH");

const show1 = displayName.customBind(person, 26, "Banglore");
show1("KA");

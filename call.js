const person = {
  name: "John Doe",
};

function displayName(age, city) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
}

Function.prototype.customCall = function (context, ...args) {
  context = context ?? globalThis;

  const fnSymbol = Symbol("fn");
  context[fnSymbol] = this;

  const result = args ? context[fnSymbol](...args) : context[fnSymbol]();

  delete context[fnSymbol];

  return result;
};

displayName.call(person, 24, "Pune");
displayName.customCall(person, 26, "Mumbai");

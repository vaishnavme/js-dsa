const person = {
  name: "John Doe",
};

function displayName(age, city) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
}

Function.prototype.myApply = function (context, args) {
  context = context ?? globalThis;

  const fnSymbol = Symbol("fn");

  context[fnSymbol] = this;

  const result = context[fnSymbol](...args);

  delete context[fnSymbol];
  return result;
};

displayName.myApply(person, [25, "Pune"]);

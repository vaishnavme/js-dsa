const person = {
  name: "John Doe",
};

function displayName(age, city) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
}

// displayName.call(person, 25);

Function.prototype.myCall = function (context, ...args) {
  context = context ?? globalThis;

  const fn = Symbol("fn");

  context[fn] = this;

  const result = context[fn](...args);
  delete context[fn];

  return result;
};

displayName.myCall(person, 25, "Pune");

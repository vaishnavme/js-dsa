const person = {
  name: "John Doe",
};

function displayName(age, city, state) {
  console.log("Name: ", this.name);
  console.log("Age: ", age);
  console.log("City: ", city);
  console.log("State: ", state);
}

// const show = displayName.bind(person, 25, "Pune");
// show("MH");

Function.prototype.myBind = function (context, ...args1) {
  const fn = this;
  return function (...args2) {
    return fn.apply(context, [...args1, ...args2]);
  };
};

const show = displayName.myBind(person, 25, "Pune");
show("MH");
show("KT");

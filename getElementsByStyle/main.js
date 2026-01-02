const getComputedStyleValue = (property, styleValue) => {
  const div = document.createElement("div");
  div.style[property] = styleValue;

  const styles = window.getComputedStyle(document.body.appendChild(div));
  const computedValue = styles[property];

  document.body.removeChild(div);

  return computedValue;
};

const getElementByStyle = (rootElement, property, styleValue) => {
  const computedValue = getComputedStyleValue(property, styleValue);

  const result = [];

  const search = (element, property, styleValue) => {
    const elementComputedStyles = window.getComputedStyle(element);
    const elementMatchedStyle = elementComputedStyles[property];

    if (elementMatchedStyle === computedValue) {
      result.push(element);
    }

    for (const child of element.children) {
      search(child, property, styleValue);
    }
  };

  search(rootElement, property);

  return result;
};

const elements = getElementByStyle(
  document.getElementById("root"),
  "paddingTop",
  "10px"
);
console.log(elements);

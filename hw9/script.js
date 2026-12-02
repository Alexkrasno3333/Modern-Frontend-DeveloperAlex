const element = document.querySelector(".emoji");

const wrappers = element.querySelectorAll("div");

for (const wrapper of wrappers) {
  const span = wrapper.querySelector("span");

  const button = wrapper.querySelector("button");
  button.addEventListener("click", () => {
    span.innerText = Number(span.innerText) + 1;
  });
}

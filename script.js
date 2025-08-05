const text = document.getElementById("hello-text");

const colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
let index = 0;

setInterval(() => {
  text.style.color = colors[index];
  index = (index + 1) % colors.length;
}, 1000); // changes every second

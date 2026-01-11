let listItem = document.getElementById("addItem");
let button = document.getElementById("addNew");
let list = document.getElementById("sList");

function addOne() {
  let inputValue = listItem.value;
  console.log(inputValue);
  //let item = document.getElementById("item");
  //item.innerHTML = inputValue; //this worked but replaced the first list item each time the button was clicked
  let el = document.createElement("li");
  el.innerText = inputValue;
  document.body.appendChild(el); //figure out how to specifically add to the list and not the body
}
button.addEventListener("click", addOne());
//got it to work without replacing but now it's adding to the overall body and not continuing the ordered list

let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
let element = document.getElementById("container1").lastElementChild;
document.getElementById("container2").appendChild(element);

//  2- Remove item 4
// YOUR CODE !!
element = document.getElementById("container2").firstElementChild;
element.remove();

// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
newElement = document.querySelector("container3");
newElement = document.createElement("div");
newElement.textContent = "10";
newElement.classList.add("item");
container3.appendChild(newElement);

//  4- Set all items located in a blue container to red
// YOUR CODE !!
document.getElementById("container1").style.color = "red";
document.getElementById("container3").style.color = "red";

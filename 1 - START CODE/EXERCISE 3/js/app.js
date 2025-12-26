const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const color = randomColor();
  
  // Create card element
  const card = document.createElement('p');
  card.className = "card";
  card.style.backgroundColor = color;
   
  // 2 - Set card text
  const cardBody = document.createElement('p');
  cardBody.className = "card-body";
  cardBody.textContent = "Hello";
  card.appendChild(cardBody);
  
  // 3 - Set card footer
  const cardFooter = document.createElement("div");
  cardFooter.className = "card-footer";
  card.appendChild(cardFooter);
   
  //  4 - Manage footer button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Remove";
  deleteBtn.className = "btn-delete";
  deleteBtn.addEventListener('click', function() {
    card.remove();
  });
  cardFooter.appendChild(deleteBtn);
   
  // 5 - Add card to containers
  const container = document.querySelector('.container');
  container.appendChild(card);
}

//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);
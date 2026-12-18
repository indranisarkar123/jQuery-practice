function addUserCardToDOM(user) {

  // const cardContainer = document.getElementById("card-container");

  const $cardContainer = $("#card-container");

  // cardContainer.innerHTML +=

  $cardContainer.append(

    `

      <!-- Card 1 -->

      <div class="card">

        <div class="left-info first" style="background-color: ${user.color}">

          <p id="user-level">Level ${user.level}</p>

          <img

            src="${user.imageURL}"

            alt="${user.name}"

          />

          <p id="user-point-${user.name}" class="user-point" data-name="${user.name}">${user.points} points</p>

          <div class="flex-wrap">

            <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>

            <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>

          </div>

        </div>

        <div class="right-info">

          <header>

            <h1>${user.name}</h1>

          </header>

          <p id="user-description">

            ${user.description}

          </p>

          <div class="linkedin-link">

            <a href="${user.linkedInURL}" target="_blank">

              <i class="fa fa-linkedin-square"></i>

            </a>

          </div>

        </div>

      </div>

  `,

  );

}





// clear container and render all users

function renderUsersToDOM(userList) {

  // clear first so re-rendering after won't duplicate cards

  // document.getElementById("card-container").innerHTML = "";

  $("#card-container").empty();



  for (const user of userList) {

    addUserCardToDOM(user);

  }

  //   option 2

  //   userList.forEach((user) => addUserCardToDOM(user));

}



renderUsersToDOM(allUsers);



// increment and decrement functions

function incrementPoints(name) {

  const user = allUsers.find((user) => user.name === name);

  user.points += 1;

  // document.getElementById(`user-point-${user.name}`).textContent =

  // `${user.points} points`;

  // $(`#user-point-${user.name}`).text(`${user.points} points`) // this works

  $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`); // this works when data-name is included in the

}



function decrementPoints(name) {

  const user = allUsers.find((user) => user.name === name);

  user.points -= 1;

  // document.getElementById(`user-point-${user.name}`).textContent =

  //   `${user.points} points`;

  // $(`#user-point-${user.name}`).text(`${user.points} points`);

  // $(`#user-point-${user.name}`).text(`${user.points} points`) // this works

  $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`); // this works when data-name is included in the

}



function sortUsers() {

  // const property = document.getElementById("sortBy").value;

  const $property = $("#sortBy").val();

  allUsers.sort((a, b) => {

    // bigger one goes to back

    // if (a[property] > b[property]) return 1;

    if (a[$property] > b[$property]) return 1;

    // not moving it stays in front

    // if (a[property] < b[property]) return -1;

    if (a[$property] < b[$property]) return -1;

    // when they are same remain in same position

    return 0;

  });

  renderUsersToDOM(allUsers);

}
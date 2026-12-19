
class User {
    constructor(level, imageURL, points, name, description, color, linkedInURL) {
        this._level = level;
        this._imageURL = imageURL;
        this._points = points;
        this._name = name;
        this._description = description;
        this._color = color
        this._linkedInURL = linkedInURL;
    }
}

const eliza = new User(
    22,
    "https://cdn-icons-png.flaticon.com/512/6997/6997668.png",
    13232,
    "Eliza Pradhan",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "rgb(249, 151, 4)",
    "https://www.linkedin.com"
)

const shahnaz = new User(
    20,
    "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
    11232,
    "Shahnaz Hamid",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "rgb(83, 55, 12)",
    "https://www.linkedin.com"
)
const annie = new User(
    24,
    "https://cdn-icons-png.flaticon.com/512/11498/11498793.png",
    13232,
    "Simin He",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "rgb(97, 41, 216)",
    "https://www.linkedin.com"
)

const zakia = new User(
    26,
    "https://cdn-icons-png.flaticon.com/512/6997/6997551.png",
    11987,
    "Zakia Arif",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "rgb(168, 65, 145)",
    "https://www.linkedin.com"
)

const allUser = [];
allUser.push(eliza);
allUser.push(zakia);
allUser.push(annie);
allUser.push(shahnaz);

console.log(allUser);

function addUserCardToDom(user) {
    // const cardContainer = document.getElementById("card-container")
    const $cardContainer = $("#card-container");

    // cardContainer.innerHTML += `
    $cardContainer.append(
    `
        <div class ="card">
            <div class="left-info" style="background-color: ${user._color};">
                <p id="user-level">Level ${user._level}</p>
                <img src="${user._imageURL}" alt="${user._name}">
                <p id="user-point-${user._name}" class = "user-point" data-name="${user._name}">${user._points} points</p>
                <div class="flex-wrap">
                    <button class = "plus-minus-button" onclick = "decrementPoints('${user._name}')">-</button>
                    <button class = "plus-minus-button" onclick = "incrementPoints('${user._name}')">+</button>
                </div>
            </div>
            <div class="right-info">
                <header>
                    <h1>${user._name}</h1>
                </header>
                <p id="user-description">
                    ${user._description}
                </p>
                <div class="linkedin-link">
                    <a href="${user._linkedInURL}" target="_blank">
                        <i class="fa fa-linkedin-square"></i>
                    </a>
                </div>
            </div>
        </div>
    `)
}

// clear container and render all users
function renderUsersToDom(userList) {
    //clear container and render all users
    //document.getElementById("card-container").innerHTML = ""
    $("#card-container").empty();
    

    // user of userlist because we want value. user in userList will give us index

    for(const user of userList){
        addUserCardToDom(user);
    }
    // option 2
    // userList.forEach(user) => addUserCardToDom(user)
}

renderUsersToDom(allUser);

// increment and decrement functions

function incrementPoints(name) {
    const user = allUser.find((user) => user._name === name);
    user._points +=1;
    //document.getElementById(`user-point-${user._name}`).textContent = `${user._points} points`
    //$(`#user-point-${user._name}`).text(`${user._points} points`)
    //$(`#user-point-${user._name}`).text(`${user._points} points`);
     $(`.user-point[data-name="${user._name}"]`).text(`${user._points} points`);

}

function decrementPoints(name) {
    const user = allUser.find((user) => user._name === name);
    user._points -=1;
    //document.getElementById(`user-point-${user._name}`).textContent = `${user._points} points`
    $(`.user-point[data-name="${user._name}"]`).text(`${user._points} points`);
}

// do plus minus button styling

function sortUsers(){
    //const property = document.getElementById("sortBy").value;
    
    //console.log(property);
    const $property = $("#sortBy").val();
    allUser.sort((a,b) => {
        if (a[$property] > b[$property]) return 1; //change property to $property everyehere
        if (a[$property] < b[$property]) return -1;
        return 0
    });
    console.log(allUser);

    renderUsersToDom(allUser);
}
// Object in the jscript
/*

const object={
    property: "Value",
    otherproperty: 77,
    "Ob property": function(){
        console.log("Hello")
    }
};

// Dot notation to get the value

console.log(object["property"]);
console.log(object.property);

//Bracket notation

object["Ob property"]();

*/
//Usage of object in the jscript
//Example in the tic tac toe game
/*
const playerone = {
    name: "Dendup",
    marker: "O"
};
const playertwo = {
    name: "Tshering",
    marker: "X"
};
console.log(playerone.name)

//Function in the javascript
function playername(player){
    console.log(player.name)
}
playername(playertwo)
*/

//Constructor in the jscript

function player(name,marker){
    this.name = name;
    this.marker = marker;
}

player1 = new player("dendup","X");
console.log(player1.marker);
console.log(Object.getPrototypeOf(player1)==player.prototype)



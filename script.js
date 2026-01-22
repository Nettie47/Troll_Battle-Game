/* JavaScript Battle Game Project 

window.alert("Get Ready!");*/

// add an event handler to the button element

document.getElementById("button").onclick = startBattle;

//Definition of the startBattle() function which begins the game
function startBattle() {
// Clear out any old messages in the document from previous games
	document.getElementById("victory").textContent = "";
	document.getElementById("defeat").textContent = "";

// First prompt for the user input stored in a variable
	let action = window.prompt("You're walking through the forest and a troll suddenly appears!\n\nDo you FIGHT the troll?\n\nDo you RUN from the troll?\n\nWill you BRIBE the troll?\n\nPlease enter your response below:").toUpperCase();
// Logic to handle the player's choice of action
	if(action ==="FIGHT") {
		fightBattle();
	} else if(action === "RUN") {
		runBattle();
	} else if(action === "BRIBE"){
		bribeBattle();
	} else {
		window.alert("You entered: " + action + ". That is NOT a valid choice! Please try again!");
		startBattle();
}// End of logic structure
	
} // end of startBattle()

// Definition of the fightBattle() function
function fightBattle() {
// Start by collecting some user reponses
	let skill = window.prompt("Are you a skilled fighter?(YES or NO)").toUpperCase();
	let strong = window.prompt("Do you think you are stronger than a troll? (YES or NO)").toUpperCase();
// Logic that analyzes the responses and creates outcomes.
	if(skill === "YES" || strong === "YES") {
		document.getElementById("victory").innerHTML = "Greater strenght or skill has won the day!<br/>You have survived!";
		document.getElementById("win").play();
		document.getElementById("button").textContent = "Try Again";
	} else {
		document.getElementById("defeat").innerHTML = "You aren't skilled or strong?<br/>You have been defeated!";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again";
	} 
} // end of fightBattle()

// definition of the runBattle() function
function runBattle() {
// Start by collecting a user responses
	let fast = window.prompt("Are you fast? (YES or NO)").toUpperCase();
// logic that analyzes the response and creates outcomes
	if(fast === "YES") {
		document.getElementById("victory").innerHTML = "Your speed has saved you!<br/>But, can you live with your cowardice?";
		document.getElementById("win").play();
		document.getElementById("button").textContent = "Try Again";
	} else {
		document.getElementById("defeat").innerHTML = "Slower than a troll!<br/>You are flatten!";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again";
	}

} // End of runBattle()

// definition of the bribeBattle() function
function bribeBattle() {
// Start by collecting a user responses
	let money = window.prompt("You have to pay the Troll-Toll\nDo you have any money?(YES or NO)").toUpperCase();
// Check the money response for YES / NO
	if(money === "YES") {
// User said YES they have money, now ask the amount
	let amount = window.prompt("How much MONEY do you have?\nPLEASE ENTER A NUMERIC VALUE!");
// Nested If statement to check that amount
	if(amount > 65) {
// User has the correct amount of money
		document.getElementById("victory").innerHTML = "Great Job! the troll is happy!<br/>You may pass!";
		document.getElementById("win").play();
		document.getElementById("button").textContent = "Try Again?";
	} else {
// User had money but not enough
		document.getElementById("defeat").innerHTML = "The Troll needs more than that!<br/>Your fate is sealed!";
	}
	} else {
// User said the have NO money
		document.getElementById("defeat").innerHTML = "What were you planning to bribe with?<br/>You have lost!";
		document.getElementById("lose").play();
		document.getElementById("button").textContent = "Try Again";
	}

} // End of bribeBattle()

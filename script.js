let topicInput = prompt('Welcome to the Quiz Game! Choose a topic:\n1. strings\n2. variable\n3. math');
let topic = Number(topicInput);

let question;
let answer;

switch (topic) {
    case 1:
        question = "What is the length of the string 'JS'?";
        answer = prompt(question);
        if (Number(answer) === 2) {
            console.log("Correct!");
        } else {
            console.log("Wrong answer!");
        }
        break;

    case 2:
        question = "Which keyword is used to declare a constant variable?";
        answer = prompt(question).toLowerCase();
        if (answer === "const") {
            console.log("Correct!");
        } else {
            console.log("Wrong answer!");
        }
        break;

    case 3:
        question = "What is 5 * 5?";
        answer = prompt(question);
        if (Number(answer) === 25) {
            console.log("Correct!");
        } else {
            console.log("Wrong answer!");
        }
        break;

    default:
        console.log("Invalid topic chosen!");
        break;
}
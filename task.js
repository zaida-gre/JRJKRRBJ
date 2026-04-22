
const menu = `TASK MANAGER


What would you like to do (Please enter one of the options below):
"TASKS" - Display All Tasks
"NEW" - Add A New Task
"REMOVE" - Remove A Task
"CLOSE" - Close The Task Manager
`;

const tasks = [
  `Charge MacBook`,
  `Master JavaScript`
];

let showTasks = ``;

let newTask;

let num;

let removed;

let userInput = prompt(menu).toUpperCase();
console.log(userInput);

while (userInput !== `CLOSE`) {


  if (userInput === 'TASKS') {
    showTasks = "YOUR TASK: \n\n";
    for (let i = 0; i < tasks.length; i++) {
        showTasks += (i+1) + "." + tasks[i]+ "\n";
    }
    alert(showTasks);
 } 
 else if (userInput === 'NEW') {
    newTask = prompt ("Enter a new task:");
    tasks.push(newTask);

    alert(`Task "${newTask}" added.`);
 }
else if (userInput === 'REMOVE') {
    showTasks="Select a task to remove:\n\n";
    for(let i = 0; i < tasks.length; i++) {
        showTasks += (i+1)+ "."+tasks[i] +"\n";
    }
    num = parseInt(prompt(showTasks));
    removed=tasks.splice(num - 1,1);
    alert(`Task "${removed}" removed.`);
}
else {
    alert("Invalid option. Please try again");
}
userInput=prompt(menu).toUpperCase();
}

alert(`Thank you for using the Task Manager`);



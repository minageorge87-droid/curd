var tasks = [];

function add() {
    var task = document.getElementById("task").value;
    tasks.push("task")
    document.getElementById("task").value = "";
    view();

}


function view() {

    var text = "";
    var count = tasks.length;
    for (var i = 0; i < count; i++) {
        text += "<li>" = +tasks[i] + "</li>";

    }

    document.getElementById("result").innerHTML = text;




}
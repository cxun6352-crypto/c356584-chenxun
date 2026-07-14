
const chatbox = document.getElementById("chatbox");

function addBot(message){
    chatbox.innerHTML += `<div class="bot">${message}</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;
}

function addUser(message){
    chatbox.innerHTML += `<div class="user">${message}</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;
}

function skipClass(){
    document.getElementById("result").innerHTML =
    "❌ You skipped class. Your attendance dropped and your grades may be affected.";
}

function attendClass(){
    document.getElementById("result").innerHTML =
    "🎓 Great choice! You attended class and are one step closer to graduation.";
}

function sendMessage(){

    const input=document.getElementById("userInput");

    const message=input.value.trim().toLowerCase();

    if(message==="") return;

    addUser(input.value);

    input.value="";

    let reply="Sorry, I don't understand that question.";

    if(message.includes("hello")||message.includes("hi"))
        reply="Hello! Welcome to Student Success Hub.";

    else if(message.includes("what can you do"))
        reply="I can answer questions about attendance, exams, assignments and graduation.";

    else if(message.includes("skip class"))
        reply="Skipping class regularly may lead to poor grades and even failing the course.";

    else if(message.includes("attendance"))
        reply="Good attendance improves your understanding and increases your chance of success.";

    else if(message.includes("study"))
        reply="Study a little every day instead of cramming before exams.";

    else if(message.includes("assignment"))
        reply="Start your assignment early and don't wait until the deadline.";

    else if(message.includes("exam"))
        reply="Review your notes, practise questions and sleep well before the exam.";

    else if(message.includes("fail"))
        reply="Don't give up. Learn from your mistakes and ask your lecturer for feedback.";

    else if(message.includes("graduate"))
        reply="Attend classes, submit all assessments and stay motivated.";

    else if(message.includes("motivation"))
        reply="Set small goals and reward yourself after completing each task.";

    else if(message.includes("stress"))
        reply="Take regular breaks and don't be afraid to ask for help.";

    else if(message.includes("time"))
        reply="Create a weekly study timetable and follow it consistently.";

    else if(message.includes("late"))
        reply="Being late occasionally happens, but try to arrive before class starts.";

    else if(message.includes("lecture"))
        reply="Lectures explain important concepts that may appear in exams.";

    else if(message.includes("tutorial"))
        reply="Tutorials help you practise what you learned during lectures.";    else if(message.includes("homework"))
        reply="Complete your homework on time so you don't fall behind.";

    else if(message.includes("revision"))
        reply="Review a little every day instead of studying everything at once.";

    else if(message.includes("procrastination"))
        reply="Break large tasks into smaller ones and start with the easiest part.";

    else if(message.includes("teacher"))
        reply="Your teachers can give you advice if you're having difficulties.";

    else if(message.includes("lecturer"))
        reply="Speak to your lecturer during consultation hours if you need help.";

    else if(message.includes("friend"))
        reply="Studying with friends can help you stay motivated.";

    else if(message.includes("notes"))
        reply="Review your lecture notes every week to remember important concepts.";

    else if(message.includes("pass"))
        reply="Attend classes, study consistently and complete all assessments.";

    else if(message.includes("success"))
        reply="Success comes from good habits and consistent effort.";

    else if(message.includes("goal"))
        reply="Set realistic goals and work towards them step by step.";

    else if(message.includes("college"))
        reply="College is a place to learn new skills and prepare for your future.";

    else if(message.includes("university"))
        reply="University is a great opportunity to develop your knowledge and career.";

    else if(message.includes("goodbye") || message.includes("bye"))
        reply="Goodbye! Good luck with your studies.";

    else if(message.includes("thanks") || message.includes("thank you"))
        reply="You're welcome! Keep working hard.";

    else if(message.includes("help"))
        reply="You can ask me about attendance, exams, assignments, studying or graduation.";

    addBot(reply);

}

document.getElementById("userInput").addEventListener("keypress", function(event){

    if(event.key==="Enter"){
        sendMessage();
    }

});
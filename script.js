function showTool(toolId){

document.querySelectorAll('.tool').forEach(tool=>{
tool.classList.remove('active');
});

document.getElementById(toolId).classList.add('active');
}


function generateEmail(){

let recipient =
document.getElementById("recipient").value;

let purpose =
document.getElementById("emailPurpose").value;

let email = `
Subject: ${purpose}

Dear ${recipient || "Sir/Madam"},

I hope you are doing well.

I am writing regarding ${purpose}.

Please let me know if any further information is required.

Thank you for your time and consideration.

Kind regards,
Your Name
`;

document.getElementById("emailOutput").innerText = email;
}


function summarizeMeeting(){

let text =
document.getElementById("meetingText").value;

let summary = `
Meeting Summary

Key Discussion:
${text.substring(0,150)}...

Action Items:
• Follow up on outstanding tasks
• Assign responsibilities
• Schedule next review meeting
`;

document.getElementById("summaryOutput").innerText =
summary;
}


function generateTasks(){

let goal =
document.getElementById("taskGoal").value;

let plan = `
Task Plan for:
${goal}

Monday
• Research topic

Tuesday
• Create draft

Wednesday
• Continue implementation

Thursday
• Testing

Friday
• Final review

Saturday
• Improvement

Sunday
• Submit project
`;

document.getElementById("taskOutput").innerText =
plan;
}


function generateResearch(){

let topic =
document.getElementById("researchTopic").value;

let research = `
Research Topic:
${topic}

Overview:
${topic} is an important area that can improve
business efficiency and productivity.

Benefits:
• Increased efficiency
• Reduced costs
• Better decision making
• Improved customer experience

Challenges:
• Data privacy concerns
• Implementation costs
• Skills requirements

Recommendations:
• Start with pilot projects
• Train employees
• Use responsible AI practices
`;

document.getElementById("researchOutput").innerText =
research;
}


function askBot(){

let input =
document.getElementById("userQuestion");

let question = input.value;

if(question.trim()==="") return;

let chatBox =
document.getElementById("chatBox");

chatBox.innerHTML +=
`<div class='user'><b>You:</b> ${question}</div>`;

let response = getResponse(question);

chatBox.innerHTML +=
`<div class='bot'><b>IDEAL-AI:</b> ${response}</div>`;

input.value="";

chatBox.scrollTop = chatBox.scrollHeight;
}


function getResponse(question){

question = question.toLowerCase();

if(question.includes("email")){
return "I can help you generate professional workplace emails.";
}

if(question.includes("meeting")){
return "I can summarize meeting transcripts and identify action items.";
}

if(question.includes("task")){
return "I can help create daily, weekly or monthly task plans.";
}

if(question.includes("research")){
return "I can perform research and summarize key findings.";
}

return "I'm IDEAL-AI Assistant. Ask me about tasks, meetings, emails or research.";
}

const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Display Messages
function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender + "-message");

    const textDiv = document.createElement("div");

    textDiv.classList.add("message-text");
    textDiv.textContent = message;

    if (sender === "bot") {

        const avatar = document.createElement("div");

        avatar.classList.add("avatar");
        avatar.textContent = "🤖";

        messageDiv.appendChild(avatar);
    }

    messageDiv.appendChild(textDiv);

    chatBody.appendChild(messageDiv);

    chatBody.scrollTop = chatBody.scrollHeight;
}

// SmartBot Reply System

function getBotReply(message) {

    message = message.toLowerCase().trim();

    // Creator Information
    if (
        message.includes("who created you") ||
        message.includes("who made you") ||
        message.includes("created by") ||
        message.includes("hammad")
    ) {
        return "I was created by Hammad using HTML, CSS and JavaScript. It is an educational chatbot project created to make learning technology and programming easier and more interactive.";
    }

    // SmartBot Introduction
    if (
        message.includes("your name") ||
        message.includes("who are you") ||
        message.includes("about you")
    ) {
        return "Hello! My name is SmartBot. I am your educational chat assistant.";
    }
    else if (
        message === "hello" ||
        message === "hi" ||
        message === "hey"
    ) {
        return "Hello! Welcome to SmartBot. How can I help you today? 😊";
    }
    else if (message.includes("how are you")) {
        return "I am doing great! Thank you for asking. How can I help you?";
    }

    // CIT
    else if (
        message.includes("cit") ||
        message.includes("certificate in information technology")
    ) {
        return "CIT stands for Certificate in Information Technology. It is a basic IT qualification that introduces students to computers, operating systems, Microsoft Office, internet usage and digital skills. The exact syllabus depends on the institute.";
    }

    // Programming
    else if (message.includes("programming")) {
        return "Programming is the process of writing instructions for a computer to perform specific tasks. Developers use programming languages like JavaScript, Python, Java and C++ to create websites, applications and software.";
    }

    // Difference Between HTML, CSS and JavaScript
    else if (
        message.includes("difference between html") ||
        message.includes("html css javascript")
    ) {
        return "HTML creates the structure of a website, CSS makes the website beautiful with colors and designs, and JavaScript adds functionality and interactivity.";
    }
    // HTML
    else if (message.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create the structure of websites. HTML helps us add headings, paragraphs, images, links, tables and buttons to web pages.";
    }
    // CSS
    else if (
        message.includes("css") ||
        message.includes("cascading style")
    ) {
        return "CSS stands for Cascading Style Sheets. It is used to style websites by adding colors, fonts, backgrounds, spacing, layouts, transitions and animations. CSS makes websites attractive and responsive.";
    }
    // JavaScript
    else if (
        message.includes("javascript") ||
        message.includes("java script")
    ) {
        return "JavaScript is a programming language used to make websites interactive. It helps developers create buttons, forms, animations, calculations, chatbot replies and dynamic content.";
    }
    // Git and GitHub Comparison 
    else if (
        message.includes("git and github") ||
        message.includes("difference between git and github")
    ) {
        return "Git is a version control system used to track code changes on your computer. GitHub is an online platform where developers host, manage and share their Git repositories. Git helps manage code versions, while GitHub helps collaborate online.";
    }
    // Git
    else if (
        message === "git" ||
        message.includes("what is git")
    ) {
        return "Git is a version control system. It helps developers track code changes, save different versions and manage their projects. Important Git commands include git init, git add, git commit, git push and git pull.";
    }
    // GitHub
    else if (
        message.includes("github") ||
        message.includes("git hub")
    ) {
        return "GitHub is an online platform where developers store, manage and share their code repositories. It also helps developers collaborate on projects and showcase their work.";
    }

    // Tailwind CSS 
    else if (
        message.includes("tailwind") ||
        message.includes("telwind")
    ) {
        return "Tailwind CSS is a utility-first CSS framework. It allows developers to design websites using small utility classes directly in HTML. It provides flexibility and makes custom website designing easier.";
    }
    // Bootstrap
    else if (message.includes("bootstrap")) {
        return "Bootstrap is a front-end CSS framework. It provides ready-made components like buttons, cards, navigation bars, forms and responsive grid layouts. It helps developers build websites faster.";
    }

    // Netlify
    else if (message.includes("netlify")) {
        return "Netlify is a web hosting and deployment platform. Developers use it to publish websites online. You can deploy an HTML, CSS and JavaScript project by uploading your project folder. Netlify provides a live website URL.";
    }

    // LinkedIn
    else if (
        message.includes("linkedin") ||
        message.includes("linkdin")
    ) {
        return "LinkedIn is a professional networking platform. People use it to create professional profiles, connect with professionals, share achievements, learn about careers and explore job opportunities.";
    }

    // Instructor Information
    else if (
        message.includes("instructor") ||
        message.includes("teacher") ||
        message.includes("adil") ||
        message.includes("who is adil")
    ) {
        return "Adil Ahmed Shekhani is a dedicated teacher who teaches CIT and Programming Foundation. He guides students in learning computer skills, programming and technology. He helps students improve their knowledge and practical skills.";
    }

    // Bano Qabil
    else if (
        message.includes("bano qabil") ||
        message.includes("banoqabil")
    ) {
        return "Bano Qabil is a free IT training initiative by Alkhidmat Foundation Pakistan. It provides courses in Web Development, Graphic Designing, Digital Marketing and other technology fields. It helps students develop digital skills and prepare for future opportunities. Courses and admissions may vary by batch. Visit: https://banoqabil.pk/";

    }

    //  Help
    else if (message.includes("help")) {
        return "I can help you learn about CIT, Programming, HTML, CSS, JavaScript, Git, GitHub, Bootstrap, Tailwind CSS, LinkedIn, Netlify and Bano Qabil. Ask me any question!";
    }

    // Time
    else if (message.includes("time")) {
        return "Current time is " + new Date().toLocaleTimeString();
    }
    // Date
    else if (message.includes("date")) {
        return "Today's date is " + new Date().toLocaleDateString();
    }

    // Thank You
    else if (
        message.includes("thank") ||
        message.includes("thanks")
    ) {
        return "You're welcome! I am always ready to help you. 😊";
    }
    // Goodbye
    else if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {
        return "Goodbye! Thank you for using SmartBot. Have a wonderful day! 👋";
    }

    // Default Reply
    else {
        return "Sorry, I don't understand your question. Please ask me about HTML, CSS, JavaScript, Git, GitHub, Bootstrap, Tailwind CSS, LinkedIn, Netlify or Bano Qabil.";
    }

}

// Send Message Function
function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Show User Message
    addMessage(message, "user");

    // Clear Input
    userInput.value = "";

    // Get Bot Reply
    setTimeout(function () {

        const reply = getBotReply(message);

        addMessage(reply, "bot");

    }, 500);

}

// Send Button
sendBtn.addEventListener("click", sendMessage);

// Enter Key
userInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

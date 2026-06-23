function generatePath(){

let course =
document.getElementById("course").value;

let result =
document.getElementById("result");

if(course==="web"){

result.innerHTML=`

<h2>🌐 Web Development Roadmap</h2>

<div class="roadmap">

<div>1️⃣ HTML (1 Week)<br>
<small>
HTML Basics, Forms, Semantic Tags, Accessibility Basics
</small>
</div>

<div>2️⃣ CSS (2 Weeks)<br>
<small>
Selectors, Flexbox, Grid, Responsive Design, Animations
</small>
</div>

<div>3️⃣ JavaScript (3-4 Weeks)<br>
<small>
Variables, Functions, Arrays & Objects, DOM, Events, ES6+, Async/Await, Fetch API
</small>
</div>

<div>4️⃣ Git & GitHub (3 Days)<br>
<small>
Git Basics, Commit, Branch, Push/Pull, Repositories
</small>
</div>

<div>5️⃣ React (3 Weeks)<br>
<small>
Components, Props, State, Hooks, Routing
</small>
</div>

<div>6️⃣ Backend (3 Weeks)<br>
<small>
Node.js, Express.js, REST APIs, Authentication
</small>
</div>

<div>7️⃣ MongoDB (1 Week)<br>
<small>
CRUD Operations, Collections, Queries
</small>
</div>

<div>8️⃣ Deployment (3 Days)<br>
<small>
GitHub Pages, Vercel, Netlify
</small>
</div>

</div>

<h3>🚀 Projects</h3>

<div class="roadmap">

<div>💼 Portfolio Website</div>

<div>🧮 Calculator App</div>

<div>✅ To-Do App</div>

<div>🌦 Weather App (API)</div>

<div>🎬 Movie Search App (API)</div>

<div>📝 Full Stack Blog Website</div>

<div>🗺 Learning Path Generator</div>

<div>💼 Job Portal</div>

</div>

<h3>🎯 Internship Checklist</h3>

<div class="roadmap">

<div>✅ HTML, CSS, JavaScript</div>

<div>✅ React</div>

<div>✅ Node.js + Express</div>

<div>✅ MongoDB</div>

<div>✅ GitHub Profile</div>

<div>✅ Portfolio Website</div>

<div>✅ 3-5 Deployed Projects</div>

<div>✅ Resume with Portfolio Link</div>

</div>

`;

}

else if(course==="cyber"){

result.innerHTML=`

<h2>🛡️ Cyber Security Roadmap</h2>

<p><strong>⏱ Estimated Duration:</strong> 4 - 6 Months</p>

<div class="roadmap">

<label>
<input type="checkbox" onchange="updateProgress()">
🌐 Networking
</label>

<ul>
<li>TCP/IP</li>
<li>DNS</li>
<li>HTTP</li>
<li>OSI Model</li>
</ul>

<p><strong>📚 Sources:</strong></p>
<ul>
<li>Cisco Skills For All</li>
<li>Professor Messer</li>
</ul>

<hr>

<label>
<input type="checkbox" onchange="updateProgress()">
🐧 Linux
</label>

<ul>
<li>Commands</li>
<li>Permissions</li>
<li>Bash Scripting</li>
</ul>

<p><strong>📚 Sources:</strong></p>
<ul>
<li>Linux Journey</li>
<li>OverTheWire</li>
</ul>

<hr>

<label>
<input type="checkbox" onchange="updateProgress()">
🔒 Security Fundamentals
</label>

<ul>
<li>CIA Triad</li>
<li>Encryption</li>
<li>Hashing</li>
</ul>

<p><strong>📚 Sources:</strong></p>
<ul>
<li>TryHackMe Pre-Security</li>
</ul>

<hr>

<label>
<input type="checkbox" onchange="updateProgress()">
🎯 Ethical Hacking
</label>

<ul>
<li>Reconnaissance</li>
<li>Scanning</li>
<li>Enumeration</li>
</ul>

<p><strong>📚 Sources:</strong></p>
<ul>
<li>TryHackMe</li>
<li>Hack The Box</li>
</ul>

<hr>

<label>
<input type="checkbox" onchange="updateProgress()">
🌍 Web Security
</label>

<ul>
<li>OWASP Top 10</li>
</ul>

<p><strong>📚 Sources:</strong></p>
<ul>
<li>PortSwigger Academy</li>
</ul>

<hr>

<h3>🚀 Projects</h3>

<ul>
<li>Port Scanner</li>
<li>Vulnerability Scanner</li>
<li>Security Audit Report</li>
</ul>

<h3>🎯 Internship Checklist</h3>

<ul>
<li>✅ Networking</li>
<li>✅ Linux</li>
<li>✅ OWASP Top 10</li>
<li>✅ TryHackMe</li>
<li>✅ GitHub Projects</li>
</ul>

</div>

`;

}

else if(course==="ai"){

result.innerHTML=`

<h2>🤖 AI Roadmap</h2>

<div class="roadmap">

<div>
<h3>1️⃣ Python</h3>
<ul>
<li>Basics</li>
<li>OOP</li>
</ul>

<p><b>📚 Sources:</b></p>
<ul>
<li>Python Docs</li>
<li>freeCodeCamp</li>
</ul>
</div>

<div>
<h3>2️⃣ Math</h3>
<ul>
<li>Statistics</li>
<li>Probability</li>
<li>Linear Algebra</li>
</ul>

<p><b>📚 Sources:</b></p>
<ul>
<li>Khan Academy</li>
</ul>
</div>

<div>
<h3>3️⃣ Machine Learning</h3>
<ul>
<li>Regression</li>
<li>Classification</li>
<li>Clustering</li>
</ul>

<p><b>📚 Sources:</b></p>
<ul>
<li>Andrew Ng ML Course</li>
</ul>
</div>

<div>
<h3>4️⃣ Deep Learning</h3>
<ul>
<li>Neural Networks</li>
<li>CNN</li>
<li>RNN</li>
</ul>

<p><b>📚 Sources:</b></p>
<ul>
<li>DeepLearning.AI</li>
</ul>
</div>

<div>
<h3>5️⃣ LLMs & GenAI</h3>
<ul>
<li>Transformers</li>
<li>Prompt Engineering</li>
<li>RAG</li>
</ul>

<p><b>📚 Sources:</b></p>
<ul>
<li>Hugging Face</li>
</ul>
</div>

<div>
<h3>🚀 Projects</h3>
<ul>
<li>Chatbot</li>
<li>Image Classifier</li>
<li>Recommendation System</li>
</ul>
</div>

<div>
<h3>🎯 Internship Checklist</h3>
<ul>
<li>✅ Python</li>
<li>✅ ML</li>
<li>✅ Deep Learning</li>
<li>✅ GenAI Project</li>
<li>✅ GitHub</li>
</ul>
</div>

<div>
<h3>⏱ Estimated Duration</h3>
<p>5 - 8 Months</p>
</div>

</div>

`;

}
else if(course==="datascience"){

result.innerHTML=`
<h2>📊 Data Science Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Python<br>• Basics<br>• Libraries</div>

<div>2️⃣ Data Analysis<br>• NumPy<br>• Pandas<br><br>
📚 Source: Kaggle Learn</div>

<div>3️⃣ Data Visualization<br>• Matplotlib<br>• Seaborn</div>

<div>4️⃣ SQL<br>• Queries<br>• Joins<br><br>
📚 Source: SQLBolt</div>

<div>5️⃣ Machine Learning<br>• Supervised Learning<br>• Model Evaluation</div>

<div>🚀 Projects<br>
• Sales Dashboard<br>
• Data Analysis Project<br>
• Customer Churn Prediction
</div>

<div>🎯 Internship Checklist<br>
✅ Python<br>
✅ SQL<br>
✅ Pandas<br>
✅ Visualization<br>
✅ ML Project
</div>

<div>⏱ Duration: 4-6 Months</div>

</div>
`;

}
else if(course==="cloud"){

result.innerHTML=`
<h2>☁️ Cloud Computing Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Networking Basics</div>

<div>2️⃣ Linux Basics</div>

<div>3️⃣ Cloud Fundamentals<br>
• IaaS<br>
• PaaS<br>
• SaaS<br><br>
📚 Source: AWS Skill Builder
</div>

<div>4️⃣ AWS<br>
• EC2<br>
• S3<br>
• IAM<br>
• VPC
</div>

<div>5️⃣ Containers<br>
• Docker
</div>

<div>🚀 Projects<br>
• Static Website Hosting<br>
• AWS Deployment<br>
• Cloud Architecture Design
</div>

<div>🎯 Internship Checklist<br>
✅ Linux<br>
✅ Networking<br>
✅ AWS Basics<br>
✅ Docker
</div>

<div>⏱ Duration: 3-5 Months</div>

</div>
`;

}
else if(course==="devops"){

result.innerHTML=`
<h2>⚙️ DevOps Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Linux</div>

<div>2️⃣ Git & GitHub</div>

<div>3️⃣ Scripting<br>
• Bash<br>
• Python
</div>

<div>4️⃣ Containers<br>
• Docker
</div>

<div>5️⃣ CI/CD<br>
• GitHub Actions<br>
• Jenkins
</div>

<div>6️⃣ Kubernetes</div>

<div>7️⃣ Cloud<br>
• AWS
</div>

<div>📚 Sources<br>
• KodeKloud<br>
• Docker Docs
</div>

<div>🚀 Projects<br>
• CI/CD Pipeline<br>
• Dockerized App<br>
• Kubernetes Deployment
</div>

<div>🎯 Internship Checklist<br>
✅ Linux<br>
✅ Docker<br>
✅ Git<br>
✅ CI/CD<br>
✅ AWS
</div>

<div>⏱ Duration: 5-7 Months</div>

</div>
`;

}
else if(course==="mobile"){

result.innerHTML=`
<h2>📱 Mobile Development Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Programming<br>
Choose:<br>
• Java/Kotlin (Android)<br>
• Dart (Flutter)
</div>

<div>2️⃣ UI Design</div>

<div>3️⃣ State Management</div>

<div>4️⃣ API Integration</div>

<div>5️⃣ Database<br>
• SQLite<br>
• Firebase
</div>

<div>📚 Sources<br>
• Flutter Docs<br>
• Android Developers
</div>

<div>🚀 Projects<br>
• Notes App<br>
• Expense Tracker<br>
• Chat App
</div>

<div>🎯 Internship Checklist<br>
✅ Flutter/Android<br>
✅ API Integration<br>
✅ Firebase<br>
✅ Play Store Project
</div>

<div>⏱ Duration: 4-6 Months</div>

</div>
`;

}
else if(course==="uiux"){

result.innerHTML=`

<h2>🎨 UI/UX Design Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Design Principles</div>
<div>🎨 Color Theory</div>
<div>✍ Typography</div>

<div>2️⃣ Wireframing</div>

<div>3️⃣ Prototyping</div>

<div>4️⃣ User Research</div>

<div>5️⃣ Design Systems</div>

<h3>📚 Sources</h3>

<div>📖 Google UX Design Course</div>
<div>📖 Figma Learn</div>

<h3>🛠 Tools</h3>

<div>🎨 Figma</div>
<div>🖌 Adobe XD</div>

<h3>🚀 Projects</h3>

<div>📱 Mobile App Redesign</div>
<div>🛒 E-commerce UI</div>
<div>🌐 Portfolio Design</div>

<h3>🎯 Internship Checklist</h3>

<div>✅ Figma</div>
<div>✅ Case Studies</div>
<div>✅ Portfolio</div>
<div>✅ Prototypes</div>

<h3>⏱ Duration</h3>

<div>3 - 5 Months</div>

</div>

`;

}

else if(course==="marketing"){

result.innerHTML=`

<h2>📈 Digital Marketing Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Marketing Fundamentals</div>

<div>2️⃣ SEO</div>

<div>3️⃣ Social Media Marketing</div>

<div>4️⃣ Content Marketing</div>

<div>5️⃣ Google Ads</div>

<div>6️⃣ Analytics</div>

<h3>📚 Sources</h3>

<div>📖 Google Skillshop</div>
<div>📖 HubSpot Academy</div>

<h3>🚀 Projects</h3>

<div>🔍 SEO Audit</div>
<div>📢 Marketing Campaign</div>
<div>📱 Social Media Strategy</div>

<h3>🎯 Internship Checklist</h3>

<div>✅ SEO</div>
<div>✅ Google Ads</div>
<div>✅ Analytics</div>
<div>✅ Portfolio</div>

<h3>⏱ Duration</h3>

<div>2 - 4 Months</div>

</div>

`;

}

else if(course==="python"){

result.innerHTML=`

<h2>🐍 Python Programming Roadmap</h2>

<div class="roadmap">

<div>1️⃣ Basics</div>

<div>🔹 Variables</div>
<div>🔹 Loops</div>
<div>🔹 Functions</div>

<h3>📚 Sources</h3>

<div>📖 Python Documentation</div>
<div>📖 W3Schools Python</div>

<div>2️⃣ Object Oriented Programming (OOP)</div>

<div>3️⃣ File Handling</div>

<div>4️⃣ Libraries</div>

<div>📊 NumPy</div>
<div>📊 Pandas</div>

<div>5️⃣ APIs</div>

<div>6️⃣ Frameworks</div>

<div>🌐 Flask</div>
<div>🌐 Django</div>

<h3>🚀 Projects</h3>

<div>🧮 Calculator</div>
<div>🔐 Password Generator</div>
<div>💰 Expense Tracker</div>
<div>🌍 Web Application</div>

<h3>🎯 Internship Checklist</h3>

<div>✅ Python Basics</div>
<div>✅ OOP</div>
<div>✅ APIs</div>
<div>✅ Projects</div>
<div>✅ GitHub Portfolio</div>

<h3>⏱ Duration</h3>

<div>2 - 4 Months</div>

</div>

`;

}
else{

result.innerHTML=
"<h3>Please Select Domain</h3>";

}

}
function toggleMode(){
    document.body.classList.toggle("dark");
}
async function downloadPDF(){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

let content =
document.getElementById("result")
.innerText;

doc.setFontSize(16);

doc.text(
"Learning Path Generator",
20,
20
);

doc.setFontSize(12);

doc.text(
content,
20,
40
);

doc.save("Learning_Path.pdf");

}

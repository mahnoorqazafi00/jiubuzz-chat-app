const contacts = ["Ali", "Sara", "Hassan", "Fatima", "John", "Ayesha", "Ahmed", "Noor", "Omar", "Zain", "Hina", "Bilal", "Asma", "Imran", "Sana", "Muneeb", "Iqra", "Usman", "Farah", "Hamza"];

const contactList = document.getElementById("contactList");
const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Render contacts
contacts.forEach(name => {
  const li = document.createElement("li");
  li.textContent = name;
  li.onclick = () => openChat(name);
  contactList.appendChild(li);
});

function openChat(name) {
  document.getElementById("chatHeader").textContent = name;
  messagesDiv.innerHTML = "";
}

// Send message
sendBtn.onclick = () => {
  const msg = messageInput.value.trim();
  if (msg) {
    const div = document.createElement("div");
    div.className = "message";
    div.textContent = msg;
    messagesDiv.appendChild(div);
    messageInput.value = "";
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }
};

// Tabs switching
function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}

// Dark/Light toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.onclick = () => {
  document.body.classList.toggle("dark-mode");
};

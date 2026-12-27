const form = document.getElementById("chatForm");
const input = document.getElementById("prompt");
const conversation = document.getElementById("conversation");
const send = document.getElementById("send");
const newChat = document.getElementById("newChat");
let messages = [];

function addMessage(role, content, extra = "") {
  const existingWelcome = conversation.querySelector(".welcome");
  if (existingWelcome) existingWelcome.remove();
  const el = document.createElement("div");
  el.className = `message ${role} ${extra}`.trim();
  el.textContent = content;
  conversation.appendChild(el);
  conversation.scrollTop = conversation.scrollHeight;
  return el;
}

async function submitMessage(text) {
  const clean = text.trim();
  if (!clean || send.disabled) return;
  addMessage("user", clean);
  messages.push({ role: "user", content: clean });
  input.value = "";
  input.style.height = "auto";
  send.disabled = true;
  send.textContent = "…";
  const pending = addMessage("assistant", "Thinking…");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    pending.textContent = data.reply;
    messages.push({ role: "assistant", content: data.reply });
  } catch (error) {
    pending.classList.add("error");
    pending.textContent = `Could not get a response: ${error.message}`;
    messages.pop();
  } finally {
    send.disabled = false;
    send.textContent = "↑";
    input.focus();
  }
}

form.addEventListener("submit", e => { e.preventDefault(); submitMessage(input.value); });
input.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 180) + "px";
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => { input.value = button.textContent; input.focus(); });
});
newChat.addEventListener("click", () => {
  messages = [];
  conversation.innerHTML = `<div class="welcome"><div class="welcome-mark">✦</div><h2>What can I help you with?</h2><p>Ask a question, explore an idea, or start building something.</p></div>`;
  input.focus();
});

(() => {
  // Avoid creating a second chatbot if this script loads twice.
  if (document.getElementById("chatbot-panel")) return;

  // The chatbot HTML is created here so existing HTML pages stay unchanged.
  // All text below is static; visitor messages are added safely with textContent.
  document.body.insertAdjacentHTML("beforeend", `
    <!-- Circular dog-photo button that opens the chatbot. -->
    <button id="chatbot-launch" class="chatbot-launch" type="button"
      aria-label="Open portfolio chatbot" aria-controls="chatbot-panel" aria-expanded="false">
      <span class="chatbot-launch-photo">
        <img src="assets/chatbot-dog.webp" alt="" />
      </span>
      <span class="chatbot-invite">Ask me questions about Mugdha!</span>
    </button>

    <!-- The left sidebar is hidden until the dog-photo button is clicked. -->
    <aside id="chatbot-panel" class="chatbot-panel" aria-label="Portfolio chatbot" aria-hidden="true" inert>
      <!-- The panel header includes a smaller dog photo and close button. -->
      <header class="chatbot-header">
        <!-- Use the same circular image structure as the closed launcher. -->
        <span class="chatbot-header-photo">
          <img src="assets/chatbot-dog.webp" alt="" />
        </span>
        <div class="chatbot-heading">
          <strong>Ask about Mugdha!</strong>
          <span>Portfolio chat preview</span>
        </div>
        <button id="chatbot-close" class="chatbot-close" type="button" aria-label="Close chatbot">×</button>
      </header>

      <!-- New chat messages are appended to this scrolling area. -->
      <div id="chatbot-messages" class="chatbot-messages" role="log"
        aria-live="polite" aria-relevant="additions" aria-label="Chat messages">
        <p class="chatbot-message chatbot-message--bot">This is a preview. For now, I'll repeat whatever you type.</p>
      </div>

      <!-- The form stays at the bottom and submits without reloading the page. -->
      <form id="chatbot-form" class="chatbot-form">
        <label class="chatbot-sr-only" for="chatbot-input">Your message</label>
        <textarea id="chatbot-input" class="chatbot-input" rows="1"
          placeholder="Type a message..." aria-label="Your message"></textarea>
        <button class="chatbot-send" type="submit" aria-label="Send message">➜</button>
      </form>
    </aside>
  `);

  // Find the controls that were just added to the page.
  const launch = document.getElementById("chatbot-launch");
  const panel = document.getElementById("chatbot-panel");
  const close = document.getElementById("chatbot-close");
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const messages = document.getElementById("chatbot-messages");

  // Open the left sidebar and shift desktop page content to the right.
  function openChat() {
    document.body.classList.add("chatbot-open");
    panel.inert = false;
    panel.setAttribute("aria-hidden", "false");
    launch.setAttribute("aria-expanded", "true");
    input.focus();
  }

  // Close the sidebar and restore the original page layout and button focus.
  function closeChat() {
    document.body.classList.remove("chatbot-open");
    panel.inert = true;
    panel.setAttribute("aria-hidden", "true");
    launch.setAttribute("aria-expanded", "false");
    launch.focus();
  }

  // Add messages as plain text so user-entered HTML is never executed.
  function addMessage(text, fromUser) {
    const bubble = document.createElement("p");
    bubble.className = fromUser
      ? "chatbot-message chatbot-message--user"
      : "chatbot-message chatbot-message--bot";
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  // In this frontend-only version, the chatbot echoes the exact submitted text.
  function sendMessage(event) {
    event.preventDefault();
    const text = input.value;
    if (!text.trim()) return;

    addMessage(text, true);
    addMessage(text, false);
    input.value = "";
    input.focus();
  }

  // Connect the open, close and form-submit interactions.
  launch.addEventListener("click", openChat);
  close.addEventListener("click", closeChat);
  form.addEventListener("submit", sendMessage);

  // Enter sends the message; Shift+Enter inserts a newline.
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  // Escape closes the chatbot, matching common sidebar behavior.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("chatbot-open")) {
      closeChat();
    }
  });
})();

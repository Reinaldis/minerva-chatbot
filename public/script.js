const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const sendBtn = document.getElementById('send-btn');

// Multi-turn conversation history (sent to backend on every request)
let conversation = [];

// ─── Form Submit Handler ──────────────────────────────────────────────────────
form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const userMessage = input.value.trim();
  if (!userMessage) return;
  await sendMessage(userMessage);
});

// ─── Suggestion Chip Handler ──────────────────────────────────────────────────
function sendSuggestion(btn) {
  input.value = btn.textContent;
  form.dispatchEvent(new Event('submit'));
}

// ─── Core: Send Message ───────────────────────────────────────────────────────
async function sendMessage(userMessage) {
  // 1. Show user message in UI
  appendMessage('user', userMessage);
  input.value = '';

  // 2. Disable input while waiting for response
  setInputState(false);

  // 3. Add user turn to conversation history
  conversation.push({ role: 'user', text: userMessage });

  // 4. Show "thinking" placeholder
  const botMsgElement = createBotMessage('⏳ MINERVA sedang menganalisis...');

  try {
    // 5. POST conversation to backend /api/chat
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      throw new Error(errData?.error || `Server error: ${response.statusText}`);
    }

    const data = await response.json();

    // 6. Update placeholder with AI response
    if (data && data.result) {
      renderBotMessage(botMsgElement, data.result);
      // Add model turn to conversation history for multi-turn context
      conversation.push({ role: 'model', text: data.result });
    } else {
      botMsgElement.textContent = '⚠️ Maaf, tidak ada respons yang diterima.';
    }

  } catch (error) {
    console.error('[MINERVA Frontend Error]', error);
    botMsgElement.textContent = `⚠️ Gagal mendapatkan respons: ${error.message}`;
  } finally {
    // 7. Re-enable input and scroll to bottom
    setInputState(true);
    input.focus();
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

// ─── DOM Helpers ──────────────────────────────────────────────────────────────

// Create and append a user message bubble
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

// Create and append a bot message bubble (returns reference for later update)
function createBotMessage(text) {
  const msg = document.createElement('div');
  msg.classList.add('message', 'bot');
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

// Render Gemini's markdown-formatted response safely as HTML
function renderBotMessage(element, rawText) {
  // Step 1: Escape HTML entities to prevent XSS
  const escaped = rawText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Step 2: Apply basic markdown transforms
  const html = escaped
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')   // **bold**
    .replace(/\*(.*?)\*/g, '<em>$1</em>')               // *italic*
    .replace(/`(.*?)`/g, '<code>$1</code>')             // `inline code`
    .replace(/\n/g, '<br>');                            // line breaks

  element.innerHTML = html;
}

// Enable or disable the input and send button
function setInputState(enabled) {
  input.disabled = !enabled;
  sendBtn.disabled = !enabled;
  sendBtn.textContent = enabled ? 'Kirim' : '...';
}

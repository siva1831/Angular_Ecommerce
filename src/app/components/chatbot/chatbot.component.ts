import { Component } from '@angular/core';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  isOpen = false;
  userInput = '';
  messages: { sender: string; text: string }[] = [
    { sender: 'bot', text: 'Hello! I’m Ilaa — how can I assist you today?' }
  ];

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMsg = { sender: 'user', text: this.userInput };
    this.messages.push(userMsg);

    // Mock response (later replaced by API call)
    setTimeout(() => {
      this.messages.push({
        sender: 'bot',
        text: this.generateBotReply(this.userInput)
      });
    }, 800);

    this.userInput = '';
  }

  generateBotReply(userMessage: string): string {
    const lower = userMessage.toLowerCase();
    if (lower.includes('order')) return 'You can check your order status in your account.';
    if (lower.includes('saree')) return 'We have elegant handwoven sarees in our collection 💫';
    if (lower.includes('help')) return 'Sure! I can assist with products, orders, or account queries.';
    return 'I’m here to help! Could you please clarify your question?';
  }
}


export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export interface Report {
  category: string;
  description: string;
  location: string;
}

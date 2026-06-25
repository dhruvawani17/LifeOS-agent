export type AgentType = 'Master' | 'Learning' | 'Career' | 'Finance' | 'Health' | 'Goal';

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}

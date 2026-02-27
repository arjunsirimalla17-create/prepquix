import { useState, useRef, useEffect } from "react";
import { Send, Bot, X, Minimize2, Maximize2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AICoachBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm PrepQuix AI Coach. I can help you with concepts, study strategies, doubts, and motivation. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Contextual responses based on exam
    const exam = user?.exam || "JEE";
    
    if (message.includes("thermodynamics")) {
      return "Thermodynamics is a crucial topic! Here's a quick overview:\n\n1. First Law: Energy conservation (ΔU = Q - W)\n2. Second Law: Entropy always increases\n3. Focus on PV diagrams and cycles\n\nKey tip: Always identify the process type (isothermal, adiabatic, etc.) first. Would you like me to explain any specific concept?";
    }
    
    if (message.includes("preparation") || message.includes("tips")) {
      return `Great question! Here are my top ${exam} preparation tips:\n\n1. **Practice Mock Tests**: Take at least 2-3 tests per week\n2. **Analyze Mistakes**: Spend 2x time reviewing errors vs solving new questions\n3. **Topic Prioritization**: Focus 60% on weak topics, 40% on strong ones\n4. **Time Management**: Simulate real exam conditions\n5. **Revision**: Use spaced repetition - review topics after 1, 3, 7 days\n\nWhat specific area would you like to improve?`;
    }
    
    if (message.includes("accuracy") || message.includes("improve")) {
      return "To improve accuracy:\n\n1. **Slow Down**: Speed comes with practice, accuracy comes first\n2. **Eliminate Options**: Use POE (Process of Elimination)\n3. **Solve Step-by-Step**: Don't skip steps mentally\n4. **Practice Similar Questions**: Do 20-30 questions of same type\n5. **Identify Pattern**: Note why you make mistakes\n\nShould I create a practice plan for you?";
    }
    
    if (message.includes("motivation") || message.includes("help") || message.includes("stressed")) {
      return "I understand exam preparation can be tough! Remember:\n\n✨ **Every expert was once a beginner**\n✨ **Small daily progress >> big sporadic efforts**\n✨ **Your mistakes today are your strengths tomorrow**\n\nYou've already taken the first step by using PrepQuix. Trust the process, stay consistent, and you WILL succeed! 💪\n\nWant to discuss your study schedule?";
    }
    
    if (message.includes("revision plan") || message.includes("study plan")) {
      return "I can help create a personalized revision plan! Based on your recent mock tests, I'll:\n\n1. Identify your weak topics\n2. Allocate time proportionally\n3. Include practice sessions\n4. Add revision checkpoints\n\nCheck the 'Revision Plan' section in your dashboard for a detailed 7-day strategy. Need help understanding it?";
    }
    
    if (message.includes("hello") || message.includes("hi")) {
      return `Hello! 👋 Ready to ace ${exam}? I'm here to help with:\n\n📚 Concept explanations\n🎯 Study strategies\n💡 Doubt solving\n📊 Performance analysis\n\nWhat can I help you with today?`;
    }
    
    // Default response
    return `That's a great question about ${exam}! While I can provide general guidance, for detailed topic explanations, I recommend:\n\n1. Check the Resources section for study materials\n2. Review your mock test solutions\n3. Practice topic-specific questions\n\nCould you be more specific about what you'd like to learn? For example:\n- "Explain [topic name]"\n- "How to solve [question type]"\n- "Tips for [subject]"`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 500);

    setInput("");
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center z-50"
      >
        <Bot className="w-8 h-8" />
      </button>
    );
  }

  return (
    <div
      className={`fixed ${
        isMinimized ? "bottom-6 right-6 w-80" : "bottom-6 right-6 w-96"
      } bg-white rounded-2xl shadow-2xl z-50 flex flex-col transition-all`}
      style={{ height: isMinimized ? "60px" : "600px" }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6" />
          <div>
            <h3 className="font-semibold">PrepQuix AI Coach</h3>
            <p className="text-xs opacity-90">Always here to help</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-white/20 p-1 rounded"
          >
            {isMinimized ? <Maximize2 className="w-5 h-5" /> : <Minimize2 className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-1 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-md transition"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

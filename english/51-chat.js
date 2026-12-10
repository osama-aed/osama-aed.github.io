/* محادثة صوتية — محتاجة نت (التعرف على الصوت من جوجل). الأسئلة صوتها متضمن في التطبيق. */
window.CHAT = [
  {
    id: "interview", ar: "مقابلة شغل كول سنتر", en: "Job interview",
    turns: [
      { q: "Tell me a little about yourself.",
        keys: ["name", "study", "student", "work", "experience", "pharmacy", "english"],
        model: "My name is Osama. I'm a final-year information systems student, and I work in a pharmacy. I'm improving my English to work as a call center agent." },
      { q: "Why do you want to work in a call center?",
        keys: ["people", "help", "customer", "communicate", "english", "experience", "learn"],
        model: "I enjoy talking to people, and I'm good at solving problems. I want to use my English every day and grow in customer service." },
      { q: "How would you handle an angry customer?",
        keys: ["calm", "listen", "sorry", "apologize", "understand", "solve", "help", "solution"],
        model: "First, I stay calm and let the customer speak. Then I apologize and repeat the problem to be sure I understand it. After that, I offer a clear solution or pass it to my supervisor." },
      { q: "What are your strengths?",
        keys: ["patient", "hardworking", "fast", "team", "communicate", "reliable", "pressure"],
        model: "I'm patient and hardworking, and I can work under pressure. I learn fast, and I'm reliable with shifts and timing." },
      { q: "Do you have any questions for us?",
        keys: ["training", "shift", "team", "salary", "start", "schedule"],
        model: "Yes. Could you tell me about the training and the shift schedule? I'd also like to know when the job starts." }
    ]
  },
  {
    id: "customer", ar: "عميل زعلان", en: "Angry customer",
    turns: [
      { q: "Hello, I ordered medicine three days ago and it still hasn't arrived. What's going on?",
        keys: ["sorry", "apologize", "check", "order", "delay", "number", "help"],
        model: "I'm really sorry about that. Let me check your order number and see where it is right now." },
      { q: "I don't want excuses, I want my order today!",
        keys: ["understand", "today", "delivery", "check", "supervisor", "soon", "do my best"],
        model: "I understand why you're upset. I'm checking with the delivery team now, and I'll do my best to get it to you today." },
      { q: "And what about the delivery fee? I'm not paying for a late order.",
        keys: ["refund", "fee", "free", "cancel", "policy", "arrange", "offer"],
        model: "That's fair. I can refund the delivery fee, or I can arrange a free delivery next time. Which one works better for you?" },
      { q: "Fine. How can you make sure this doesn't happen again?",
        keys: ["follow up", "note", "system", "confirm", "message", "check", "improve"],
        model: "I've added a note to your account and I'll follow up myself. I'll also send you a message before the next delivery." },
      { q: "Okay. Can you send me a message when it's out for delivery?",
        keys: ["of course", "sure", "message", "confirm", "number", "send"],
        model: "Of course. I'll send you a message as soon as it's out for delivery. Could you confirm your phone number for me?" }
    ]
  },
  {
    id: "about", ar: "عرّفني بنفسك", en: "Introduce yourself",
    turns: [
      { q: "Hi! Nice to meet you. What's your name?",
        keys: ["name", "nice to meet", "call me"],
        model: "Hi, nice to meet you too. My name is Osama, but you can call me Sam." },
      { q: "What do you do?",
        keys: ["student", "work", "study", "pharmacy", "university", "information systems"],
        model: "I'm a final-year student, and I work in a pharmacy in the evenings." },
      { q: "What do you like to do in your free time?",
        keys: ["gym", "read", "football", "watch", "learn", "english", "friends"],
        model: "I go to the gym, I read a little every day, and I watch football with my friends." },
      { q: "How long have you been learning English?",
        keys: ["years", "since", "months", "school", "university", "every day"],
        model: "I've been learning English for years, but I started practising every day a few weeks ago." },
      { q: "What are your plans for next year?",
        keys: ["finish", "graduate", "job", "call center", "b2", "improve", "travel"],
        model: "I'm going to finish my studies and start working in a call center, and I want to reach B2 in English." }
    ]
  },
  {
    id: "day", ar: "احكي عن يومك", en: "Talk about your day",
    turns: [
      { q: "How was your day today?",
        keys: ["good", "busy", "tired", "fine", "long", "great"],
        model: "It was a busy day, but it was good. I worked and studied a little." },
      { q: "What did you do this morning?",
        keys: ["woke up", "breakfast", "work", "pray", "gym", "study", "morning"],
        model: "I woke up at nine, had breakfast, and went to work." },
      { q: "Did anything interesting happen?",
        keys: ["yes", "no", "met", "happened", "interesting", "funny", "customer"],
        model: "Yes, actually. A customer thanked me for helping him quickly, and that made my day." },
      { q: "What are you going to do tomorrow?",
        keys: ["going to", "will", "work", "study", "gym", "meet", "tomorrow"],
        model: "Tomorrow I'm going to work in the morning, and in the evening I'm going to practise English." },
      { q: "How do you feel about your English progress?",
        keys: ["better", "improve", "confident", "hard", "difficult", "progress", "practice"],
        model: "I feel better than before. Speaking is still difficult, but I'm practising every day and I can see progress." }
    ]
  }
];

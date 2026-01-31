export const templates = [
  {
    id: 1,
    title: "Daily Mood Tracker",
    description: "Help clients track their emotional patterns throughout the day with this intuitive mood tracking worksheet. Includes space for morning, afternoon, and evening check-ins.",
    category: "mood",
    modality: "cbt",
    badge: "Mood & Emotions",
    badgeType: "mood",
    ageGroup: "all",
    ageLabel: "All Ages",
    tags: ["emotions", "daily", "tracking"],
    downloads: 1250,
    rating: 4.8,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Daily Mood Tracker" },
        { type: "instruction", content: "Track your mood at different times of day. Rate from 1 (very low) to 10 (excellent)." },
        { type: "scale", label: "Morning Mood", min: 1, max: 10 },
        { type: "scale", label: "Afternoon Mood", min: 1, max: 10 },
        { type: "scale", label: "Evening Mood", min: 1, max: 10 },
        { type: "textarea", label: "What influenced your mood today?" },
        { type: "textarea", label: "One thing I'm grateful for today:" }
      ]
    }
  },
  {
    id: 2,
    title: "Feeling Wheel Exercise",
    description: "Interactive feeling wheel to help identify and name complex emotions. Perfect for emotional awareness training and vocabulary building.",
    category: "mood",
    modality: "dbt",
    badge: "Mood & Emotions",
    badgeType: "mood",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["emotions", "vocabulary", "awareness"],
    downloads: 890,
    rating: 4.7,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Feeling Wheel Exercise" },
        { type: "instruction", content: "Start from the center and work outward to identify your emotions more specifically." },
        { type: "wheel", emotions: ["Happy", "Sad", "Angry", "Fearful", "Disgusted", "Surprised"] },
        { type: "textarea", label: "Primary emotion I'm feeling:" },
        { type: "textarea", label: "More specific emotion:" },
        { type: "textarea", label: "What triggered this feeling?" }
      ]
    }
  },
  {
    id: 3,
    title: "SMART Goals Worksheet",
    description: "Guide clients through setting Specific, Measurable, Achievable, Relevant, and Time-bound goals with structured prompts and examples.",
    category: "goal",
    modality: "cbt",
    badge: "Premium",
    badgeType: "premium",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["planning", "objectives", "structure"],
    downloads: 2100,
    rating: 4.9,
    isFree: false,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "SMART Goals Worksheet" },
        { type: "instruction", content: "Use this worksheet to create clear, actionable goals." },
        { type: "input", label: "What is your goal?" },
        { type: "input", label: "S - Specific: What exactly do you want to achieve?" },
        { type: "input", label: "M - Measurable: How will you track progress?" },
        { type: "input", label: "A - Achievable: Is this realistic?" },
        { type: "input", label: "R - Relevant: Why does this matter to you?" },
        { type: "input", label: "T - Time-bound: When will you achieve this?" }
      ]
    }
  },
  {
    id: 4,
    title: "My Progress Mountain",
    description: "Visual goal tracking for children with mountain climbing metaphor. Includes stickers and celebration checkpoints to keep kids motivated.",
    category: "goal",
    modality: "solution",
    badge: "Goal Setting",
    badgeType: "goal",
    ageGroup: "child",
    ageLabel: "For Children",
    tags: ["children", "visual", "progress"],
    downloads: 780,
    rating: 4.6,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "My Progress Mountain" },
        { type: "instruction", content: "Color in each step as you climb toward your goal!" },
        { type: "mountain", steps: 5 },
        { type: "input", label: "My big goal at the top:" },
        { type: "checklist", items: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"] }
      ]
    }
  },
  {
    id: 5,
    title: "CBT Thought Record",
    description: "Classic cognitive behavioral therapy thought record for identifying and challenging automatic negative thoughts. Includes prompts for evidence gathering.",
    category: "cbt",
    modality: "cbt",
    badge: "CBT",
    badgeType: "mood",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["thoughts", "cognitive", "restructuring"],
    downloads: 3200,
    rating: 4.9,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "CBT Thought Record" },
        { type: "instruction", content: "Use this worksheet to examine and challenge unhelpful thoughts." },
        { type: "input", label: "Situation: What happened?" },
        { type: "input", label: "Automatic Thought: What went through your mind?" },
        { type: "scale", label: "How much do you believe this thought?", min: 0, max: 100 },
        { type: "input", label: "Emotion: How did you feel?" },
        { type: "textarea", label: "Evidence FOR this thought:" },
        { type: "textarea", label: "Evidence AGAINST this thought:" },
        { type: "input", label: "Balanced Thought: A more helpful way to think:" }
      ]
    }
  },
  {
    id: 6,
    title: "Anxiety Safety Plan",
    description: "Comprehensive safety plan for managing anxiety attacks. Includes grounding techniques, coping strategies, and emergency contacts.",
    category: "anxiety",
    modality: "trauma",
    badge: "Anxiety",
    badgeType: "mood",
    ageGroup: "all",
    ageLabel: "All Ages",
    tags: ["anxiety", "safety", "coping"],
    downloads: 1890,
    rating: 4.8,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "My Anxiety Safety Plan" },
        { type: "instruction", content: "Complete this plan when you're feeling calm so it's ready when you need it." },
        { type: "textarea", label: "Warning signs that anxiety is building:" },
        { type: "textarea", label: "Things that help me feel calm:" },
        { type: "checklist", items: ["Deep breathing", "Grounding (5-4-3-2-1)", "Call someone", "Go for a walk", "Listen to music"] },
        { type: "input", label: "Person I can call:" },
        { type: "input", label: "Safe place I can go:" }
      ]
    }
  },
  {
    id: 7,
    title: "DBT Emotion Regulation Diary",
    description: "Track emotions, urges, and skills used throughout the week. Based on Dialectical Behavior Therapy emotion regulation module.",
    category: "mood",
    modality: "dbt",
    badge: "DBT",
    badgeType: "mood",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["dbt", "emotions", "diary"],
    downloads: 1450,
    rating: 4.7,
    isFree: false,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "DBT Emotion Regulation Diary" },
        { type: "instruction", content: "Track your emotions and skills daily." },
        { type: "table", columns: ["Day", "Emotion", "Intensity (0-10)", "Urge", "Skill Used"] },
        { type: "textarea", label: "Skills I practiced this week:" },
        { type: "scale", label: "Overall emotional balance this week", min: 1, max: 10 }
      ]
    }
  },
  {
    id: 8,
    title: "Mindfulness Body Scan",
    description: "Guided body scan meditation worksheet for children. Includes fun illustrations and simple instructions for young clients.",
    category: "mindfulness",
    modality: "act",
    badge: "Mindfulness",
    badgeType: "goal",
    ageGroup: "child",
    ageLabel: "For Children",
    tags: ["mindfulness", "body", "relaxation"],
    downloads: 920,
    rating: 4.5,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Mindfulness Body Scan" },
        { type: "instruction", content: "Let's explore how your body feels! Color each part as you notice it." },
        { type: "body", parts: ["head", "shoulders", "arms", "tummy", "legs", "feet"] },
        { type: "checkbox", label: "I noticed tension somewhere", options: ["Yes", "No"] },
        { type: "input", label: "Where did you feel the most relaxed?" }
      ]
    }
  },
  {
    id: 9,
    title: "Values Compass",
    description: "ACT-based values clarification exercise. Help clients identify what matters most and align actions with values.",
    category: "values",
    modality: "act",
    badge: "ACT",
    badgeType: "goal",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["values", "act", "direction"],
    downloads: 1100,
    rating: 4.8,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Values Compass" },
        { type: "instruction", content: "Identify your core values and how you're living them." },
        { type: "compass", directions: ["Family", "Career", "Health", "Relationships", "Growth", "Fun"] },
        { type: "scale", label: "How aligned are my actions with my values?", min: 1, max: 10 },
        { type: "textarea", label: "One small step I can take toward my values:" }
      ]
    }
  },
  {
    id: 10,
    title: "Gratitude Journal",
    description: "Simple daily gratitude practice worksheet. Includes prompts for morning intentions and evening reflections.",
    category: "mood",
    modality: "positive",
    badge: "Wellbeing",
    badgeType: "mood",
    ageGroup: "all",
    ageLabel: "All Ages",
    tags: ["gratitude", "journal", "positive"],
    downloads: 2800,
    rating: 4.9,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Gratitude Journal" },
        { type: "instruction", content: "Take a moment to appreciate the good things in your life." },
        { type: "textarea", label: "Three things I'm grateful for today:" },
        { type: "textarea", label: "Someone who made my day better:" },
        { type: "textarea", label: "A small moment of joy I noticed:" },
        { type: "input", label: "Tomorrow I'm looking forward to:" }
      ]
    }
  },
  {
    id: 11,
    title: "Teen Social Anxiety Worksheet",
    description: "Designed specifically for teenagers dealing with social anxiety. Uses relatable scenarios and modern language.",
    category: "anxiety",
    modality: "cbt",
    badge: "Anxiety",
    badgeType: "mood",
    ageGroup: "teen",
    ageLabel: "For Teens",
    tags: ["anxiety", "social", "teens"],
    downloads: 650,
    rating: 4.6,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Dealing with Social Anxiety" },
        { type: "instruction", content: "Let's work through those awkward social moments together." },
        { type: "input", label: "Social situation that makes me anxious:" },
        { type: "scale", label: "Anxiety level (1-10)", min: 1, max: 10 },
        { type: "textarea", label: "What I'm worried will happen:" },
        { type: "textarea", label: "What actually happened last time:" },
        { type: "checklist", items: ["Take deep breaths", "Remember it's okay to be nervous", "Focus on one person", "Ask a question", "It's okay to take a break"] }
      ]
    }
  },
  {
    id: 12,
    title: "Sleep Hygiene Checklist",
    description: "Help clients establish healthy sleep habits with this comprehensive sleep hygiene worksheet and tracker.",
    category: "lifestyle",
    modality: "cbt",
    badge: "Lifestyle",
    badgeType: "goal",
    ageGroup: "adult",
    ageLabel: "For Adults",
    tags: ["sleep", "habits", "wellness"],
    downloads: 1560,
    rating: 4.7,
    isFree: true,
    language: "english",
    preview: {
      sections: [
        { type: "header", content: "Sleep Hygiene Checklist" },
        { type: "instruction", content: "Check off the habits you practiced today for better sleep." },
        { type: "checklist", items: [
          "Avoided caffeine after 2pm",
          "Limited screen time before bed",
          "Kept a consistent sleep schedule",
          "Made bedroom cool and dark",
          "Did a relaxing activity before bed"
        ]},
        { type: "input", label: "Bedtime:" },
        { type: "input", label: "Wake time:" },
        { type: "scale", label: "Sleep quality (1-10)", min: 1, max: 10 }
      ]
    }
  }
];

export const filters = [
  { id: "all", label: "All Templates", count: 86 },
  { id: "mood", label: "Mood & Emotions", count: 24 },
  { id: "goal", label: "Goal Setting", count: 18 },
  { id: "anxiety", label: "Anxiety", count: 15 },
  { id: "cbt", label: "CBT", count: 20 },
  { id: "mindfulness", label: "Mindfulness", count: 12 },
  { id: "values", label: "Values & ACT", count: 10 }
];

export const ageFilters = [
  { id: "all", label: "All Ages" },
  { id: "child", label: "Children (5-12)" },
  { id: "teen", label: "Teens (13-17)" },
  { id: "adult", label: "Adults (18+)" }
];

export const modalityFilters = [
  { id: "all", label: "All Modalities" },
  { id: "cbt", label: "CBT" },
  { id: "dbt", label: "DBT" },
  { id: "act", label: "ACT" },
  { id: "trauma", label: "Trauma-Informed" },
  { id: "solution", label: "Solution-Focused" },
  { id: "positive", label: "Positive Psychology" }
];

export const features = [
  {
    id: 1,
    title: "Full Customization",
    description: "Change fonts, colors, sizes, and styles to match your practice's brand.",
    icon: "Palette",
    color: "green"
  },
  {
    id: 2,
    title: "Multi-Language",
    description: "Generate worksheets in 50+ languages for diverse client populations.",
    icon: "Globe",
    color: "blue"
  },
  {
    id: 3,
    title: "AI-Powered",
    description: "Let AI help generate examples, adjust tone, and personalize content.",
    icon: "Sparkles",
    color: "yellow"
  },
  {
    id: 4,
    title: "Child-Friendly Mode",
    description: "Automatically simplify language and add playful elements for young clients.",
    icon: "Heart",
    color: "red"
  },
  {
    id: 5,
    title: "Adult Professional",
    description: "Maintain clinical tone and sophisticated design for adult therapy.",
    icon: "Briefcase",
    color: "green"
  },
  {
    id: 6,
    title: "Drag & Drop Design",
    description: "Canvas-like editor with easy-to-use design elements and templates.",
    icon: "Move",
    color: "blue"
  },
  {
    id: 7,
    title: "Learning Modules",
    description: "Create interactive educational content with client-specific examples.",
    icon: "GraduationCap",
    color: "yellow"
  },
  {
    id: 8,
    title: "Export Options",
    description: "Download as PDF, print-ready format, or share digitally with clients.",
    icon: "Download",
    color: "red"
  }
];

export const stats = [
  { value: "2,500+", label: "Templates" },
  { value: "15k+", label: "Therapists" },
  { value: "50+", label: "Languages" },
  { value: "4.9", label: "Rating", star: true }
];

export const marketplaceStats = [
  { icon: "Users", value: "15,000+", label: "Active Therapists" },
  { icon: "DollarSign", value: "$50k+", label: "Paid to creators" },
  { icon: "Upload", value: "Easy", label: "Upload process" },
  { icon: "Percent", value: "70%", label: "Revenue share" }
];

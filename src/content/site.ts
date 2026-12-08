export const site = {
  name: "Carrik",
  title: "Carrik's Portfolio",
  roles: ["UX Designer", "UI Designer", "Web Developer"],
  email: "carrik.uxui@gmail.com",
  github: "https://github.com/carrik-UX-UI/carrik-UX-UI.github.io",
  linkedin: "https://www.linkedin.com/in/carrik-choi/",
  resumeUrl: import.meta.env.VITE_RESUME_URL || "",
  footer: "© 2026 Carrik | Portfolio. Built & designed by Carrik.",
  chat: {
    apiUrl: "https://890651.xyz/v1/chat/completions",
    buttonText: "Ask",
    title: "Carrik's Portfolio - AI Assistant",
    welcome:
      "Hello! I'm here to tell you about Carrik. I can share information about skills, projects, experience, and more. What would you like to know?",
    prompts: [
      { key: "aiPromptBtn1Dismissed", text: " Tell me about Carrik's background." },
      { key: "aiPromptBtn2Dismissed", text: "What are Carrik's skills and strengths ? " },
    ],
  },
  about: [
    "Hi there! My name is Carrik, and I am a UXUI designer who strives to create products that deliver seamless and intuitive user experiences in an effective manner.",
    "I received training under the Google UX Design Certificate Course through working on 3 personal projects, which gave me a strong foundation in the design process. Additionally, I worked as a UXUI designer in an Edu-Tech Start-up, allowing me to gain hands-on experience and further refine my skills.",
    "As a tech-savvy individual, I am proficient in utilizing Figma and Adobe XD, and I have a constant eagerness to explore and master new tools. Additionally, I enjoy leveraging the power of AI tools to enhance my workflow efficiency.",
    "Furthermore, I have gained hands-on experience in front-end development, as exemplified by this portfolio website I independently developed using HTML, CSS, and Javascript. Although it is challenging to build a website from scratch, it is also fun to learn and implement knowledge directly.",
  ],
};

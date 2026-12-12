// D685 Practical Applications of Prompt — course content
// Step types:
//   learn : { title, text, code? }
//   mcq   : { q, code?, options[], answer (index), explain }
//   fill  : { q, code (use ___ for the blank), options[], answer (string), explain }
//   order : { q, items[] (in correct order), explain }
//   tf    : { q, answer (true/false), explain }
// "code" blocks here hold example prompts and AI outputs.

window.COURSE = {
  title: "Promptly",
  subtitle: "D685 Practical Applications of Prompt",
  units: [
    // ───────────────────────────── UNIT 1
    {
      id: "u1",
      title: "Why Prompt Engineering Matters",
      icon: "💡",
      color: "#8b5cf6",
      lessons: [
        {
          id: "u1l1",
          title: "What Is a Prompt?",
          steps: [
            { type: "learn", title: "Prompts and generative AI",
              text: "Generative AI creates new content, like text, images, sound or code, from an instruction. That instruction is called a prompt. A large language model, or LLM, is trained on huge amounts of text and predicts the most likely next words. It does not look facts up the way a search engine does. That is why the words you choose change the result so much." },
            { type: "learn", title: "What prompt engineering is",
              text: "Prompt engineering is the skill of designing and refining prompts so the AI gives useful, accurate output. A good prompt engineer is clear about the goal, gives the model the context it needs, says what the output should look like, and then checks and improves the result. It is a loop, not a one-time question." },
            { type: "learn", title: "Weak prompt versus strong prompt",
              text: "Compare these two prompts. The first leaves the model guessing about audience, length and format. The second removes the guessing, so the output is far more useful on the first try.",
              code: "WEAK:\nWrite about passwords.\n\nSTRONG:\nYou are a security trainer. Write a 150-word tip sheet\nfor new office staff on creating strong passwords.\nUse 5 bullet points and plain, friendly language.\nDo not use technical jargon." },
            { type: "mcq", q: "What does a large language model actually do when it answers?",
              options: ["Predicts likely next words based on patterns it learned", "Searches a live database of verified facts", "Copies the answer from one website", "Asks a human expert"],
              answer: 0, explain: "LLMs generate text by predicting likely next tokens from patterns in their training data. That is why they can sound confident and still be wrong." },
            { type: "tf", q: "True or false: prompt engineering usually means writing one perfect prompt and never changing it.",
              answer: false, explain: "Prompt engineering is iterative. You write, test, evaluate and refine." },
            { type: "mcq", q: "Which prompt is most likely to give a useful result on the first try?",
              options: ["Tell me about firewalls.", "Firewalls?", "Explain in 3 short paragraphs, for a high school student, what a firewall does and give one home example.", "Write everything about networks."],
              answer: 2, explain: "It sets the audience, length, format and focus, so the model does not have to guess." }
          ]
        },
        {
          id: "u1l2",
          title: "Tokens, Context and Limits",
          steps: [
            { type: "learn", title: "Tokens",
              text: "Models read and write in tokens. A token is a chunk of text, often part of a word. In English, one token is roughly three quarters of a word. Models have limits on how many tokens they can take in and give back, so very long prompts or outputs may get cut off." },
            { type: "learn", title: "The context window",
              text: "The context window is everything the model can see at once: your instructions, any pasted documents, earlier messages in the chat, and its own reply. If something is not in the context window, the model does not know about it. So if your task depends on a document or a detail, you have to include it." },
            { type: "learn", title: "Temperature",
              text: "Many tools let you set temperature. Low temperature, near 0, makes output more predictable and focused, which is good for facts, summaries and code. Higher temperature makes output more varied and creative, which is good for brainstorming, stories and slogans." },
            { type: "mcq", q: "You want the same, consistent summary every time you run a prompt. What temperature should you choose?",
              options: ["Low, near 0", "High, near 1 or above", "Temperature does not matter", "Change it randomly each time"],
              answer: 0, explain: "Low temperature reduces randomness, so results are more consistent." },
            { type: "tf", q: "True or false: a model can use information from a document you never pasted or shared with it.",
              answer: false, explain: "The model only works with what is in its context window, plus its general training. Include the material it needs." },
            { type: "fill", q: "Complete the definition.",
              code: "Everything the model can see at once is called\nthe ___ window.",
              options: ["context", "token", "temperature", "output"], answer: "context",
              explain: "The context window holds your prompt, the conversation and the reply." }
          ]
        },
        {
          id: "u1l3",
          title: "Risks: Hallucination and Bias",
          steps: [
            { type: "learn", title: "Hallucinations",
              text: "A hallucination is output that sounds right but is false or made up, like a fake statistic, a fake quote or a citation to a book that does not exist. Reduce hallucinations by giving the model source material, asking it to use only that material, allowing it to say I don't know, and always checking facts yourself." },
            { type: "learn", title: "Bias",
              text: "Models learn from human-written data, so they can repeat stereotypes and unfair patterns. For example, an image prompt for a nurse or a CEO may show only one gender or race. You can reduce this by being specific and inclusive in your prompt, and by reviewing outputs for fairness." },
            { type: "learn", title: "Privacy and responsible use",
              text: "Never paste passwords, personal information, customer data or company secrets into a public AI tool. Be honest about AI use where it is required, respect copyright, and keep a human responsible for the final decision. These are core parts of responsible AI use." },
            { type: "mcq", q: "The AI gives you a study citation, but you cannot find that study anywhere. What is this called?",
              options: ["A hallucination", "Fine-tuning", "Zero-shot prompting", "Tokenization"],
              answer: 0, explain: "Confident but invented content is a hallucination. Always verify sources." },
            { type: "mcq", q: "Which prompt line best reduces hallucinations?",
              options: ["Be creative.", "Answer only from the text below. If the answer is not there, say you don't know.", "Write as much as possible.", "Sound confident."],
              answer: 1, explain: "Grounding the model in source text and allowing it to say I don't know cuts down on made-up answers." },
            { type: "tf", q: "True or false: it is fine to paste a customer's full name and account details into a public chatbot to write a reply.",
              answer: false, explain: "Personal and sensitive data should not go into public AI tools. Remove or replace it first." }
          ]
        }
      ]
    },

    // ───────────────────────────── UNIT 2
    {
      id: "u2",
      title: "Scope, Specificity & Context",
      icon: "🎯",
      color: "#3b82f6",
      lessons: [
        {
          id: "u2l1",
          title: "Parts of a Strong Prompt",
          steps: [
            { type: "learn", title: "The building blocks",
              text: "Most strong prompts have these parts. Role: who the AI should act as. Task: the clear action, like summarize, compare or write. Context: background the model needs, like audience and purpose. Format: how the output should look, like a table, bullets or an email. Constraints: limits like length, tone or what to avoid. Examples: a sample of what you want." },
            { type: "learn", title: "Example with every part",
              text: "Here is a prompt with each building block labeled. You do not always need all six, but checking for each one is a fast way to improve a weak prompt.",
              code: "ROLE: You are a friendly IT help desk agent.\nTASK: Write a reply to a customer\nCONTEXT: who cannot connect to office Wi-Fi\n         after a password change.\nFORMAT: A short email with numbered steps.\nCONSTRAINTS: Under 120 words, no jargon.\nEXAMPLE: Start with \"Hi, thanks for reaching out!\"" },
            { type: "order", q: "Put these prompt parts in a common, logical order.",
              items: ["Role", "Task", "Context", "Format", "Constraints"],
              explain: "Say who the AI is, what to do, the background, how it should look, then the limits." },
            { type: "mcq", q: "\"Use a table with three columns\" is which part of a prompt?",
              options: ["Format", "Role", "Context", "Example"],
              answer: 0, explain: "It describes how the output should look, so it is the format." },
            { type: "mcq", q: "\"The readers are parents with no technical background\" is which part of a prompt?",
              options: ["Context", "Format", "Constraint", "Role"],
              answer: 0, explain: "Audience and background information are context." },
            { type: "fill", q: "Fill in the missing part of the prompt.",
              code: "___: You are an experienced cybersecurity teacher.\nTask: Explain phishing to 7th graders.",
              options: ["Role", "Format", "Example", "Output"], answer: "Role",
              explain: "\"You are...\" assigns a role, or persona, to the AI." }
          ]
        },
        {
          id: "u2l2",
          title: "Controlling Scope",
          steps: [
            { type: "learn", title: "What scope means",
              text: "Scope is how broad or narrow the task is. Too broad, like write about cybersecurity, and you get a shallow, generic answer. Too narrow, and you may miss what you need. Control scope by naming the exact topic, the time period, the audience and which points to include or leave out." },
            { type: "learn", title: "Narrowing a prompt",
              text: "Watch how each version tightens the scope until the output is focused and usable.",
              code: "1. Write about cloud computing.\n2. Explain cloud computing for small businesses.\n3. Explain 3 benefits and 2 risks of cloud storage\n   for a small bakery owner, in under 200 words." },
            { type: "learn", title: "Include and exclude",
              text: "Tell the model what to focus on AND what to skip. For example: cover only password managers, do not discuss biometrics. Exclusions keep the answer from wandering. Positive instructions, saying what TO do, usually work better than only listing what not to do, so give both." },
            { type: "mcq", q: "A prompt returns a long, general essay that covers too many topics. What should you change first?",
              options: ["Narrow the scope", "Raise the temperature", "Remove the audience", "Ask for more words"],
              answer: 0, explain: "A broad answer is a sign the scope is too broad. Name the exact focus and limits." },
            { type: "tf", q: "True or false: telling the model what to leave out can help control scope.",
              answer: true, explain: "Exclusions, like do not cover X, keep the answer focused." },
            { type: "mcq", q: "Which prompt has the best-controlled scope?",
              options: ["Tell me about history.", "Summarize the causes of World War I in 5 bullet points for a 10th grade review sheet.", "Write about wars.", "Explain everything about Europe."],
              answer: 1, explain: "It sets a specific topic, number of points, format and audience." }
          ]
        },
        {
          id: "u2l3",
          title: "Specificity and Context",
          steps: [
            { type: "learn", title: "Be specific",
              text: "Specific prompts replace vague words with concrete details. Instead of short, say under 100 words. Instead of professional, say formal tone for a hiring manager. Instead of some examples, say 3 examples. Numbers and clear descriptions leave less to guess." },
            { type: "learn", title: "Give context",
              text: "Context is the background that shapes the answer: who will read it, why it is needed, what has already happened, and any source material. Models cannot read your mind. If you are writing a cover letter, paste the job description. If you want a summary, paste the text." },
            { type: "learn", title: "Use delimiters",
              text: "When you include source text, separate it from your instructions with delimiters like triple quotes, triple backticks or XML-style tags. This tells the model exactly where the material starts and ends.",
              code: "Summarize the article inside the <article> tags\nin 3 bullet points for a busy manager.\n\n<article>\n...paste article here...\n</article>" },
            { type: "fill", q: "Make the vague instruction specific.",
              code: "Write a ___ word product description for a\nwater bottle, aimed at college students.",
              options: ["75", "short", "some", "good"], answer: "75",
              explain: "A number is specific. Words like short or good leave the model guessing." },
            { type: "mcq", q: "Why use delimiters like triple quotes or tags around pasted text?",
              options: ["To clearly separate source text from instructions", "To make the model answer faster", "To raise the temperature", "To hide the text from the model"],
              answer: 0, explain: "Delimiters mark where the material is, so the model does not confuse it with your instructions." },
            { type: "mcq", q: "You ask for a cover letter and get a generic one. What context would help most?",
              options: ["The job description and your key experience", "A higher word count", "The word \"please\"", "A lower temperature"],
              answer: 0, explain: "Relevant background, like the job posting and your skills, lets the model tailor the letter." }
          ]
        },
        {
          id: "u2l4",
          title: "Format, Tone and Constraints",
          steps: [
            { type: "learn", title: "Ask for a format",
              text: "Say exactly how you want the output shaped: a table with named columns, numbered steps, a bulleted list, an email with a subject line, JSON, or a script with speaker names. Structured output is easier to read, check and reuse." },
            { type: "learn", title: "Set tone and audience",
              text: "Tone is the attitude of the writing, like friendly, formal, encouraging or persuasive. Match it to the audience. A message to a customer, a report for executives and a lesson for children each need a different tone and reading level." },
            { type: "learn", title: "Constraints",
              text: "Constraints are rules the output must follow: word or sentence limits, reading level, words to avoid, required keywords, or which sources to use. Clear constraints make the result easier to evaluate, because you can check whether each one was met.",
              code: "Write a product announcement.\nConstraints:\n- Exactly 3 sentences\n- 8th grade reading level\n- Mention the launch date: March 4\n- No exclamation points" },
            { type: "mcq", q: "\"Exactly 3 sentences, no exclamation points\" are examples of what?",
              options: ["Constraints", "Role", "Context", "Examples"],
              answer: 0, explain: "Rules the output must follow are constraints." },
            { type: "tf", q: "True or false: asking for a specific output format makes the result harder to evaluate.",
              answer: false, explain: "A clear format makes it easier to check whether the output did what you asked." },
            { type: "mcq", q: "Which tone fits a message telling a customer their order is delayed?",
              options: ["Apologetic and helpful", "Sarcastic", "Highly technical", "Casual slang"],
              answer: 0, explain: "A delayed order calls for an apologetic, helpful tone that explains next steps." }
          ]
        }
      ]
    },

    // ───────────────────────────── UNIT 3
    {
      id: "u3",
      title: "Prompting Techniques",
      icon: "🧠",
      color: "#10b981",
      lessons: [
        {
          id: "u3l1",
          title: "Zero-, One- and Few-Shot",
          steps: [
            { type: "learn", title: "Zero-shot",
              text: "Zero-shot prompting gives the task with no examples. It works well for simple, common tasks, like translate this sentence to Spanish." },
            { type: "learn", title: "One-shot and few-shot",
              text: "One-shot gives one example. Few-shot gives two or more examples of input and output, so the model copies the pattern, style or format. Few-shot is great when you want a specific format or tone that is hard to describe in words.",
              code: "Classify the support ticket as Hardware, Software or Account.\n\nTicket: My mouse stopped working. -> Hardware\nTicket: I forgot my password. -> Account\nTicket: Excel crashes on startup. -> Software\nTicket: My laptop screen is flickering. ->" },
            { type: "mcq", q: "The prompt above gives three labeled examples before the real question. What technique is that?",
              options: ["Few-shot prompting", "Zero-shot prompting", "Temperature tuning", "Role prompting"],
              answer: 0, explain: "Several worked examples before the task make it few-shot." },
            { type: "mcq", q: "When is zero-shot prompting usually enough?",
              options: ["For simple, common tasks", "When you need a very unusual custom format", "When the model keeps getting the style wrong", "Never"],
              answer: 0, explain: "Simple, well-known tasks rarely need examples." },
            { type: "fill", q: "Name the technique.",
              code: "A prompt with exactly one example is called\n___-shot prompting.",
              options: ["one", "zero", "few", "chain"], answer: "one",
              explain: "One example is one-shot. Zero examples is zero-shot. Two or more is few-shot." },
            { type: "tf", q: "True or false: few-shot examples can teach the model the format you want without long explanations.",
              answer: true, explain: "Models are good at copying patterns shown in examples." }
          ]
        },
        {
          id: "u3l2",
          title: "Role, Step-by-Step and Chaining",
          steps: [
            { type: "learn", title: "Role or persona prompting",
              text: "Role prompting assigns the AI a persona, like you are a patient math tutor, or you are a network engineer. The role shapes vocabulary, tone and the kind of detail in the answer." },
            { type: "learn", title: "Chain-of-thought",
              text: "Chain-of-thought prompting asks the model to work through a problem step by step before giving the final answer. This often improves results on math, logic and multi-step reasoning, and it lets you check the reasoning.",
              code: "A store sells pens at 3 for $2.\nHow much do 12 pens cost?\nThink step by step, then give the final answer\non its own line." },
            { type: "learn", title: "Prompt chaining",
              text: "Prompt chaining breaks a big job into smaller prompts, where each output feeds the next step. For example: first outline a report, then write each section, then edit for tone. Each step is easier to control and check than one giant prompt." },
            { type: "mcq", q: "Adding \"think step by step\" to a math word problem is an example of what?",
              options: ["Chain-of-thought prompting", "Few-shot prompting", "Negative prompting", "Lowering the temperature"],
              answer: 0, explain: "Asking for step-by-step reasoning is chain-of-thought prompting." },
            { type: "order", q: "Put this prompt chain for writing a report in order.",
              items: ["Brainstorm key points", "Create an outline", "Draft each section", "Edit for tone and length"],
              explain: "Each step builds on the output of the one before it." },
            { type: "mcq", q: "\"You are a patient tutor for adult learners\" uses which technique?",
              options: ["Role prompting", "Chain-of-thought", "Few-shot", "Prompt chaining"],
              answer: 0, explain: "Giving the AI a persona is role, or persona, prompting." }
          ]
        },
        {
          id: "u3l3",
          title: "Templates and Reusable Prompts",
          steps: [
            { type: "learn", title: "Prompt templates",
              text: "A prompt template is a reusable prompt with blanks, or variables, that you fill in each time. Templates keep results consistent across many uses, like writing many product descriptions in the same style.",
              code: "Write a {length}-word description of {product}\nfor {audience}. Tone: {tone}.\nEnd with one call to action." },
            { type: "learn", title: "Ask the model to ask you",
              text: "If you are not sure what details to give, ask the model to question you first: before you write, ask me up to 3 questions about anything you need to know. This pulls out missing context." },
            { type: "learn", title: "Self-check prompts",
              text: "You can ask the model to review its own draft against your requirements: check your answer against each constraint above and fix anything that does not meet it. This catches simple misses, but you still need to check the result yourself." },
            { type: "mcq", q: "What is the main benefit of a prompt template?",
              options: ["Consistent results across many similar tasks", "It removes the need to check output", "It guarantees facts are true", "It makes prompts longer"],
              answer: 0, explain: "Templates reuse a proven structure, so outputs stay consistent." },
            { type: "tf", q: "True or false: asking the model to ask you clarifying questions first can help you supply missing context.",
              answer: true, explain: "It surfaces details the model needs that you may have forgotten to include." },
            { type: "fill", q: "In a template, a placeholder like {audience} is called a ___.",
              code: "Write a {length}-word summary for {audience}.\nEach {...} is a ___.",
              options: ["variable", "token", "delimiter", "hallucination"], answer: "variable",
              explain: "Placeholders that change each time are variables." }
          ]
        }
      ]
    },

    // ───────────────────────────── UNIT 4
    {
      id: "u4",
      title: "Text, Image & Sound Prompts",
      icon: "🎨",
      color: "#f59e0b",
      lessons: [
        {
          id: "u4l1",
          title: "Prompting for Text",
          steps: [
            { type: "learn", title: "Text output",
              text: "Text models write emails, summaries, articles, scripts, code and more. For text prompts, focus on the task verb, audience, tone, length, format and source material. Common task verbs are summarize, explain, compare, rewrite, classify, extract and draft." },
            { type: "learn", title: "Rewrite and transform",
              text: "Some of the most useful text prompts transform text you already have: shorten this, make it more formal, translate it, turn these notes into an email, or pull all dates into a table. Paste the original and say exactly what to change.",
              code: "Rewrite the message below for a customer.\nKeep it under 80 words, warm and professional.\nKeep all the facts the same.\n\n\"\"\"\nur refund is processing, takes 5-7 biz days, sry\n\"\"\"" },
            { type: "mcq", q: "Which task verb fits \"pull every date and amount from this invoice into a table\"?",
              options: ["Extract", "Brainstorm", "Translate", "Persuade"],
              answer: 0, explain: "Pulling specific data out of text is extraction." },
            { type: "mcq", q: "Why does the rewrite prompt above say \"keep all the facts the same\"?",
              options: ["So the model changes the style without changing the meaning", "To make it longer", "To raise creativity", "It has no purpose"],
              answer: 0, explain: "It protects accuracy while the tone and wording change." },
            { type: "tf", q: "True or false: for a summary, pasting the source text gives better results than just naming the topic.",
              answer: true, explain: "Source text grounds the summary in real content and reduces made-up details." }
          ]
        },
        {
          id: "u4l2",
          title: "Prompting for Images",
          steps: [
            { type: "learn", title: "Image prompt elements",
              text: "Image generators respond to visual details. Strong image prompts describe: the subject, the action, the setting or background, the art style or medium, lighting, color palette, mood, camera angle or composition, and the aspect ratio. Image models need you to describe what you see, not explain why." },
            { type: "learn", title: "Example image prompt",
              text: "Notice how each phrase adds one visual decision.",
              code: "A golden retriever puppy (subject) chasing bubbles\n(action) in a sunny backyard garden (setting),\nwatercolor illustration (style), soft morning light\n(lighting), pastel colors (palette), playful mood,\nlow-angle view, vertical 9:16 (aspect ratio)" },
            { type: "learn", title: "Negative prompts and iteration",
              text: "Many image tools accept a negative prompt: things to leave out, like no text, no watermark, no extra fingers. Image results vary a lot, so generate several versions, pick the closest, and change one detail at a time, like the lighting or the style, to see its effect." },
            { type: "mcq", q: "\"Soft morning light\" describes which image prompt element?",
              options: ["Lighting", "Subject", "Aspect ratio", "Negative prompt"],
              answer: 0, explain: "It sets the lighting of the scene." },
            { type: "fill", q: "Choose the aspect ratio for a phone-screen vertical image.",
              code: "A cozy coffee shop interior, warm lighting,\nflat illustration style, aspect ratio ___",
              options: ["9:16", "16:9", "warm", "flat"], answer: "9:16",
              explain: "9:16 is vertical, like a phone screen. 16:9 is wide, like a TV." },
            { type: "mcq", q: "What is a negative prompt used for?",
              options: ["Listing things to leave out of the image", "Making the image darker", "Writing a sad caption", "Lowering the resolution"],
              answer: 0, explain: "A negative prompt names unwanted elements, like text or watermarks." },
            { type: "tf", q: "True or false: when refining an image prompt, changing one detail at a time makes it easier to see what each change does.",
              answer: true, explain: "Changing one variable at a time shows the effect of each change." }
          ]
        },
        {
          id: "u4l3",
          title: "Prompting for Sound",
          steps: [
            { type: "learn", title: "Music and sound effects",
              text: "Audio generators create music, sound effects and voices. For music, describe genre, mood, tempo in beats per minute, or BPM, instruments, length, and where it will be used. For sound effects, describe the source, the setting, distance and duration.",
              code: "Upbeat lo-fi hip hop background track, 85 BPM,\nmellow piano and soft drums, no vocals, 30 seconds,\nfor a study video, loopable ending" },
            { type: "learn", title: "Voice and text-to-speech",
              text: "For text-to-speech or AI voices, describe the voice: gender or age range, accent, pace, emotion and style, like calm narrator or excited sports announcer. Write the script the way it should be spoken, with punctuation that shows pauses, and spell out tricky words, numbers and acronyms." },
            { type: "learn", title: "Same idea, three outputs",
              text: "Adjusting a prompt for output type means keeping the goal and changing the details that matter for that medium. Text needs structure and wording. Images need visual details. Sound needs tempo, instruments, voice and timing.",
              code: "GOAL: Promote a fall bake sale\nTEXT : 50-word flyer blurb, cheerful, include date\nIMAGE: pumpkin pies on a rustic table, autumn leaves,\n       warm lighting, photo style, 1:1\nSOUND: 15-second cheerful acoustic jingle, 110 BPM,\n       ukulele and hand claps" },
            { type: "mcq", q: "\"110 BPM\" in a music prompt describes what?",
              options: ["Tempo", "Volume", "Aspect ratio", "File size"],
              answer: 0, explain: "BPM, beats per minute, sets the tempo, or speed, of the music." },
            { type: "mcq", q: "Which detail matters most for a text-to-speech voice prompt?",
              options: ["Voice style, pace and emotion", "Color palette", "Camera angle", "Column headers"],
              answer: 0, explain: "Voice prompts are about how it sounds: style, pace, accent and emotion." },
            { type: "order", q: "Match the order: text, image, sound. Put the key details in that order.",
              items: ["Word count and tone", "Lighting and art style", "Tempo and instruments"],
              explain: "Text cares about wording and tone, images about visuals, and sound about tempo and instruments." },
            { type: "tf", q: "True or false: you can use the exact same prompt wording for text, image and music tools and get equally good results.",
              answer: false, explain: "Each medium needs its own details. Adjust the prompt for the output type." }
          ]
        }
      ]
    },

    // ───────────────────────────── UNIT 5
    {
      id: "u5",
      title: "Evaluating & Improving Prompts",
      icon: "📊",
      color: "#ef4444",
      lessons: [
        {
          id: "u5l1",
          title: "Judging AI Output",
          steps: [
            { type: "learn", title: "Evaluation criteria",
              text: "To evaluate output, check it against clear criteria. Common ones are: Relevance, does it answer the actual task. Accuracy, are the facts correct. Completeness, are all requirements covered. Clarity, is it easy to understand. Format, does it match what you asked. Tone, does it fit the audience. And for images and sound: does it match the description and the intended use." },
            { type: "learn", title: "Use a simple rubric",
              text: "A rubric lists each criterion and a score. Scoring before and after you change a prompt shows whether the change actually helped.",
              code: "Criterion      | Prompt v1 | Prompt v2\n---------------|-----------|----------\nRelevance      |    3/5    |   5/5\nAccuracy       |    4/5    |   5/5\nFormat         |    2/5    |   5/5\nTone           |    3/5    |   4/5" },
            { type: "learn", title: "Verify facts",
              text: "Always check names, numbers, dates, quotes, citations and technical steps against trusted sources. The model can be confident and wrong. Human review is the final quality gate." },
            { type: "mcq", q: "The output is well written but never answers the question that was asked. Which criterion failed?",
              options: ["Relevance", "Format", "Grammar", "Length"],
              answer: 0, explain: "Not addressing the task is a relevance problem." },
            { type: "mcq", q: "You asked for 5 bullet points and got 3 paragraphs. Which criterion failed?",
              options: ["Format", "Accuracy", "Tone", "Relevance"],
              answer: 0, explain: "The output did not follow the requested structure, so format failed." },
            { type: "tf", q: "True or false: scoring output with the same rubric before and after a prompt change helps show if the change improved it.",
              answer: true, explain: "A consistent rubric makes the comparison fair and measurable." }
          ]
        },
        {
          id: "u5l2",
          title: "The Refinement Loop",
          steps: [
            { type: "learn", title: "Iterate",
              text: "Refining prompts is a loop. Write a prompt, run it, evaluate the output against your criteria, find what went wrong, change the prompt to fix that specific problem, and test again. Keep notes on what you changed and why." },
            { type: "learn", title: "Match the fix to the problem",
              text: "Too generic: add context and specifics. Too long: add a word limit. Wrong format: describe or show the format. Wrong tone: name the audience and tone. Made-up facts: give source text and allow I don't know. Inconsistent results: lower the temperature or add examples." },
            { type: "learn", title: "Example refinement",
              text: "Each version fixes one problem found in the last output.",
              code: "v1: Write a social post about our app.\n    -> too long, generic\nv2: Write a 40-word Instagram caption about our\n    budgeting app for college students.\n    -> good length, tone too formal\nv3: ...same, casual and upbeat, 2 emojis,\n    end with \"Link in bio.\"\n    -> meets all criteria" },
            { type: "order", q: "Put the prompt refinement loop in order.",
              items: ["Write the prompt", "Run it and get output", "Evaluate against criteria", "Identify the problem", "Revise the prompt and test again"],
              explain: "Write, run, evaluate, diagnose, revise, then repeat." },
            { type: "mcq", q: "The output keeps inventing statistics. What is the best fix?",
              options: ["Provide source data and tell it to use only that data", "Raise the temperature", "Ask for a longer answer", "Remove the audience"],
              answer: 0, explain: "Grounding the model in real data stops it from inventing numbers." },
            { type: "mcq", q: "You run the same prompt five times and get very different formats. What should you try?",
              options: ["Add an example of the format and lower the temperature", "Make the prompt vaguer", "Raise the temperature", "Remove the format request"],
              answer: 0, explain: "Examples and lower temperature both make output more consistent." },
            { type: "tf", q: "True or false: changing many things in a prompt at once makes it easy to tell which change helped.",
              answer: false, explain: "Change one or two things at a time so you know what made the difference." }
          ]
        },
        {
          id: "u5l3",
          title: "Comparing Prompts",
          steps: [
            { type: "learn", title: "Side-by-side testing",
              text: "To compare prompts fairly, keep the same model, the same settings and the same goal, and change only the prompt. Run each version, score the outputs with the same rubric, and pick the winner. This is sometimes called A/B testing a prompt." },
            { type: "learn", title: "Explain why it worked",
              text: "Good evaluation does not just say v2 was better. It explains why: v2 named the audience, so the reading level dropped. v2 gave an example, so the format matched. Linking each change to its result shows you understand prompt engineering, not just luck." },
            { type: "mcq", q: "To fairly compare two prompts, what should stay the same?",
              options: ["The model, settings and goal", "Nothing at all", "Only the length", "The prompt wording"],
              answer: 0, explain: "Change only the prompt, so differences in output come from the prompt." },
            { type: "mcq", q: "Which evaluation statement is strongest?",
              options: ["Version 2 was better because naming the audience as beginners removed jargon and raised the clarity score from 2 to 5.", "Version 2 was better.", "I liked version 2.", "Version 2 felt nicer."],
              answer: 0, explain: "It links a specific prompt change to a measured result." },
            { type: "tf", q: "True or false: A/B testing a prompt means running two versions and comparing results with the same criteria.",
              answer: true, explain: "That is exactly what A/B testing a prompt means." }
          ]
        }
      ]
    },

    // ───────────────────────────── UNIT 6
    {
      id: "u6",
      title: "Acing the Performance Assessment",
      icon: "🏆",
      color: "#ec4899",
      lessons: [
        {
          id: "u6l1",
          title: "How a PA Works",
          steps: [
            { type: "learn", title: "Performance Assessment basics",
              text: "D685 is assessed with a Performance Assessment, or PA. That means you submit written work, not a timed exam, and evaluators grade it against a rubric. If something does not pass, you get feedback, revise it, and resubmit. Always read the task directions and rubric on your course page first, because they decide what counts." },
            { type: "learn", title: "Read the rubric like a checklist",
              text: "Turn every rubric line into a checkbox. If the rubric asks you to explain how you adjusted a prompt for an image, there must be a clear section that does exactly that. Use headings that match the rubric wording, so the evaluator can find each part fast." },
            { type: "learn", title: "Show your work",
              text: "For prompt tasks, a strong submission usually shows: the original prompt, the output it produced, your evaluation of that output, the revised prompt, the new output, and an explanation of why the change worked. Screenshots or pasted outputs make your evidence clear. Follow your course page's exact requirements." },
            { type: "mcq", q: "What should you read first before starting the D685 task?",
              options: ["The task directions and rubric on the course page", "Random forum posts", "Only the course title", "Nothing, just start writing"],
              answer: 0, explain: "The official directions and rubric define what you are graded on." },
            { type: "tf", q: "True or false: a Performance Assessment can usually be revised and resubmitted after evaluator feedback.",
              answer: true, explain: "PAs are returned with feedback and can be revised. Check your course page for details." },
            { type: "order", q: "Put a strong prompt-evidence section in order.",
              items: ["Original prompt", "Original output", "Evaluation of the output", "Revised prompt", "New output and why it improved"],
              explain: "Show the before, judge it, show the after, then explain the improvement." }
          ]
        },
        {
          id: "u6l2",
          title: "Writing It Up",
          steps: [
            { type: "learn", title: "Use the course vocabulary",
              text: "Name the techniques you used: scope, specificity, context, role, few-shot, chain-of-thought, constraints, negative prompt, aspect ratio, tempo. Using correct terms shows the evaluator you understand the concepts, not just the tool." },
            { type: "learn", title: "Be specific in your analysis",
              text: "Weak: the new prompt was better. Strong: adding the audience, first-time home buyers, and a 150-word limit made the output shorter and removed jargon, so it now meets the clarity and length requirements. Every claim should point to a change and a result." },
            { type: "learn", title: "Academic integrity",
              text: "Write the explanations in your own words. Use AI outputs as the evidence you are asked to evaluate, and follow WGU's rules on AI use and citing sources. Paid answer keys or copied submissions break WGU's academic integrity policy and can be flagged." },
            { type: "mcq", q: "Which sentence would score best in an evaluation section?",
              options: ["Adding three example captions made the output match the casual tone and length, meeting the format requirement.", "The AI did great.", "I think it is fine.", "It worked."],
              answer: 0, explain: "It names the change, the effect, and the requirement it met." },
            { type: "mcq", q: "Why use terms like few-shot and constraints in your write-up?",
              options: ["They show you understand and applied the course concepts", "They make it longer", "Evaluators need code words", "They are required in every sentence"],
              answer: 0, explain: "Correct terminology connects your work to the competencies being assessed." },
            { type: "tf", q: "True or false: copying an answer from an exam-dump site is an acceptable way to finish a PA.",
              answer: false, explain: "That violates academic integrity. Use resources to learn, then do the work yourself." }
          ]
        }
      ]
    }
  ],

  glossary: [
    ["A/B testing", "Running two prompt versions and comparing results with the same criteria."],
    ["Aspect ratio", "Width to height shape of an image or video, like 9:16 vertical or 16:9 wide."],
    ["Bias", "Unfair or stereotyped patterns in AI output, learned from training data."],
    ["BPM", "Beats per minute: the tempo of music in a sound prompt."],
    ["Chain-of-thought", "Asking the model to reason step by step before answering."],
    ["Constraints", "Rules the output must follow, like length, tone or words to avoid."],
    ["Context", "Background information the model needs: audience, purpose, source material."],
    ["Context window", "Everything the model can see at once: prompt, chat history and reply."],
    ["Delimiter", "Markers like triple quotes or tags that separate source text from instructions."],
    ["Few-shot", "Prompting with two or more examples of the desired input and output."],
    ["Format", "The shape of the output: table, bullets, email, JSON, script."],
    ["Generative AI", "AI that creates new text, images, sound or code from a prompt."],
    ["Grounding", "Giving the model source material and telling it to answer only from that."],
    ["Hallucination", "Confident output that is false or made up."],
    ["Iteration", "Repeating the write, test, evaluate, revise loop to improve a prompt."],
    ["LLM", "Large language model: predicts likely next tokens from training data."],
    ["Negative prompt", "In image tools, the list of things to leave out."],
    ["One-shot", "Prompting with exactly one example."],
    ["Performance Assessment", "WGU written task graded by evaluators with a rubric; can be resubmitted."],
    ["Prompt", "The instruction or input given to a generative AI model."],
    ["Prompt chaining", "Splitting a big task into steps where each output feeds the next prompt."],
    ["Prompt engineering", "Designing and refining prompts to get useful, accurate output."],
    ["Prompt template", "A reusable prompt with variables you fill in each time."],
    ["Role prompting", "Assigning the AI a persona, like you are a math tutor."],
    ["Rubric", "A list of criteria and scores used to judge output or a submission."],
    ["Scope", "How broad or narrow the task is."],
    ["Specificity", "Using concrete details and numbers instead of vague words."],
    ["Temperature", "Setting for randomness: low is focused and consistent, high is creative."],
    ["Text-to-speech", "AI that turns written text into a spoken voice."],
    ["Token", "A chunk of text a model reads or writes, about 3/4 of an English word."],
    ["Zero-shot", "Prompting with no examples."]
  ]
};

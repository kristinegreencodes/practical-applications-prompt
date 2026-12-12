# Promptly – D685 Practical Applications of Prompt

A Mimo-style Linux study app for WGU **D685 Practical Applications of Prompt**. Text-to-speech is **on by default**.

## What's inside
- **6 units, 18 bite-sized lessons:** Why Prompt Engineering Matters · Scope, Specificity & Context · Prompting Techniques · Text, Image & Sound Prompts · Evaluating & Improving Prompts · Acing the Performance Assessment
- Mimo-style lesson path with learn cards, multiple choice, true/false, fill-in-the-prompt-blank and put-in-order questions
- Real example prompts (weak vs. strong, image prompts, music prompts, refinement versions, rubrics)
- Missed questions come back at the end of the lesson
- XP, daily streak and hearts (hearts refill daily, and each correct Practice answer gives one back)
- **Practice:** Quick 10, 30-question practice exam, mistakes review, and practice by unit
- Glossary with search
- **Text-to-speech:** reads every card and question aloud by default. 🔊 button in the top bar to mute; speed, voice engine and auto-read in Settings

## Install

**Debian / Ubuntu / Mint (.deb)** – installs the `espeak-ng` voice automatically:
```bash
sudo apt install ./Promptly-D685-1.0.0.deb
```

**Any distro (AppImage):**
```bash
chmod +x Promptly-D685-1.0.0.AppImage
./Promptly-D685-1.0.0.AppImage
```
For speech with the AppImage, install a voice engine if you don't have one: `sudo apt install espeak-ng`, or `sudo dnf install espeak-ng`.

To build fresh copies: **Actions → Build Linux app → Run workflow**, then download `Promptly-linux` from the finished run. Pushing a `v*` tag also attaches them to a GitHub Release.

## Run from source
```bash
npm install
npm start          # run
npm run dist       # build AppImage + .deb into dist/
```

## Keyboard
`1`–`4` pick an answer · `Enter` check/continue · `Esc` stop speaking

Study content is based on the D685 competencies (prompt scope, specificity and context; adjusting prompts for text, image and sound; evaluating and improving prompts). Always check your WGU course page for the current task directions and rubric.

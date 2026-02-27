Convert the existing project into a fully functional AI-powered platform titled:

PREPQUIX – AI Personalized Entrance Exam Coach

The platform must act as an intelligent adaptive learning agent that provides personalized preparation for competitive entrance exams.

--------------------------------------------------

CORE SYSTEM OBJECTIVE

Students select their entrance exam and PrepQuix becomes an AI mentor that:

- conducts real mock tests
- analyzes performance accurately
- detects weak topics
- explains mistakes
- generates a personalized 7-day revision strategy
- recommends study resources
- guides solving approach for every question

--------------------------------------------------

SUPPORTED ENTRANCE EXAMS

Allow user to SELECT exam during signup or dashboard:

JEE
NEET
GATE
CAT

After selection dynamically change UI theme, subjects, mock tests and resources.

--------------------------------------------------

AUTHENTICATION

Create Login & Signup:

- Username + Password
- No email verification
- Store exam preference
- Redirect to personalized dashboard

--------------------------------------------------

AI BOT (IMPORTANT FEATURE)

Insert AI Study Coach chatbot inside dashboard.

Bot name: PrepQuix AI Coach

Capabilities:
- explain concepts
- solve doubts
- give revision advice
- suggest study strategy
- motivate students

Students can ask:
"Explain thermodynamics"
"Give CAT preparation tips"
"How to improve accuracy?"

AI responds contextually based on selected exam.

--------------------------------------------------

REAL MOCK TEST ENGINE

Replace demo questions.

Use real exam patterns:

JEE:
90 Questions
Physics / Chemistry / Mathematics

NEET:
180 Questions
Physics / Chemistry / Biology

GATE:
65 Questions

CAT:
66 Questions
VARC / DILR / Quant

Implement:
- timer
- question palette
- section navigation
- auto submit
- answer storage

--------------------------------------------------

PREVIOUS YEAR QUESTIONS DATASET ⭐

Insert datasets containing previous year questions.

Create structured dataset:

exam
subject
topic
difficulty
question
options
correct_answer
solution

Load questions dynamically from dataset instead of hardcoded values.

--------------------------------------------------

ACCURATE RESULT ENGINE ⭐

Fix inaccurate results.

Calculate:

- total marks
- correct answers
- accuracy percentage
- subject-wise performance
- topic mastery score
- weak topic ranking

Store results in database.

--------------------------------------------------

QUESTION APPROACH SYSTEM ⭐

For EVERY question display:

- step-by-step solution
- solving approach
- concept used
- shortcut method
- common mistake explanation
- exam strategy tip

--------------------------------------------------

AI PERFORMANCE ANALYSIS

After mock test:

AI must:
- detect weak concepts
- identify repeated errors
- calculate readiness score
- build student knowledge profile

--------------------------------------------------

PERSONALIZED 7-DAY REVISION PLAN ⭐

Generate exactly 7-day adaptive revision plan:

Day 1–7:
- weak topic revision
- practice questions
- concept strengthening
- time allocation

Update plan after every new test.

--------------------------------------------------

RESOURCES MODULE

Resources must be accessible anytime.

Provide:

- study notes
- formula sheets
- practice PDFs
- previous papers
- curated YouTube lectures
- revision summaries

Resources filtered automatically based on exam + weak topics.

--------------------------------------------------

FLASHCARDS & FLOWCHARTS

Generate automatically:

- formula flashcards
- concept memory cards
- topic flowcharts

for quick revision.

--------------------------------------------------

SMART DASHBOARD

Show:

- accuracy graphs
- weak topic heatmap
- progress tracking
- revision completion
- mock test history
- AI readiness prediction

--------------------------------------------------

REMINDER SYSTEM

Allow user to:
- set study reminders
- revision alerts
- mock test schedules

--------------------------------------------------

PDF REPORT

Generate downloadable report:

PrepQuix Performance Report including:
- score
- weak topics
- AI feedback
- 7-day revision plan
- improvement suggestions

--------------------------------------------------

UI DESIGN

Title everywhere:
PREPQUIX

Theme:
Pastel academic colors
Soft blue
Lavender
Mint green
Off-white

Fully laptop responsive.

--------------------------------------------------

PROJECT STRUCTURE

frontend/
backend/
datasets/
uploads/
reports/
resources/

Ensure routing works correctly and application runs inside Replit Preview without errors.
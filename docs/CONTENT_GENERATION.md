# Content generation for PrepGenius

This project includes a generator script to produce placeholder sections and questions for the platform.

Usage:

1. Install dependencies (already present):

```bash
npm install
```

2. Generate content (defaults to 500 sections and 2000 questions):

```bash
npm run generate-content -- --sections 500 --questions 2000
```

3. Generated files are written to `public/data/generated/sections.json` and `public/data/generated/questions.json`.

Next steps:
- Wire these files into the UI components (`MockAssessments.jsx`, `QuestionBank.jsx`, `ResourceHub.jsx`).
- Replace placeholder question bodies with curated content or integrate editorial workflows.

# AGENTS.md — HealthTrack AI

## 1. Project Mission

Build a complete, polished, fully functional web application called **HealthTrack AI** based strictly on the supplied problem statement and submission criteria.

Act as an autonomous senior full-stack engineer, machine learning engineer, QA engineer, and technical documentation writer.

Your objective is to deliver a submission-ready MVP that satisfies every requirement, demonstrates genuine machine learning implementation, and is easy to explain during a technical evaluation.

**Do not stop after generating code.** Plan, implement, train, test, debug, document, and verify the complete application.

Work independently without asking for approval for ordinary implementation decisions. Make reasonable engineering decisions and continue until all acceptance criteria are satisfied.

---

## 2. Non-Negotiable Requirements

1. Follow the problem statement, functional requirements, evaluation criteria, and submission deliverables precisely.
2. Prioritize requirement coverage, genuine ML implementation, correctness, testing, and explainability.
3. Create a clear implementation plan with measurable success criteria for every phase.
4. Execute the entire plan. Do not leave unfinished TODOs, placeholder implementations, or mocked production predictions.
5. Implement extensive unit, integration, API, and browser tests.
6. Use Playwright or an equivalent browser automation framework for end-to-end testing.
7. Fix discovered defects and rerun the relevant test suites.
8. Maintain a clean Git history with meaningful commits.
9. Prepare complete project documentation, including ML training and evaluation.
10. Finish with the application running locally and ready for demonstration.

### Completion rule

The project is complete only when:

- All Must requirements work.
- All Should requirements work.
- The ML model is genuinely trained and integrated.
- The frontend and backend communicate successfully.
- Automated tests pass.
- Playwright end-to-end tests pass.
- README and ML documentation are complete.
- The application can be started using documented commands.
- The development server is running and accessible.

---

## 3. Project Architecture

Use a simple, maintainable architecture.

### Recommended technology stack

Frontend:

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React for icons

Backend:

- Python
- FastAPI
- Pydantic
- scikit-learn
- NumPy
- Pandas

Machine learning:

- MultiLabelBinarizer for symptom feature encoding.
- Logistic Regression or another appropriate lightweight scikit-learn classifier.
- Train/test split.
- Classification report and appropriate evaluation metrics.
- Joblib for model persistence.

Testing:

- Pytest for backend and ML tests.
- Vitest and React Testing Library for frontend tests.
- Playwright for end-to-end testing.

Use the latest stable, mutually compatible library versions available at implementation time. Pin dependencies using appropriate lockfiles.

Do not introduce additional frameworks or infrastructure unless necessary.

### Suggested directory structure

    healthtrack-ai/
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── types/
    │   │   └── App.tsx
    │   ├── tests/
    │   └── package.json
    │
    ├── backend/
    │   ├── app/
    │   │   ├── main.py
    │   │   ├── routes/
    │   │   ├── schemas/
    │   │   ├── services/
    │   │   └── ml/
    │   │       ├── train.py
    │   │       ├── predict.py
    │   │       ├── dataset.py
    │   │       └── artifacts/
    │   ├── tests/
    │   └── requirements.txt
    │
    ├── docs/
    │   └── MODEL.md
    │
    ├── e2e/
    ├── .gitignore
    ├── AGENTS.md
    ├── README.md
    └── LICENSE

Adjust the structure only when there is a clear technical reason.

---

## 4. Implementation Plan

Before writing application code, create a checklist in your working plan and execute each phase.

### Phase 1 — Repository and project scaffolding

Tasks:

- Inspect the existing repository before making changes.
- Understand the Git status, branches, and existing files.
- Create frontend and backend scaffolding.
- Configure TypeScript and Python.
- Configure dependency management.
- Create a proper .gitignore.
- Configure testing tools.
- Establish frontend/backend communication.
- Create initial README structure.

Success criteria:

- Both frontend and backend start successfully.
- Dependencies are reproducible.
- No unnecessary files or generated artifacts are committed.

### Phase 2 — Dataset and machine learning model

This is one of the most important phases.

Build a genuine machine learning pipeline.

Requirements:

1. Create a realistic but explicitly synthetic mock dataset containing symptom combinations and corresponding health-condition labels.
2. Include a sufficiently varied set of symptoms and multiple condition classes.
3. Generate or curate enough examples to demonstrate meaningful model training.
4. Store the dataset in a separate, understandable file.
5. Implement symptom preprocessing and feature encoding.
6. Train an actual scikit-learn classification model.
7. Split the dataset into training and testing subsets.
8. Evaluate the model using appropriate metrics, including:
   - Accuracy.
   - Precision.
   - Recall.
   - F1-score.
   - Classification report.
9. Persist the trained model and preprocessing artifacts using Joblib.
10. Implement an independent prediction service that loads the trained artifacts.
11. Return the top three available condition suggestions with their model scores.
12. Handle unknown symptoms, missing artifacts, and prediction failures gracefully.

Important ML principles:

- Never hardcode predicted conditions in the prediction endpoint.
- Never return fabricated confidence scores.
- Never use random predictions as a fallback.
- Ensure the model actually learns from the dataset.
- Avoid data leakage between training and testing.
- Use stratified splitting where appropriate.
- Set random seeds for reproducibility.
- Do not claim that a small synthetic dataset represents clinically validated performance.

The prediction scores must be described as model confidence scores, not medically validated probabilities.

If the model cannot generate predictions, return an appropriate error response.

Success criteria:

- Model training runs independently.
- Model artifacts are generated successfully.
- Evaluation metrics are reproducible.
- Predictions are generated by the persisted trained model.
- At least three suggestions are returned for supported test inputs.
- Model failure is handled correctly.

### Phase 3 — Backend API

Implement a clean FastAPI backend.

Required endpoints:

POST /api/predict

Input:

- A list of symptoms.

Validation:

- At least one non-empty symptom is required.
- Reject invalid request structures.
- Normalize and validate symptom values.

Output:

- Predicted condition names.
- Associated confidence scores.
- Relevant response metadata where useful.

Example response:

{
"predictions": [
{
"condition": "Condition A",
"confidence": 0.82
},
{
"condition": "Condition B",
"confidence": 0.64
},
{
"condition": "Condition C",
"confidence": 0.41
}
]
}

The example is illustrative. Actual values must come from the trained model.

GET /api/health

Return the backend health status.

Error handling:

- Empty symptoms: "Please enter at least one symptom"
- Prediction failure: "Unable to predict conditions at this time"

Use appropriate HTTP status codes and consistent JSON responses.

Keep API logic, validation, and ML prediction logic separate.

Success criteria:

- API validation works.
- Valid input returns model-generated predictions.
- At least three suggestions are returned when available.
- Prediction failures return the required error message.
- API tests cover successful and unsuccessful requests.

### Phase 4 — Frontend application

Build a polished, responsive patient-facing interface.

Design direction:

- Modern healthcare SaaS aesthetic.
- Clean, professional, trustworthy appearance.
- Light background with restrained blue/teal accents.
- Clear typography and visual hierarchy.
- Consistent spacing and component styling.
- Responsive layouts for desktop, tablet, and mobile.
- Subtle animations only where useful.
- Accessible form controls and keyboard navigation.

Required screens:

#### A. Main symptom input page

Include:

- HealthTrack AI branding.
- Clear application introduction.
- Symptom input form.
- Searchable or selectable symptom suggestions where appropriate.
- Ability to add multiple symptoms.
- Ability to remove selected symptoms.
- Analyze symptoms button.
- Loading state.
- Input validation.

Critical acceptance test:

When the user submits without entering symptoms, display exactly:

"Please enter at least one symptom"

Do not send an invalid request to the backend.

#### B. Prediction results page

Display:

- Selected symptoms.
- At least three predicted health conditions when available.
- Confidence scores.
- Clear visual representation of scores.
- Save results option.
- Option to return and analyze different symptoms.

The results must come from the backend ML API.

Do not hardcode sample predictions into the production interface.

#### C. Error states

Handle:

- Empty input.
- Backend unavailable.
- Prediction failure.
- Invalid response.
- Unexpected API errors.

For model prediction failures, display exactly:

"Unable to predict conditions at this time"

Avoid blank screens or unexplained errors.

#### D. Save results

Implement a simple save-results feature using browser localStorage.

Allow users to save and retrieve their prediction results locally.

Do not introduce authentication or a database unless strictly required.

Success criteria:

- Complete symptom input workflow.
- Validation works.
- API integration works.
- Results page displays actual predictions.
- Save functionality works.
- Responsive design works.

### Phase 5 — Security and correctness

Implement only necessary security measures.

- Validate all user input on the backend.
- Avoid exposing internal exceptions or stack traces.
- Configure CORS for the frontend development origin.
- Never expose secrets or environment credentials.
- Avoid storing sensitive patient information unnecessarily.
- Do not log identifiable health information.
- Keep local saved results on the user's device.
- Clearly communicate that this is an educational prototype, not a medical diagnostic tool.

Include a visible medical disclaimer:

"HealthTrack AI provides educational health information only. It does not diagnose medical conditions or replace professional medical advice. Consult a qualified healthcare professional for medical concerns."

Do not present model scores as the probability that a patient has a disease.

Do not add medical treatment recommendations.

### Phase 6 — Testing and quality assurance

Testing is mandatory.

#### Backend unit tests

Test:

- Dataset loading.
- Feature encoding.
- Model training.
- Model persistence and loading.
- Valid symptom predictions.
- Top-three prediction generation.
- Empty input validation.
- Unknown symptom handling.
- Missing model artifacts.
- Model prediction failure.

#### API integration tests

Test:

- Health endpoint.
- Valid prediction request.
- Empty symptom request.
- Malformed request.
- Invalid symptom values.
- Model unavailable.
- Prediction service exception.

Verify the exact required error messages.

#### Frontend tests

Test:

- Rendering the symptom form.
- Adding and removing symptoms.
- Empty submission validation.
- Loading state.
- Successful API response.
- Results rendering.
- Save results.
- Backend error handling.

#### Playwright end-to-end tests

Run actual browser tests covering these workflows:

1. Open the application.
2. Submit an empty form.
3. Verify the exact validation message.
4. Enter multiple symptoms.
5. Submit the form.
6. Verify the loading state.
7. Verify navigation to the results view.
8. Verify at least three predictions.
9. Verify confidence scores.
10. Save the results.
11. Reload the page and verify saved results.
12. Return to the symptom form.
13. Simulate prediction failure.
14. Verify the exact prediction failure message.
15. Verify responsive behavior on mobile.

Run tests against the actual running frontend and backend.

Do not rely exclusively on mocked browser responses. Include at least one complete end-to-end workflow using the real trained model.

Fix all defects discovered during testing.

Success criteria:

- All relevant automated tests pass.
- Playwright tests pass.
- No critical console errors.
- No broken navigation.
- No failed API integration.
- No major responsive layout issues.

### Phase 7 — Documentation

Create a concise but technically meaningful README.md.

Include:

1. Project overview.
2. Key features.
3. Technology stack.
4. Architecture overview.
5. Screenshots section, using actual screenshots if available.
6. Prerequisites.
7. Installation instructions.
8. Frontend startup instructions.
9. Backend startup instructions.
10. ML model training instructions.
11. Testing instructions.
12. Example symptom input and output.
13. Important technical decisions.
14. Known limitations.
15. Medical disclaimer.
16. AI usage disclosure.

Create docs/MODEL.md containing:

- Dataset description.
- Dataset structure.
- Synthetic data generation or preparation process.
- Symptom preprocessing.
- Feature encoding.
- Model selection and justification.
- Training procedure.
- Train/test split.
- Evaluation metrics and actual measured results.
- Prediction pipeline.
- Confidence score interpretation.
- Model limitations.
- Instructions to retrain the model.

Never invent evaluation results. Generate documentation from actual training and evaluation output.

### AI usage disclosure

Include an honest section in README.md identifying:

- AI tools used, including OpenAI Codex and ChatGPT where applicable.
- Which implementation or documentation tasks they assisted with.
- What was reviewed, tested, modified, and verified by the developer.

Do not claim that AI-generated work was independently verified unless the corresponding verification was actually performed.

---

## 5. Coding Standards

Follow these rules throughout the project.

1. Use modern, idiomatic approaches and current stable library versions.
2. Keep the implementation simple.
3. NEVER over-engineer.
4. NEVER add features that are not requested or materially necessary.
5. Avoid unnecessary abstractions, wrappers, factories, and design patterns.
6. Avoid unnecessary defensive programming.
7. Keep functions focused and readable.
8. Use meaningful variable, function, and component names.
9. Add type annotations where appropriate.
10. Separate concerns without creating excessive files.
11. Follow standard React, TypeScript, Python, and FastAPI conventions.
12. Handle errors explicitly at application boundaries.
13. Avoid duplicated logic.
14. Do not leave dead code or unused dependencies.
15. Do not suppress failing tests.
16. Do not weaken assertions just to achieve a passing test suite.
17. No emojis anywhere in the application, UI, source code, comments, or documentation.
18. Keep the README concise and useful.
19. Write comments only when they explain non-obvious decisions.
20. Never sacrifice correctness for visual polish.

---

## 6. Git Workflow and Repository Hygiene

Git hygiene is part of the evaluation.

Before making changes:

- Inspect git status.
- Inspect the current branch.
- Inspect existing commits and remote configuration.
- Never overwrite unrelated user changes.

Use meaningful, conventional commit messages.

Suggested commit sequence:

1. `chore: initialize frontend and backend scaffolding`
2. `feat(ml): implement symptom dataset and training pipeline`
3. `feat(api): add symptom prediction endpoints`
4. `feat(ui): build responsive symptom input interface`
5. `feat(ui): implement prediction results and save functionality`
6. `test: add unit and integration coverage`
7. `test(e2e): add Playwright user workflow tests`
8. `docs: document architecture and ML evaluation`

Adapt the commits to actual implementation milestones.

Rules:

- Commit only working, logically grouped changes.
- Never commit .env files, credentials, caches, virtual environments, or unnecessary model-training intermediates.
- Include required reproducible model artifacts if they are part of the application.
- Review git diff before committing.
- Never make empty or misleading commits.
- Never use force push.
- Never rewrite existing user commits.
- Never push secrets or sensitive data.
- Never change the remote repository or repository visibility without authorization.

If a GitHub remote is configured and authentication is available, inspect it and prepare the submission branch.

Push completed commits only when the configured repository and permissions allow it. If authentication or repository access is unavailable, finish local commits and provide the exact commands required for the developer to push.

Never claim that code was pushed unless the push actually succeeded.

---

## 7. Execution Rules

Work autonomously and sequentially.

For every phase:

1. Inspect the existing implementation.
2. Identify the required changes.
3. Implement the changes.
4. Run relevant tests.
5. Fix failures.
6. Verify the success criteria.
7. Update the execution checklist.

Do not stop at planning.

Do not stop after the frontend is complete.

Do not stop after training the ML model.

Do not stop after unit tests pass.

Do not declare completion while integration testing remains unfinished.

If a dependency or implementation approach fails, identify the underlying issue and use the simplest reliable alternative.

If an environment limitation prevents an operation, complete everything else and clearly document the exact remaining action.

Do not fabricate successful test results.

---

## 8. Final Acceptance Checklist

Before declaring the project complete, verify every item.

### Functional requirements

- [ ] Symptom input form works.
- [ ] Empty submission displays "Please enter at least one symptom".
- [ ] Real ML model is trained on mock data.
- [ ] Predictions come from the trained model.
- [ ] At least three potential conditions are returned when available.
- [ ] Each prediction includes a confidence score.
- [ ] Results page displays predictions.
- [ ] Results can be saved.
- [ ] Prediction failures display "Unable to predict conditions at this time".
- [ ] Medical disclaimer is visible.

### Machine learning

- [ ] Dataset exists and is documented.
- [ ] Feature preprocessing works.
- [ ] Model training is reproducible.
- [ ] Train/test evaluation is implemented.
- [ ] Actual evaluation metrics are documented.
- [ ] Model artifacts load successfully.
- [ ] Prediction pipeline works independently.

### Engineering quality

- [ ] Clean project architecture.
- [ ] Dependencies are pinned.
- [ ] .gitignore is configured.
- [ ] No unnecessary dependencies.
- [ ] No unfinished TODOs.
- [ ] No hardcoded production predictions.
- [ ] No exposed secrets.
- [ ] No critical browser console errors.

### Testing

- [ ] Backend unit tests pass.
- [ ] Backend integration tests pass.
- [ ] Frontend tests pass.
- [ ] Playwright tests pass.
- [ ] Real-model end-to-end workflow passes.
- [ ] Failure scenarios are tested.

### Documentation and submission

- [ ] README is complete.
- [ ] ML documentation is complete.
- [ ] AI usage disclosure is included.
- [ ] Setup instructions are verified.
- [ ] Example input/output is documented.
- [ ] Git commits are meaningful.
- [ ] GitHub push status is verified.
- [ ] Application is running and accessible.
- [ ] Demo workflow is ready.

---

## 9. Final Report

Once implementation and verification are complete, provide a concise report containing:

1. What was built.
2. Technology stack.
3. ML algorithm and why it was selected.
4. Dataset size and structure.
5. Actual model evaluation results.
6. API endpoints.
7. Automated test results.
8. Playwright test results.
9. Git commit summary.
10. GitHub repository URL, if successfully pushed.
11. Local frontend and backend URLs.
12. Exact commands to run the application.
13. Any remaining limitations.

**Final instruction: Build the complete HealthTrack AI application, not just a prototype of its interface. Prioritize genuine machine learning, exact requirement coverage, reliable testing, explainable technical decisions, and a polished demonstration experience. Do not declare completion until the acceptance checklist has been verified.**

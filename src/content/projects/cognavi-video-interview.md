---
title: AI Mock Interviews
year: 2025
summary: At Cognavi, the backend for AI mock interviews. Students record video answers, which are scored in the background, and they get per-question feedback, including a Japanese-language interview.
highlights:
  - Interview, answer-submission and result APIs, with scoring and feedback run as background tasks
  - Added a Japanese-language interview and transcript flow for a cross-border hiring programme
  - Wrote a migration that moved a whole environment's interview data to a new model in one run
  - Moved answer videos to a private S3 bucket with pre-signed URLs
tags: [Backend, AI]
stack: [Python, FastAPI, Celery, MongoDB, AWS S3, Meilisearch, Docker]
---

## The problem

Students preparing for placements rarely get to practise interviews and hear honest feedback. Cognavi's Video AI lets them sit a mock interview on the web or on mobile. They answer soft-skill questions on camera, and they get a score, per-question feedback and areas to improve.

The data-science team owned the scoring models. I owned the service around them: creating interviews, taking in answers, running scoring reliably, and getting results to the student and into the recruiter search.

## What I built

- **Interview lifecycle APIs.** Create, list and retrieve mock interviews, submit answers one by one, and fetch the overall score and the per-question feedback.
- **Background processing.** Uploads and scoring calls run as background tasks, so a submission returns right away even when scoring takes a while.
- **A Japanese interview.** A separate general interview in Japanese, with the transcript handled in Japanese, for students applying to Japanese companies. When results are ready, the student's search profile updates automatically.
- **Interview tests.** A newer test module with test, answer and list APIs, and a migration endpoint that moved every existing record in an environment to the new structure in one run.
- **Private media.** Answer and question videos moved from public to private S3 buckets. URLs are signed when the data is read, which came with a UAT test plan so nothing broke for students mid-interview.

## What I learned

- **Asynchronous by default for AI work.** Model calls are slow and sometimes fail. Accepting the answer first and scoring it in the background kept the experience smooth.
- **Plan migrations as one repeatable step.** A single "migrate this environment" endpoint was safer than a sequence of manual scripts.
- **Security fixes need a test plan too.** Making buckets private is a one-line change with a large blast radius.

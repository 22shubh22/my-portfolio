---
title: Semantic Skill & Job Mapping
year: 2024
summary: At Cognavi, a FastAPI service that powers autocomplete for skills, job positions and industries, and suggests similar ones using text embeddings.
highlights:
  - Led the skill-mapping service from master-data APIs to embedding-based similarity
  - Re-embeds only changed records, using a hash of each record's text
  - Moved from self-hosted transformer models to OpenAI embeddings, with the API key kept and rotated in AWS Secrets Manager
  - Similar-location search within a radius, for student and recruiter forms
tags: [Backend, AI]
stack: [Python, FastAPI, MongoDB, OpenAI Embeddings, Hugging Face Transformers, AWS S3, AWS Secrets Manager, Docker]
---

## The problem

Students, recruiters and universities on Cognavi all describe people and jobs with the same vocabulary: skills, job positions, professions, industries and locations. Free text there causes trouble everywhere downstream. The same skill gets typed five ways, and matching a student to a job can't rely on exact strings.

The fix was one shared service that owns this master data. It offers autocomplete so people pick a known value, plus "similar" suggestions so a search for one skill or role also surfaces the related ones.

## What I built

- **Master-data APIs.** Categories, sub-categories, professions, job positions and industries, with validation. A sub-category must belong to its category, and a position that isn't in the list doesn't get a made-up profession ID.
- **Autocomplete** for every field, used by the student, recruiter and university apps.
- **Similarity APIs.** Similar job positions, skills, fields of study and industries, combined into one endpoint so a form makes one network call instead of several.
- **Similar locations.** A within-radius filter, so nearby cities are suggested too.
- **Document uploads** to S3 for the same apps.

## Embeddings without waste

The first version embedded records with a Hugging Face transformer model running inside the service. That was heavy to deploy and slow to rebuild. I moved generation to OpenAI's embedding API and kept the vectors in the database next to each record.

To avoid paying for, and waiting on, embeddings that hadn't changed, every record stores a hash of the text it was embedded from. A rebuild re-embeds only the records whose hash differs. An admin endpoint starts generation for a whole collection, and a sync route keeps new entries up to date.

The OpenAI key lives in AWS Secrets Manager rather than in the environment, so it can be rotated without a redeploy.

## What I learned

- **Shared vocabulary is infrastructure.** Clean master data made every later feature easier, from search to matching.
- **Make expensive work incremental from day one.** Hash-based change detection turned a full re-embed into a quick catch-up.
- **Managed APIs can beat self-hosting at small scale.** Dropping the in-process model made the service lighter, faster to deploy and easier to reason about.

def build_prompt(
    resume: str,
    job_description: str
):

    return f"""
You are an expert recruiter.

Analyze the resume against
the job description.

Resume:
{resume}

Job Description:
{job_description}

Return:

1. Match Score (0-100)
2. Strengths
3. Missing Skills
4. Recommendations
"""
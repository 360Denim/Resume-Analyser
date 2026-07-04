from backend.providers.groq_provider import (
    GroqProvider
)

from backend.services.prompt_service import (
    build_prompt
)


async def analyze_resume(
    resume_text: str,
    job_description: str
):

    provider = GroqProvider()

    prompt = build_prompt(
        resume_text,
        job_description
    )

    response = await provider.invoke(
        prompt
    )

    return response
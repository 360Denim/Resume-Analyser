from pydantic import BaseModel


class AnalysisResponse(BaseModel):
    match_score: int
    strengths: list[str]
    missing_skills: list[str]
    recommendations: list[str]
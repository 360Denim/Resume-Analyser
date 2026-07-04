import os
import tempfile

from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import Form
from fastapi import HTTPException

from backend.services.resume_parser import (
    extract_pdf_text
)

from backend.services.analysis_service import (
    analyze_resume
)

router = APIRouter(
    prefix="/api",
    tags=["Resume Analysis"]
)


@router.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):

    if not resume.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )

    try:

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".pdf"
        ) as temp_file:

            content = await resume.read()

            temp_file.write(content)

            temp_file_path = temp_file.name

        resume_text = extract_pdf_text(
            temp_file_path
        )

        response = await analyze_resume(
            resume_text=resume_text,
            job_description=job_description
        )

        return {
            "success": True,
            "analysis": response
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:

        if "temp_file_path" in locals():

            if os.path.exists(
                temp_file_path
            ):
                os.remove(
                    temp_file_path
                )
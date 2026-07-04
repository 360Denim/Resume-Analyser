const API_URL = "http://localhost:8000";

export async function analyzeResume(
  file: File,
  jobDescription: string
) {
  const formData = new FormData();

  formData.append("resume", file);
  formData.append("job_description", jobDescription);

  const response = await fetch(
    `${API_URL}/api/analyze`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Analysis failed");
  }

  return response.json();
}
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from scoring_agent import create_scoring_agent, SCORING_PROMPT
import json

app = FastAPI(title="AI Job Assistant Agent API")

class AnalysisRequest(BaseModel):
    resume_text: str
    jd_url: Optional[str] = None
    jd_text: Optional[str] = None

class TailorRequest(BaseModel):
    resume_text: str
    jd_text: str
    question: str

@app.post("/analyze")
async def analyze_job(request: AnalysisRequest):
    agent = create_scoring_agent()
    
    # Construct the instruction
    jd_source = request.jd_url if request.jd_url else request.jd_text
    prompt = SCORING_PROMPT.format(resume_text=request.resume_text)
    prompt += f"\nJD Source: {jd_source}"
    
    try:
        result = agent.run(prompt)
        # Attempt to parse JSON from structured output if possible
        # In a real scenario, we'd use StructuredOutput or regex
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/tailor")
async def tailor_answer(request: TailorRequest):
    agent = create_scoring_agent()
    prompt = f"""
    Based on the following resume: {request.resume_text}
    And the job description: {request.jd_text}
    
    Generate a high-quality, personalized answer to this application question: "{request.question}"
    The answer should be persuasive, specific to the user's experience, and aligned with the JD.
    """
    try:
        result = agent.run(prompt)
        return {"answer": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

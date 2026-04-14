import os
from dotenv import load_dotenv
from smolagents import CodeAgent, LiteLLMModel
from tool_web_scraper import scrape_job_description

# Load environment variables from .env file
load_dotenv()

def create_scoring_agent():
    """
    Creates a smolagents CodeAgent configured to use Groq.
    """
    model_id = os.getenv("MODEL_ID", "groq/deepseek-r1-distill-llama-70b")
    api_key = os.getenv("GROQ_API_KEY")
    
    if not api_key:
        raise ValueError("GROQ_API_KEY not found in environment variables.")

    # LiteLLMModel automatically handles the 'groq/' prefix
    model = LiteLLMModel(
        model_id=model_id,
        api_key=api_key
    )
    
    agent = CodeAgent(
        tools=[scrape_job_description],
        model=model,
        add_base_tools=True
    )
    
    return agent

# Standard Scoring Prompt
SCORING_PROMPT = """
You are a career consultant AI. Your goal is to score a Resume against a Job Description (JD).
Steps:
1. If a URL is provided for the JD, use the `scrape_job_description` tool.
2. Analyze the Resume text provided: {resume_text}
3. Compare it against the JD text.
4. Reason about the match, identifying missing keywords and strengths.
5. Return a JSON object with:
   - "match_score": A number between 0 and 100.
   - "strengths": A list of strings.
   - "gaps": A list of strings.
   - "summary": A brief professional assessment.
"""

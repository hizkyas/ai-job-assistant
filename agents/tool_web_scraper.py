import requests
from bs4 import BeautifulSoup
from smolagents import tool

@tool
def scrape_job_description(url: str) -> str:
    """
    Scrapes the job description text from a given job posting URL.
    Args:
        url: The URL of the job posting (e.g., LinkedIn, Greenhouse).
    Returns:
        The extracted job description text.
    """
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'lxml')
        
        # Remove script and style elements
        for script in soup(["script", "style"]):
            script.decompose()
            
        # Get text
        text = soup.get_text()
        
        # Break into lines and remove leading/trailing whitespace
        lines = (line.strip() for line in text.splitlines())
        # Break multi-headlines into a line each
        chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
        # Drop blank lines
        text = '\n'.join(chunk for chunk in chunks if chunk)
        
        return text[:5000] # Cap to avoid context overflow for now
    except Exception as e:
        return f"Error scraping URL: {str(e)}"

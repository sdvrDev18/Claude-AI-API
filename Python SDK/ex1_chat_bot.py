import anthropic
from dotenv import load_dotenv

load_dotenv("../.env")

client = anthropic.Anthropic()
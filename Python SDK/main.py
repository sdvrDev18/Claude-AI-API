import anthropic
from dotenv import load_dotenv

load_dotenv("../.env")  # load API key from root .env

client = anthropic.Anthropic()  # auto picks ANTHROPIC_API_KEY from .env

message = client.messages.create(
    model="claude-haiku-4-5-20251001",
    max_tokens=1024,
    messages=[{
        "role": "user", 
        "content": "Hello, Claude!"
        }],
)

message = client.messages.create(
    model="claude-haiku-4-5-20251001",
    max_tokens=1024,
    messages=[{
        "role": "user", 
        "content": "Have we already met in a previous chat?"
        }],
)

print(message.content[0].text)
Krisi Bondho AI Chat - Netlify deployment

1) Upload this folder (or its ZIP contents) to the GitHub repository connected to Netlify, or deploy it using Netlify's supported deploy flow.
2) In Netlify: Site configuration -> Environment variables -> Add a variable:
   Key: GEMINI_API_KEY
   Value: (your Gemini API key)
3) Save, then trigger a new deploy.
4) Test the chat on the deployed site.

IMPORTANT:
- Never paste the API key into index.html or any public JavaScript.
- Ask a parent/guardian to help with account setup if needed.
- Gemini API has a limited free tier for eligible models, subject to current quotas and terms.
- Image diagnosis is NOT included in this chat-only backend yet.

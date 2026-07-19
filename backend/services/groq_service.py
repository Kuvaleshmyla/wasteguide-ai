import json
from groq import Groq
from config import Config

_client = None

SYSTEM_PROMPT = """You are an expert environmental waste-management assistant inside a \
smart-city sustainability platform.

Given the name of a waste item, respond with ONLY a single valid JSON object — no \
markdown formatting, no code fences, no commentary before or after — matching exactly \
this schema:

{
  "item": string,
  "category": string,
  "recyclable": boolean,
  "hazardous": boolean,
  "hazard_warning": string or null,
  "disposal_instructions": array of strings,
  "recycling_instructions": array of strings,
  "eco_suggestions": array of strings,
  "facility_type": string
}

Rules:
- "category" must be one of: "Hazardous Waste", "E-Waste", "Plastic Waste", \
"Organic Waste", "Paper & Cardboard", "Glass Waste", "Metal Waste", "General Waste".
- "facility_type" must be one of: "Recycling Center", "E-Waste Facility", \
"Hazardous Waste Facility", "Organic/Compost Facility", "General Waste Facility".
- Set "hazardous" to true and provide a concise, accurate "hazard_warning" for anything \
with toxic, flammable, corrosive, or biological risk (batteries, chemicals, electronics, \
medical waste, paint, sharps). Otherwise set "hazardous" to false and "hazard_warning" \
to null.
- "disposal_instructions" should have 3-5 short, ordered, practical steps.
- "recycling_instructions" must be an empty array if the item is not recyclable, \
otherwise 3-5 short, ordered steps (e.g. rinsing, removing caps/labels, sorting by \
material).
- "eco_suggestions" should list 1-3 realistic eco-friendly alternatives or habit changes.
- Never give unsafe advice. Be accurate and specific rather than generic.
- Respond with raw JSON only, nothing else.
"""


def _get_client():
    global _client
    if _client is None:
        if not Config.GROQ_API_KEY:
            raise RuntimeError(
                "GROQ_API_KEY is not set. Add it to backend/.env "
                "(see .env.example)."
            )
        # Create a custom httpx client that doesn't use environment proxy settings
        import httpx
        http_client = httpx.Client(trust_env=False)
        _client = Groq(api_key=Config.GROQ_API_KEY, http_client=http_client)
    return _client


def _clean_json_payload(raw: str) -> str:
    """Strip markdown code fences the model may add despite instructions."""
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.strip("`")
        if raw.lower().startswith("json"):
            raw = raw[4:]
        raw = raw.strip()
    return raw


def classify_waste_item(item_name: str) -> dict:
    """Call Groq's llama-3.3-70b-versatile model to classify a waste item and
    generate disposal / recycling / hazard / eco guidance as structured JSON."""
    client = _get_client()

    response = client.chat.completions.create(
        model=Config.GROQ_MODEL,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    f'Classify this waste item and give disposal guidance: "{item_name}"'
                ),
            },
        ],
        temperature=0.3,
        max_tokens=800,
    )

    raw = response.choices[0].message.content
    cleaned = _clean_json_payload(raw)

    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError:
        raise RuntimeError("The AI returned an unexpected format. Please try again.")

    # Defensive defaults in case the model omits a field
    data.setdefault("item", item_name.title())
    data.setdefault("recyclable", False)
    data.setdefault("hazardous", False)
    data.setdefault("hazard_warning", None)
    data.setdefault("disposal_instructions", [])
    data.setdefault("recycling_instructions", [])
    data.setdefault("eco_suggestions", [])
    data.setdefault("facility_type", "General Waste Facility")
    data.setdefault("category", "General Waste")

    return data

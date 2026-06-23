import os
import anthropic

_client: anthropic.Anthropic | None = None


def _get_client() -> anthropic.Anthropic:
    global _client
    if _client is None:
        _client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
    return _client


def ask(prompt: str, system: str = "", model: str = "claude-haiku-4-5-20251001") -> str:
    msg = _get_client().messages.create(
        model=model,
        max_tokens=1024,
        system=system or "You are a helpful assistant for industrial data analysis.",
        messages=[{"role": "user", "content": prompt}],
    )
    return msg.content[0].text


def ask_with_image(prompt: str, image_bytes: bytes, media_type: str = "image/jpeg") -> str:
    import base64
    img_b64 = base64.standard_b64encode(image_bytes).decode("utf-8")
    msg = _get_client().messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image",
                        "source": {"type": "base64", "media_type": media_type, "data": img_b64},
                    },
                    {"type": "text", "text": prompt},
                ],
            }
        ],
    )
    return msg.content[0].text

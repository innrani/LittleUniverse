from functools import lru_cache
import os
import re
import unicodedata
from pathlib import Path
from urllib.parse import urlparse

import certifi
import httpx

NASA_IMAGES_API = "https://images-api.nasa.gov/search"
NASA_ASSETS_HOST = "images-assets.nasa.gov"
MAX_IMAGES = 8


def _ca_bundle() -> str:
    configured_bundle = os.environ.get("SSL_CERT_FILE")
    if configured_bundle and Path(configured_bundle).is_file():
        return configured_bundle
    return certifi.where()


def _normalized(value: str) -> str:
    ascii_value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[^a-z0-9]", "", ascii_value.lower())


def _is_illustration(title: str, description: str) -> bool:
    text = f"{title} {description}".lower()
    return any(
        term in text
        for term in ("illustration", "artist", "rendering", "concept", "simulation", "artist's impression")
    )


@lru_cache(maxsize=128)
def search_nasa_images(names: tuple[str, ...]) -> list[dict[str, str | bool | None]]:
    images = []
    seen = set()

    for name in names:
        response = httpx.get(
            NASA_IMAGES_API,
            params={"q": name, "media_type": "image", "page_size": 5},
            timeout=10,
            verify=_ca_bundle(),
        )
        response.raise_for_status()
        items = response.json().get("collection", {}).get("items", [])
        normalized_name = _normalized(name)

        for item in items:
            data = (item.get("data") or [{}])[0]
            nasa_id = data.get("nasa_id")
            title = data.get("title", "")
            description = data.get("description_508") or data.get("description", "")
            if not nasa_id or nasa_id in seen:
                continue
            if normalized_name not in _normalized(f"{title} {description}"):
                continue

            links = item.get("links", [])
            image_url = next(
                (
                    link.get("href")
                    for preferred_rel in ("preview", "alternate", "canonical")
                    for link in links
                    if link.get("rel") == preferred_rel
                    and link.get("render") == "image"
                    and urlparse(link.get("href", "")).hostname == NASA_ASSETS_HOST
                ),
                None,
            )
            if not image_url:
                continue

            seen.add(nasa_id)
            images.append(
                {
                    "nasa_id": nasa_id,
                    "title": title,
                    "description": description[:500],
                    "image_url": image_url,
                    "details_url": f"https://images.nasa.gov/details/{nasa_id}",
                    "credit": data.get("secondary_creator") or data.get("center") or "NASA",
                    "is_illustration": _is_illustration(title, description),
                }
            )
            if len(images) >= MAX_IMAGES:
                return images

    return images

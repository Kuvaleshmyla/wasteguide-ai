import json
import os

_CENTERS_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "centers.json")


def get_all_centers() -> list:
    with open(_CENTERS_PATH, "r") as f:
        return json.load(f)


def get_centers_by_type(waste_type: str) -> list:
    centers = get_all_centers()
    if not waste_type or waste_type == "all":
        return centers
    return [c for c in centers if c["type"] == waste_type]

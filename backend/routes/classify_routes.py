from flask import Blueprint, request, jsonify
from services.groq_service import classify_waste_item
from services.firebase_service import save_scan

classify_bp = Blueprint("classify", __name__)


@classify_bp.route("/api/classify", methods=["POST"])
def classify():
    data = request.get_json(silent=True) or {}
    item_name = (data.get("item") or "").strip()

    if not item_name:
        return jsonify({"error": "Please provide a waste item name."}), 400

    try:
        result = classify_waste_item(item_name)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

    # Best-effort save to scan history; classification should still succeed
    # even if Firestore isn't configured yet.
    try:
        save_scan(result)
    except Exception:
        pass

    return jsonify(result), 200

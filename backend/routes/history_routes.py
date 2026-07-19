from flask import Blueprint, jsonify, request
from services.firebase_service import get_history, get_analytics

history_bp = Blueprint("history", __name__)


@history_bp.route("/api/history", methods=["GET"])
def history():
    limit = request.args.get("limit", default=50, type=int)
    try:
        return jsonify(get_history(limit)), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@history_bp.route("/api/analytics", methods=["GET"])
def analytics():
    try:
        return jsonify(get_analytics()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

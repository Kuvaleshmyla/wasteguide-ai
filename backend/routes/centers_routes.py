from flask import Blueprint, jsonify, request
from services.centers_service import get_centers_by_type

centers_bp = Blueprint("centers", __name__)


@centers_bp.route("/api/centers", methods=["GET"])
def centers():
    waste_type = request.args.get("type", default="all")
    try:
        return jsonify(get_centers_by_type(waste_type)), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

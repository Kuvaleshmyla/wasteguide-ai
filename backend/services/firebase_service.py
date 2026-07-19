import os
import datetime
from collections import Counter

_db = None


def _get_db():
    """Lazily initialise the Firebase Admin SDK / Firestore client so the rest
    of the API (e.g. /api/classify) still works even if Firestore isn't
    configured yet."""
    global _db
    if _db is not None:
        return _db

    try:
        import firebase_admin
        from firebase_admin import credentials, firestore
        from config import Config

        if not firebase_admin._apps:
            cred_path = Config.FIREBASE_CREDENTIALS_PATH
            if not os.path.exists(cred_path):
                raise RuntimeError(
                    f"Firebase credentials not found at '{cred_path}'. Download a "
                    "service account key from Firebase Console > Project Settings > "
                    "Service Accounts, save it at that path, and set "
                    "FIREBASE_CREDENTIALS_PATH in backend/.env."
                )
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)

        _db = firestore.client()
        return _db
    except Exception as e:
        print(f"Firebase initialization failed: {e}")
        _db = None  # Don't cache failure forever, but still return None for now
        return None


def save_scan(result: dict) -> None:
    """Persist one classification result to the 'scans' collection."""
    try:
        from firebase_admin import firestore

        db = _get_db()
        if db is None:
            return
        doc = dict(result)
        doc["timestamp"] = datetime.datetime.utcnow().isoformat()
        db.collection("scans").add(doc)
    except Exception as e:
        print(f"Failed to save scan: {e}")
        pass


def get_history(limit: int = 50) -> list:
    try:
        from firebase_admin import firestore

        db = _get_db()
        if db is None:
            return []
        docs = (
            db.collection("scans")
            .order_by("timestamp", direction=firestore.Query.DESCENDING)
            .limit(limit)
            .stream()
        )
        return [d.to_dict() for d in docs]
    except Exception as e:
        print(f"Failed to get history: {e}")
        return []


def get_analytics() -> dict:
    """Aggregate every scan on read — no separate analytics table needed."""
    try:
        db = _get_db()
        if db is None:
            # Return default analytics if no Firebase
            today = datetime.date.today()
            daily_counts = {}
            for i in range(6, -1, -1):
                day = today - datetime.timedelta(days=i)
                daily_counts[day.isoformat()] = 0
            return {
                "total": 0,
                "recyclable": 0,
                "hazardous": 0,
                "recycleRate": 0,
                "categoryBreakdown": {},
                "dailyTrend": [{"date": d, "count": c} for d, c in daily_counts.items()],
            }
        
        docs = list(db.collection("scans").stream())
        records = [d.to_dict() for d in docs]

        total = len(records)
        recyclable = sum(1 for r in records if r.get("recyclable"))
        hazardous = sum(1 for r in records if r.get("hazardous"))
        recycle_rate = round((recyclable / total) * 100, 1) if total else 0

        category_breakdown = Counter(r.get("category", "Unknown") for r in records)

        today = datetime.date.today()
        daily_counts = {}
        for i in range(6, -1, -1):
            day = today - datetime.timedelta(days=i)
            daily_counts[day.isoformat()] = 0

        for r in records:
            ts = r.get("timestamp")
            if not ts:
                continue
            try:
                day = datetime.datetime.fromisoformat(ts).date().isoformat()
            except ValueError:
                continue
            if day in daily_counts:
                daily_counts[day] += 1

        return {
            "total": total,
            "recyclable": recyclable,
            "hazardous": hazardous,
            "recycleRate": recycle_rate,
            "categoryBreakdown": dict(category_breakdown),
            "dailyTrend": [{"date": d, "count": c} for d, c in daily_counts.items()],
        }
    except Exception as e:
        print(f"Failed to get analytics: {e}")
        # Return default analytics if there's an error
        today = datetime.date.today()
        daily_counts = {}
        for i in range(6, -1, -1):
            day = today - datetime.timedelta(days=i)
            daily_counts[day.isoformat()] = 0
        return {
            "total": 0,
            "recyclable": 0,
            "hazardous": 0,
            "recycleRate": 0,
            "categoryBreakdown": {},
            "dailyTrend": [{"date": d, "count": c} for d, c in daily_counts.items()],
        }

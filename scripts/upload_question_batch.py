#!/usr/bin/env python3
"""Valida e envia questões em lotes de 10 para Cloud Firestore (question_batches).

Uso:
  python3 scripts/upload_question_batch.py <arquivo.json>

Formato aceito:
  { "leafId": "l-1-1-1", "branchId": "b-especificos", "questions": [ ... ] }
ou lista de objetos nesse formato.
"""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

PROJECT_ID = "chromatic-vista-h3zd3"
DATABASE_ID = "arvore-guerra-cmc-db"
BASE_URL = f"https://firestore.googleapis.com/v1/projects/{PROJECT_ID}/databases/{DATABASE_ID}/documents"
BATCH_SIZE = 10
VALID_DIFF = {"facil", "medio", "dificil"}

BRANCH_BY_PREFIX = {
    "l-1-": "b-especificos",
    "l-2-": "b-legislacao",
    "l-3-": "b-basicos",
    "l-4-": "b-gerais",
}


def get_token() -> str:
    return subprocess.check_output(
        ["gcloud", "auth", "print-access-token", "--quiet"],
        text=True,
    ).strip()


def norm_text(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip().lower())


def to_fs_value(val):
    if val is None:
        return {"nullValue": None}
    if isinstance(val, bool):
        return {"booleanValue": val}
    if isinstance(val, int):
        return {"integerValue": str(val)}
    if isinstance(val, float):
        return {"doubleValue": val}
    if isinstance(val, str):
        return {"stringValue": val}
    if isinstance(val, list):
        return {"arrayValue": {"values": [to_fs_value(x) for x in val]}}
    if isinstance(val, dict):
        return {"mapValue": {"fields": {str(k): to_fs_value(v) for k, v in val.items()}}}
    return {"stringValue": str(val)}


def from_fs_value(val: dict):
    if "stringValue" in val:
        return val["stringValue"]
    if "integerValue" in val:
        return int(val["integerValue"])
    if "doubleValue" in val:
        return float(val["doubleValue"])
    if "booleanValue" in val:
        return bool(val["booleanValue"])
    if "arrayValue" in val:
        return [from_fs_value(x) for x in val["arrayValue"].get("values", [])]
    if "mapValue" in val:
        return {k: from_fs_value(v) for k, v in val["mapValue"].get("fields", {}).items()}
    return None


def fs_request(method: str, url: str, token: str, payload: dict | None = None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {
        "Authorization": f"Bearer {token}",
        "X-Goog-User-Project": PROJECT_ID,
    }
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:400]
        raise RuntimeError(f"Firestore HTTP {exc.code}: {body}") from exc


def fetch_existing_for_leaf(leaf_id: str, token: str) -> tuple[set[str], int]:
    """Retorna (enunciados_normalizados_existentes, maior_batchNumber_existente)."""
    url = f"{BASE_URL}:runQuery"
    body = {
        "structuredQuery": {
            "from": [{"collectionId": "question_batches"}],
            "where": {
                "fieldFilter": {
                    "field": {"fieldPath": "leafId"},
                    "op": "EQUAL",
                    "value": {"stringValue": leaf_id},
                }
            },
        }
    }
    rows = fs_request("POST", url, token, body)
    seen: set[str] = set()
    max_batch = 0
    for row in rows:
        doc = row.get("document")
        if not doc:
            continue
        fields = doc.get("fields", {})
        bn = from_fs_value(fields.get("batchNumber", {"integerValue": "0"})) or 0
        if isinstance(bn, int) and bn > max_batch:
            max_batch = bn
        qs = from_fs_value(fields.get("questions", {"arrayValue": {}})) or []
        for q in qs:
            if isinstance(q, dict) and isinstance(q.get("question"), str):
                seen.add(norm_text(q["question"]))
    return seen, max_batch


def load_local_seed_texts() -> set[str]:
    """Extrai enunciados existentes em src/data/questions/*.ts para evitar duplicatas."""
    seen: set[str] = set()
    q_dir = os.path.join(os.path.dirname(__file__), "..", "src", "data", "questions")
    if not os.path.isdir(q_dir):
        return seen
    pattern = re.compile(r"question:\s*'((?:\\'|[^'])*)'|question:\s*\"((?:\\\"|[^\"])*)\"")
    for fname in os.listdir(q_dir):
        if not fname.endswith(".ts") or fname == "index.ts":
            continue
        try:
            with open(os.path.join(q_dir, fname), encoding="utf-8") as fh:
                content = fh.read()
            for m in pattern.finditer(content):
                raw = m.group(1) if m.group(1) is not None else m.group(2)
                seen.add(norm_text(raw.replace("\\'", "'").replace('\\"', '"')))
        except OSError:
            continue
    return seen


def validate_and_clean(leaf_id: str, raw_questions: list, seen: set[str]) -> list[dict]:
    cleaned: list[dict] = []
    for idx, q in enumerate(raw_questions):
        if not isinstance(q, dict):
            continue
        qtext = str(q.get("question", "")).strip()
        if len(qtext) < 15:
            continue
        nt = norm_text(qtext)
        if nt in seen:
            continue

        opts = q.get("options")
        if not isinstance(opts, list) or len(opts) != 4:
            continue
        opts_clean = [str(o).strip() for o in opts]
        if any(len(o) < 1 for o in opts_clean) or len({norm_text(o) for o in opts_clean}) < 4:
            continue

        ci = q.get("correctIndex")
        if not isinstance(ci, int) or isinstance(ci, bool) or not (0 <= ci <= 3):
            continue

        exp = str(q.get("explanation", "")).strip()
        if len(exp) < 15:
            continue

        diff = str(q.get("difficulty", "medio")).strip().lower()
        if diff not in VALID_DIFF:
            diff = "medio"

        qid_hash = hashlib.sha1(nt.encode("utf-8")).hexdigest()[:10]
        item: dict = {
            "id": f"cld-{leaf_id}-{qid_hash}",
            "question": qtext[:1200],
            "options": [o[:400] for o in opts_clean],
            "correctIndex": ci,
            "explanation": exp[:1400],
            "difficulty": diff,
            "source": "cloud",
        }
        legal_ref = q.get("legalRef")
        if isinstance(legal_ref, str) and legal_ref.strip():
            item["legalRef"] = legal_ref.strip()[:100]

        seen.add(nt)
        cleaned.append(item)
    return cleaned


def infer_branch_id(leaf_id: str, given: str | None) -> str:
    if given and given.startswith("b-"):
        return given
    for prefix, bid in BRANCH_BY_PREFIX.items():
        if leaf_id.startswith(prefix):
            return bid
    return "b-especificos"


def upload_leaf_entry(entry: dict, token: str, local_seen: set[str]) -> tuple[str, int, int, int]:
    leaf_id = str(entry.get("leafId", "")).strip()
    if not re.match(r"^l-\d+-\d+-\d+$", leaf_id):
        raise ValueError(f"leafId inválido: {leaf_id!r}")
    branch_id = infer_branch_id(leaf_id, entry.get("branchId"))
    raw_qs = entry.get("questions") or []
    if not isinstance(raw_qs, list):
        raise ValueError(f"questions deve ser uma lista para {leaf_id}")

    existing_seen, max_batch = fetch_existing_for_leaf(leaf_id, token)
    seen = set(local_seen) | existing_seen
    cleaned = validate_and_clean(leaf_id, raw_qs, seen)

    now_iso = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    batches_written = 0
    for i in range(0, len(cleaned), BATCH_SIZE):
        chunk = cleaned[i : i + BATCH_SIZE]
        max_batch += 1
        doc_id = f"{leaf_id}_b{max_batch:02d}"
        doc_url = f"{BASE_URL}/question_batches/{urllib.parse.quote(doc_id)}"
        fields = {
            "leafId": {"stringValue": leaf_id},
            "branchId": {"stringValue": branch_id},
            "batchNumber": {"integerValue": str(max_batch)},
            "count": {"integerValue": str(len(chunk))},
            "questions": to_fs_value(chunk),
            "updatedAt": {"timestampValue": now_iso},
        }
        fs_request("PATCH", doc_url, token, {"fields": fields})
        batches_written += 1

    return leaf_id, len(raw_qs), len(cleaned), batches_written


def main() -> int:
    if len(sys.argv) < 2:
        print("Uso: python3 scripts/upload_question_batch.py <arquivo.json>", file=sys.stderr)
        return 1

    path = sys.argv[1]
    with open(path, encoding="utf-8") as fh:
        payload = json.load(fh)

    entries = payload if isinstance(payload, list) else [payload]
    token = get_token()
    local_seen = load_local_seed_texts()

    total_new = 0
    total_batches = 0
    for entry in entries:
        leaf_id, raw_n, new_n, bw = upload_leaf_entry(entry, token, local_seen)
        total_new += new_n
        total_batches += bw
        print(f"[UPLOADED] leafId={leaf_id} raw={raw_n} new_questions={new_n} batches_written={bw}")

    print(f"[SUMMARY] total_new_questions={total_new} total_batches_written={total_batches}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

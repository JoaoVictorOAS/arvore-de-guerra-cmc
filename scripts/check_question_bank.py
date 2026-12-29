#!/usr/bin/env python3
"""Audita todos os lotes em question_batches e atualiza question_bank_meta/summary."""

from __future__ import annotations

import datetime as dt
import json
import subprocess
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict

PROJECT_ID = "chromatic-vista-h3zd3"
DATABASE_ID = "arvore-guerra-cmc-db"
BASE_URL = f"https://firestore.googleapis.com/v1/projects/{PROJECT_ID}/databases/{DATABASE_ID}/documents"


def get_token() -> str:
    return subprocess.check_output(
        ["gcloud", "auth", "print-access-token", "--quiet"],
        text=True,
    ).strip()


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
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:400]
        raise RuntimeError(f"Firestore HTTP {exc.code}: {body}") from exc


def main() -> int:
    token = get_token()
    by_leaf: dict[str, int] = defaultdict(int)
    by_branch: dict[str, int] = defaultdict(int)
    total_questions = 0
    total_batches = 0
    page_token: str | None = None

    while True:
        params = {"pageSize": "100"}
        if page_token:
            params["pageToken"] = page_token
        url = f"{BASE_URL}/question_batches?{urllib.parse.urlencode(params)}"
        resp = fs_request("GET", url, token)
        docs = resp.get("documents", [])
        for doc in docs:
            fields = doc.get("fields", {})
            leaf_id = fields.get("leafId", {}).get("stringValue", "")
            branch_id = fields.get("branchId", {}).get("stringValue", "unknown")
            count = int(fields.get("count", {}).get("integerValue", "0"))
            by_leaf[leaf_id] += count
            by_branch[branch_id] += count
            total_questions += count
            total_batches += 1
        page_token = resp.get("nextPageToken")
        if not page_token:
            break

    now_iso = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    summary_url = f"{BASE_URL}/question_bank_meta/summary"
    summary_payload = {
        "fields": {
            "totalQuestions": {"integerValue": str(total_questions)},
            "totalBatches": {"integerValue": str(total_batches)},
            "byLeaf": {
                "mapValue": {
                    "fields": {k: {"integerValue": str(v)} for k, v in sorted(by_leaf.items())}
                }
            },
            "updatedAt": {"timestampValue": now_iso},
        }
    }
    fs_request("PATCH", summary_url, token, summary_payload)

    print(f"TOTAL_CLOUD_QUESTIONS={total_questions}")
    print(f"TOTAL_BATCHES={total_batches}")
    print(f"TOTAL_LEAVES_COVERED={len(by_leaf)}")
    for branch_id in sorted(by_branch):
        print(f"  {branch_id}: {by_branch[branch_id]} questões")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

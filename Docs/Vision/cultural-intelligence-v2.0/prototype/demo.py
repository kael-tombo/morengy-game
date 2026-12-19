from datetime import datetime, timezone, timedelta
from engine import Grant, Evidence, extract_candidates, keep_conflicts, Review, eligible_for_release
from dataclasses import asdict
import json

now=datetime(2026,12,19,tzinfo=timezone.utc)
grant=Grant("synthetic-1",frozenset({"internal_analysis"}),now+timedelta(days=1))
e=Evidence("synthetic-1","synthetic_first_party","synthetic-origin-a",
           "I recall fictional Fighter K at an imaginary event.",grant)
print(json.dumps([asdict(c) for c in extract_candidates(e,now)],indent=2))
print(json.dumps(keep_conflicts(["2024-08","2024-09"]),indent=2))
print("Public release allowed:",eligible_for_release(Review("claim-1",False,(e,)),"public_projection",now))

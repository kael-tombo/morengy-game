"""Offline synthetic example; NOT a production rights/identity system."""
from dataclasses import dataclass
from datetime import datetime, timezone
import re

ALLOWED_SOURCE = "synthetic_first_party"
PROHIBITED = {"facebook_api", "youtube_api", "research_cleanroom"}

@dataclass(frozen=True)
class Grant:
    evidence_id: str
    purposes: frozenset[str]
    expires_at: datetime
    revoked: bool = False

    def permits(self, evidence_id: str, purpose: str, now: datetime) -> bool:
        return (self.evidence_id == evidence_id
                and not self.revoked
                and self.expires_at.tzinfo is not None
                and now.tzinfo is not None
                and now < self.expires_at and purpose in self.purposes)

@dataclass(frozen=True)
class Evidence:
    id: str
    source_kind: str
    source_family: str
    text: str
    grant: Grant

@dataclass(frozen=True)
class Candidate:
    evidence_id: str
    source_family: str
    alias: str
    start: int
    end: int
    status: str = "candidate"

@dataclass(frozen=True)
class Review:
    claim_id: str
    reviewed: bool
    independent_support: tuple[Evidence, ...]
    unresolved_contradiction: bool = False
    authoritative_primary_reviewed: bool = False

def gate(e: Evidence, purpose: str, now: datetime) -> None:
    if e.source_kind in PROHIBITED or e.source_kind != ALLOWED_SOURCE:
        raise PermissionError("Only synthetic first-party fixtures are allowed")
    if not e.grant.permits(e.id, purpose, now):
        raise PermissionError("Missing, expired, revoked or mismatched grant")

def extract_candidates(e: Evidence, now: datetime) -> list[Candidate]:
    """Small regex demonstration, intentionally not a general LLM extractor."""
    gate(e, "internal_analysis", now)
    if len(e.text) > 2000:
        raise ValueError("Synthetic input exceeds size limit")
    return [Candidate(e.id, e.source_family, m.group(0), m.start(), m.end())
            for m in re.finditer(r"\bFighter [A-Z]\b", e.text)]

def keep_conflicts(claim_values: list[str]) -> dict:
    values = sorted(set(claim_values))
    return {"values": values, "status": "disputed" if len(values) > 1 else "candidate"}

def eligible_for_release(review: Review, purpose: str, now: datetime) -> bool:
    if purpose not in {"public_projection", "commercial_game"}:
        return False
    if not review.reviewed or review.unresolved_contradiction:
        return False
    if not review.independent_support:
        return False
    families = {e.source_family for e in review.independent_support if e.source_family}
    if not review.authoritative_primary_reviewed and len(families) < 2:
        return False
    try:
        for e in review.independent_support:
            gate(e, "internal_analysis", now)
            gate(e, purpose, now)
    except PermissionError:
        return False
    return True

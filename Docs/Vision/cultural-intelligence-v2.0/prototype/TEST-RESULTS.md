# Synthetic test execution — 2026-12-19
Executed locally with Python 3.12.16 using `python -m unittest -v && python demo.py`.
Exit code: 0. 14 tests passed. No production integrations or real data tested.

```text
test_candidate_is_anchored_and_not_verified (test_engine.EngineTests.test_candidate_is_anchored_and_not_verified) ... ok
test_conflicts_are_preserved (test_engine.EngineTests.test_conflicts_are_preserved) ... ok
test_expiry (test_engine.EngineTests.test_expiry) ... ok
test_no_fabricated_alias (test_engine.EngineTests.test_no_fabricated_alias) ... ok
test_primary_still_requires_rights (test_engine.EngineTests.test_primary_still_requires_rights) ... ok
test_prompt_injection_remains_data (test_engine.EngineTests.test_prompt_injection_remains_data) ... ok
test_reject_platform_cache (test_engine.EngineTests.test_reject_platform_cache) ... ok
test_release_rechecks_rights (test_engine.EngineTests.test_release_rechecks_rights) ... ok
test_reposts_not_independent (test_engine.EngineTests.test_reposts_not_independent) ... ok
test_revocation (test_engine.EngineTests.test_revocation) ... ok
test_separate_game_scope (test_engine.EngineTests.test_separate_game_scope) ... ok
test_unreviewed_or_disputed_cannot_publish (test_engine.EngineTests.test_unreviewed_or_disputed_cannot_publish) ... ok
test_wrong_evidence_grant (test_engine.EngineTests.test_wrong_evidence_grant) ... ok
test_wrong_scope (test_engine.EngineTests.test_wrong_scope) ... ok

----------------------------------------------------------------------
Ran 14 tests in 0.001s

OK
[
  {
    "evidence_id": "synthetic-1",
    "source_family": "synthetic-origin-a",
    "alias": "Fighter K",
    "start": 19,
    "end": 28,
    "status": "candidate"
  }
]
{
  "values": [
    "2024-08",
    "2024-09"
  ],
  "status": "disputed"
}
Public release allowed: False

```

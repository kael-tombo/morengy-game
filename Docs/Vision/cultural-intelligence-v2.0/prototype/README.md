# Synthetic rights/evidence proof of concept
No networks, scraping, secrets, real data, trained AI or production integrations. This standard-library module demonstrates a deliberately small gate for synthetic first-party testimony, anchored alias candidates, preserving conflicts, and an explicit publication check. It does NOT implement durable storage, real authentication, valid legal grants, malware scanning, deletion orchestration, model extraction, provider connectors or actual review UI. Rights and review objects here are illustrative; a production server must verify them against persistent authoritative records, roles and time. Do not use this code to ingest real Facebook/YouTube data.

From this directory:
```sh
python -m unittest -v
python demo.py
```
Inputs are synthetic fictional records. Code assumes a source family is already curator-reviewed; same family duplicates cannot independently corroborate. Publication gate requires a verified review record, direct authoritative evidence or >=2 independent support families, no unresolved contradiction, AND an active purpose grant for all supporting evidence, with conservative expiry checks.

Test results in TEST-RESULTS.md are for this isolated prototype only.

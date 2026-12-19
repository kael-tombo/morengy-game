# Authorized audiovisual and visual knowledge pipeline
## Media acquisition
Use original files supplied directly by rights holders and/or wholly authorized recordings. Keep license, participant approvals, audio/music consent and intended rights separate. Never treat public embed or original uploader's permission alone as approval of all underlying rights. No extraction from embedded Facebook/YouTube streams. Consent for internal analysis is not consent to train a model or publish a likeness. Use local compute unless contract authorizes a processor; independent grant for cross-border transfer.

## Stages
| Stage | Candidate tools | Output / validation |
|---|---|---|
| Quarantine | MIME signature check, malware scanning, safe decode | untrusted artifact isolated; no executable content |
| Media metadata | ffprobe | duration, codec, dimensions, streams; no exact personal GPS |
| Preservation | SHA-256, encrypted object store, backups | immutable authorized master, verified checksum, expiry metadata |
| Proxy | FFmpeg on allowed originals | lower-resolution proxy, sample frames, separate mono audio |
| Segmentation | scene/cut detection, manual annotation | segments and shot boundaries, time ranges |
| Speech-to-text | Whisper-compatible model, benchmark Malagasy/French with speakers | timestamped draft; names and dialect uncertain |
| Speaker segmentation | manual or non-identifying diarization | Speaker A/B within one clip, no voiceprints or cross-video identification |
| Poster/text OCR | Tesseract/PaddleOCR or locally benchmarked model | candidate date, place, title, participants; correct manually |
| Generic sport motion | pose estimator on explicitly consented material, manual keyframes | non-identifying annotation of silhouette timing, posture and movement for original animation design; no biometric matching or skill scores |
| Scene and audio labeling | local VLM/manual | broad arena type, lighting, costume, crowd/music category, not identity/location inference |
| Evidence merge | aligned timestamps, review UI | claim candidates and conflicting evidence |
| Derivative production | original performance, Blender, Unity animator | original rights-cleared game asset, not copied animation or re-used unlicensed soundtrack |

Operator uses local paths only from approved vault after gate: ffprobe -v error -show_format -show_streams -of json "$FILE"; use FFmpeg to extract a local audio proxy after verifying permission and resource bounds. Model support lists are not proof of ASR accuracy (Malagasy language code mg is listed in Whisper tokenizer); benchmark dialect, overlapping crowd noise, music, code-switching, names and numbers. Human native reviewer for important clips. No automatic face recognition, voice identity or biometric templates. No exact replication of real persons without rights, nor copying proprietary games/assets.

## Evidence timeline design
Each MediaSegment: asset ID; start_ms/end_ms; modality; draft text or objective label; original language; uncertainty; model version; rights scope; reviewer; revision. Every OCR field links to frame timestamp and box. Every translation links to original segment. Time in video is not date/time of event; separately capture uploaded date and estimated event date. Keep audio/music notes broad; licensing separately cleared. Cultural significance may require interviews.

## Synthetic review example
An imaginary 60-second clip has a poster at 00:04, commentator at 00:15 and generic arena view at 00:40. OCR guesses fictional event date; ASR gives a different name; local reviewer records unresolved fields and requests event sheet. Anonymous motion timing informs an original animation sketch after consent. No public fact automatically created. No infer injury, person identity or current activity.

## Search and game integration
Index only scope-cleared transcripts/annotations; keep separate raw/evidence and approved-public indexes. Query results cite approved source or segment, display uncertainty and source date. RAG abstains when missing reliable evidence. A game build receives signed/versioned projection of approved lore, original asset IDs and credits; not raw footage, private testimony, transcripts, biometric or API data.

## Throughput/storage planning (illustrative)
At 100 donated videos x 12 min = 20 hours; if 100 MB/min masters, 120 GB; 2 independent copies plus working copy ~360 GB before audio/proxies/checkpoints. At proxy bitrate 1 Mb/s, ~9 GB additional (20h x 3600 x 1e6 / 8 / 1e9). ASR compute = total audio hours / measured realtime factor (e.g. 20h / 4x = 5 processing hours; not benchmark). Reviewer 1.5x playback time = 30h minimum, plus contextual review; sample first. Measure actual bitrate, hardware, cost, WER/CER, timestamp quality, alias errors, segmentation coverage. Use consented adult sample across dialects; no external model uploads by default.

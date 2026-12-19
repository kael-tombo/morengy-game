# Facebook-first source to game flow
![Production data workflow](diagrams/facebook-to-game.svg)
```mermaid
flowchart TD
 A[Groups and pages] --> B[Human link discovery]
 C[Rights holder donations] --> D[Authorized media intake]
 B --> E[Private evidence register]
 D --> E
 E --> F[AI assisted analysis of authorized media]
 F --> G[Human verification and rights review]
 G -->|Approved biography| H[Hall of Legends]
 G -->|Approved derivative| I[Original game production]
 G -->|Pending or rejected| J[Restricted hold or delete]
 H -->|Withdrawal| K[Remove public derivatives]
 I -->|Withdrawal| K
```

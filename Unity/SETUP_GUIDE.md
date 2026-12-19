# 🥊 MORENGY - Unity Setup Guide

**Quick setup guide to get your first fight running in Unity**

---

> **Status, 19 December 2026:** the project has not been opened in Unity yet. The scripts were corrected by reading them. Expect the first open to show something to fix.

## First fight

1. Install Unity Hub, then Unity **2022.3.62f3** (any later 2022.3 version also works).
2. In the Hub, choose **Add project from disk** and select this `Unity` folder.
3. The first time it opens, the project creates `Assets/Scenes/PrototypeArena.unity` and loads it. If it does not, use the menu **Moraingy > Open Prototype Arena**.
4. Press **Play**.

The arena, fighters, camera and display are built by `Assets/Scripts/Prototype/PrototypeArena.cs`. There are no layers, tags or references to set up. Select the "Prototype Arena" object to change the difficulty, the round length or the size of the circle, or to let the computer play both sides.

| Key | Action |
|-----|--------|
| W A S D | Move, relative to the screen |
| Shift / C | Sprint / crouch |
| J / K / L | Light / heavy / special attack |
| I | Block (hold) |
| Space | Dodge |
| R | Catch your breath (stand still) |
| Esc | Pause |
| Enter | Fight again, after the match |

After the first open, commit the `.meta` files and the scene that Unity creates.

## Tests

**Window > General > Test Runner > PlayMode > Run All.** They check that fighters stand, stay in the circle, hit once per punch, pay for blocking and recover after a knockout, that the computer attacks a passive player, and that a full match finishes.

## Not there yet

Touch controls, an Android build, real models, animation and sound. The prototype uses Unity's built-in renderer; URP, which the blueprint asks for, should come in with the first real art.

---

## 🎨 Adding UI (Optional)

### Create Health Bars

1. Create UI Canvas: `GameObject > UI > Canvas`
2. Add Image for Player health bar:
   - Anchor: Top-Left
   - Position: (100, -50)
   - Size: (200, 20)
   - Color: Green

3. Add child Image for fill:
   - Anchor: Stretch both
   - Image Type: Filled
   - Fill Method: Horizontal
   - Color: Red

4. Add Fighter HUD component to Canvas
5. Assign references:
   - Fighter Stats: Player
   - Health Bar Fill: (the red fill image)

6. Repeat for AI opponent on the right side

---

## 🔊 Adding Audio (Optional)

### Create Audio Manager

1. Create empty GameObject: "AudioManager"
2. Add component: `Audio Manager (Custom Script)`
3. Assign audio clips when you have them

**Audio will work without clips** - just won't play sounds yet!

---

## 🎮 Advanced Setup

### Add Game Manager (Match System)

1. Create empty GameObject: "GameManager"
2. Add component: `Game Manager (Custom Script)`
3. Settings:
   - Player 1: Drag "Player"
   - Player 2: Drag "AI_Opponent"
   - Max Rounds: 3
   - Round Duration: 120
   - Player 1 Spawn Point: Create empty at (-3, 1, 0)
   - Player 2 Spawn Point: Create empty at (3, 1, 0)

This enables:
- Best of 3 rounds
- Round timer (2 minutes)
- Automatic round transitions
- Countdown sequences
- Win detection

---

### Add VFX Manager (Visual Effects)

1. Create empty GameObject: "VFXManager"
2. Add component: `VFX Manager (Custom Script)`
3. Effect prefabs can be added later
4. System will work without prefabs (just won't show effects)

---

### Add Round Announcer (UI Messages)

1. Create UI Panel: `GameObject > UI > Panel`
2. Name it: "AnnouncementPanel"
3. Set CanvasGroup component (alpha controls)
4. Add child Text: "AnnouncementText"
   - Font Size: 72
   - Alignment: Center
   - Anchor: Center

5. Add component to Panel: `Round Announcer (Custom Script)`
6. Assign text references

This shows: "FIGHT!", "ROUND 1", "KNOCKOUT!", etc.

---

## 🐛 Troubleshooting

### "Attacks Not Hitting"
**Solutions:**
- ✅ Ensure fighters are within Strike Range (1.5m default)
- ✅ Check Console for debug messages

### "AI Not Moving"
**Solutions:**
- ✅ Ensure AI Behavior has Opponent reference
- ✅ Check Fighter Controller has Opponent reference
- ✅ AI Behavior component is enabled

### "No Damage Being Dealt"
**Solutions:**
- ✅ Check damage values in Combat System
- ✅ Verify Fighter Stats component exists
- ✅ Look for OnHealthChanged event subscription
- ✅ Check Console for hit confirmations

### "Controls Not Working"
**Solutions:**
- ✅ Input Manager is on Player only (not AI)
- ✅ Input Manager has references to Fighter Controller and Combat System
- ✅ Check Input Manager is enabled
- ✅ Try alternative controls (mouse buttons)

---

## 🎓 Next Steps After Testing

### 1. Replace Cubes with 3D Models
- Import character model (FBX)
- Add Animator component
- Configure Animator Controller
- Keep all existing components

### 2. Add Animations
- Create Animator Controller
- Add animation states (Idle, Walk, Attack, etc.)
- Connect to Fighter Controller states
- Add animation events for hit timing

### 3. Add Visual Effects
- Create particle systems
- Assign to VFX Manager
- Integrate with Combat System
- Test hit effects

### 4. Add Sound Effects
- Import audio clips
- Assign to Audio Manager
- Test combat sounds
- Add music tracks

### 5. Build UI
- Create health/stamina bars
- Add combo counter
- Create round timer
- Build main menu

---

## 📚 Additional Resources

- **Full Documentation:** [Unity/README.md](README.md)
- **Controls Reference:** [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
- **Combat Design:** [../Docs/GDD/CoreCombatSystem.md](../Docs/GDD/CoreCombatSystem.md)
- **Development Guide:** [../GAME_DEVELOPMENT_GUIDE.md](../GAME_DEVELOPMENT_GUIDE.md)

---

## 💡 Tips for First-Time Setup

1. **Start Simple**
   - Get cubes fighting first
   - Add complexity gradually
   - Test each addition

2. **Use Console Logs**
   - Watch for debug messages
   - Check for errors
   - Verify hits registering

3. **Test AI Difficulties**
   - Start with Easy AI
   - Gradually increase difficulty
   - Find your preferred challenge

4. **Experiment with Stats**
   - Adjust fighter stats
   - Test different builds
   - Find balanced setups

5. **Save Often**
   - Save scene frequently
   - Create scene variants
   - Keep working backups

---

## 🎉 You're Ready!

Once everything is set up, you have a **fully functional fighting game prototype**!

### What Works:
- ✅ Character movement and controls
- ✅ Combat with multiple attack types
- ✅ AI opponent that fights back
- ✅ Health and stamina systems
- ✅ Combo system
- ✅ Blocking and dodging
- ✅ Win/lose conditions

### Next Phase:
Replace the cubes with 3D character models and animations to bring your Morengy fighters to life!

---

**"Morengy is not just a fight — it's our heritage."** 🇲🇬

**Happy Fighting!** 🥊

---

*Last Updated: January 13, 2025*
*For Unity 2022.3 LTS*

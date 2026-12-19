using UnityEngine;
using Morengy.Character;
using Morengy.Managers;

namespace Morengy.Prototype
{
    /// <summary>
    /// Health, breath, clock and messages, drawn without any art or fonts to
    /// import. The TextMeshPro display in Morengy.UI replaces it later.
    /// </summary>
    public class PrototypeHud : MonoBehaviour
    {
        private const float DesignHeight = 720f;
        private const float BarWidth = 420f;
        private const float Margin = 32f;

        private static readonly Color Ink = new Color(0.05f, 0.06f, 0.06f, 0.75f);
        private static readonly Color Paper = new Color(0.95f, 0.91f, 0.83f);
        private static readonly Color Health = new Color(0.80f, 0.33f, 0.22f);
        private static readonly Color Breath = new Color(0.42f, 0.66f, 0.62f);
        private static readonly Color Special = new Color(0.79f, 0.63f, 0.33f);

        private GameManager match;
        private string message = "";
        private float messageTime;
        private GUIStyle label;
        private GUIStyle big;

        public void Configure(GameManager gameManager)
        {
            match = gameManager;
        }

        private void OnEnable()
        {
            if (match == null) return;

            match.OnRoundStart += ShowRound;
            match.OnCountdown += Show;
            match.OnRoundEnd += ShowRoundEnd;
            match.OnMatchEnd += ShowMatchEnd;
        }

        private void OnDisable()
        {
            if (match == null) return;

            match.OnRoundStart -= ShowRound;
            match.OnCountdown -= Show;
            match.OnRoundEnd -= ShowRoundEnd;
            match.OnMatchEnd -= ShowMatchEnd;
        }

        private void Show(string text)
        {
            message = text;
            messageTime = Time.time;
        }

        private void ShowRound(int round) => Show($"Round {round}");

        private void ShowRoundEnd(FighterStats winner) =>
            Show(winner != null ? $"{winner.FighterName} takes the round" : "Round drawn");

        private void ShowMatchEnd(FighterStats winner) =>
            Show(winner != null ? $"{winner.FighterName} wins" : "Match drawn");

        private void Update()
        {
            if (match == null) return;

            MatchState state = match.GetMatchState();

            // Clear "FIGHT!" once the round is under way
            if (state == MatchState.RoundActive && Time.time - messageTime > 1f) message = "";

            if (Input.GetKeyDown(KeyCode.Escape))
            {
                if (state == MatchState.Paused) match.ResumeMatch();
                else if (state == MatchState.RoundActive) match.PauseMatch();
            }

            if (state == MatchState.MatchEnd && Input.GetKeyDown(KeyCode.Return))
            {
                match.RestartMatch();
            }
        }

        private void OnGUI()
        {
            if (match == null || match.Player1 == null || match.Player2 == null) return;

            if (label == null)
            {
                label = new GUIStyle { fontSize = 22, fontStyle = FontStyle.Bold };
                label.normal.textColor = Paper;
                big = new GUIStyle(label) { fontSize = 64, alignment = TextAnchor.MiddleCenter };
            }

            // Draw at a fixed height so it reads the same on every screen
            float scale = Screen.height / DesignHeight;
            GUI.matrix = Matrix4x4.Scale(new Vector3(scale, scale, 1f));
            float width = Screen.width / scale;

            DrawFighter(match.Player1, match.Player1RoundsWon, Margin, false);
            DrawFighter(match.Player2, match.Player2RoundsWon, width - Margin - BarWidth, true);

            int seconds = Mathf.Max(0, Mathf.CeilToInt(match.GetRoundTimer()));
            label.alignment = TextAnchor.UpperCenter;
            GUI.Label(new Rect(width / 2f - 60f, 30f, 120f, 40f), seconds.ToString(), label);

            MatchState state = match.GetMatchState();
            string centre = state == MatchState.Paused ? "Paused" : message;
            if (!string.IsNullOrEmpty(centre))
            {
                Fill(new Rect(0f, 270f, width, 110f), Ink);
                GUI.Label(new Rect(0f, 270f, width, 110f), centre, big);
            }

            string help = state == MatchState.MatchEnd
                ? "Enter: fight again"
                : "WASD move   J light   K heavy   L special   I block   Space dodge   R catch breath   Esc pause";
            GUI.Label(new Rect(0f, DesignHeight - 44f, width, 30f), help, label);
        }

        private void DrawFighter(FighterStats fighter, int roundsWon, float x, bool rightSide)
        {
            string title = roundsWon > 0 ? $"{fighter.FighterName}  ({roundsWon})" : fighter.FighterName;
            label.alignment = rightSide ? TextAnchor.UpperRight : TextAnchor.UpperLeft;
            GUI.Label(new Rect(x, 24f, BarWidth, 30f), title, label);

            DrawBar(new Rect(x, 54f, BarWidth, 22f), fighter.HealthPercentage / 100f, Health, rightSide);
            DrawBar(new Rect(x, 80f, BarWidth, 10f), fighter.StaminaPercentage / 100f, Breath, rightSide);
            DrawBar(new Rect(x, 94f, BarWidth, 6f), fighter.SpecialMeter / fighter.SpecialMeterMax, Special, rightSide);
        }

        private static void DrawBar(Rect area, float amount, Color colour, bool rightSide)
        {
            Fill(area, Ink);

            float filled = area.width * Mathf.Clamp01(amount);
            float x = rightSide ? area.xMax - filled : area.x;
            Fill(new Rect(x, area.y, filled, area.height), colour);
        }

        private static void Fill(Rect area, Color colour)
        {
            Color previous = GUI.color;
            GUI.color = colour;
            GUI.DrawTexture(area, Texture2D.whiteTexture);
            GUI.color = previous;
        }
    }
}

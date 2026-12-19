using UnityEngine;
using Morengy.AI;
using Morengy.Character;
using Morengy.Combat;
using Morengy.Core;
using Morengy.Managers;

namespace Morengy.Prototype
{
    /// <summary>
    /// Builds the first playable fight from simple shapes: one circle, two
    /// fighters, a camera and an on-screen display. Nothing here is final art,
    /// and the fighters are colours, not people.
    /// </summary>
    public class PrototypeArena : MonoBehaviour
    {
        [Header("Match")]
        [SerializeField] private AIDifficulty difficulty = AIDifficulty.Medium;
        [SerializeField] private bool computerPlaysBoth = false;
        [SerializeField] private float roundSeconds = 90f;
        [SerializeField] private float restSeconds = 4f;
        [SerializeField] private float countdownSeconds = 3f;

        [Header("Arena")]
        [SerializeField] private float radius = 7f;
        [SerializeField] private float startDistance = 5f;
        [SerializeField] private int spectators = 36;

        private static readonly Color Ivory = new Color(0.93f, 0.87f, 0.76f);
        private static readonly Color RedEarth = new Color(0.65f, 0.27f, 0.19f);
        private static readonly Color Sand = new Color(0.72f, 0.55f, 0.36f);
        private static readonly Color Ground = new Color(0.34f, 0.27f, 0.20f);

        public FighterStats Fighter1 { get; private set; }
        public FighterStats Fighter2 { get; private set; }
        public GameManager Match { get; private set; }
        public float Radius => radius;

        /// <summary>
        /// Change the match before it is built. Call while this GameObject is inactive.
        /// </summary>
        public void Configure(bool bothComputer, float round, float rest, float countdown)
        {
            computerPlaysBoth = bothComputer;
            roundSeconds = round;
            restSeconds = rest;
            countdownSeconds = countdown;
        }

        private void Awake()
        {
            BuildGround();
            BuildSpectators();
            BuildLight();

            Transform spawn1 = BuildSpawn("Spawn 1", Vector3.left);
            Transform spawn2 = BuildSpawn("Spawn 2", Vector3.right);

            Fighter1 = BuildFighter("Ivory", Ivory, spawn1);
            Fighter2 = BuildFighter("Red Earth", RedEarth, spawn2);

            SetControl(Fighter1, Fighter2, computerPlaysBoth);
            SetControl(Fighter2, Fighter1, true);

            BuildCamera(Fighter1.transform, Fighter2.transform);
            BuildMatch(spawn1, spawn2);
        }

        private FighterStats BuildFighter(string label, Color colour, Transform spawn)
        {
            var fighter = new GameObject(label);
            fighter.transform.SetParent(transform);
            fighter.transform.SetPositionAndRotation(spawn.position, spawn.rotation);

            var body = fighter.AddComponent<CharacterController>();
            body.height = 1.8f;
            body.radius = 0.4f;
            body.center = new Vector3(0f, 0.92f, 0f);

            var stats = fighter.AddComponent<FighterStats>();
            stats.SetIdentity(label, "Prototype", "");

            var controller = fighter.AddComponent<FighterController>();
            controller.SetArena(transform.position, radius);

            fighter.AddComponent<ComboTracker>();
            fighter.AddComponent<CombatSystem>();
            fighter.AddComponent<PrototypeFighterBody>().Build(colour);

            return stats;
        }

        private void SetControl(FighterStats fighter, FighterStats opponent, bool computer)
        {
            fighter.GetComponent<FighterController>().Opponent = opponent.transform;

            if (computer)
            {
                var ai = fighter.gameObject.AddComponent<AIBehavior>();
                ai.SetDifficulty(difficulty);
                ai.SetOpponent(opponent.transform);
                ai.enabled = false; // GameManager enables it when the round starts
            }
            else
            {
                fighter.gameObject.AddComponent<InputManager>().enabled = false;
            }
        }

        private void BuildMatch(Transform spawn1, Transform spawn2)
        {
            // Inactive while being set up, because GameManager.Awake checks its fighters
            var matchObject = new GameObject("Match");
            matchObject.SetActive(false);
            matchObject.transform.SetParent(transform);

            Match = matchObject.AddComponent<GameManager>();
            Match.Configure(Fighter1, Fighter2, spawn1, spawn2, roundSeconds, restSeconds, countdownSeconds);
            matchObject.AddComponent<PrototypeHud>().Configure(Match);
            matchObject.SetActive(true);
        }

        private Transform BuildSpawn(string label, Vector3 side)
        {
            var spawn = new GameObject(label).transform;
            spawn.SetParent(transform);
            spawn.SetPositionAndRotation(
                transform.position + side * (startDistance / 2f),
                Quaternion.LookRotation(-side));
            return spawn;
        }

        private void BuildGround()
        {
            // The plane is the only collider; the sand disc is decoration.
            GameObject plane = GameObject.CreatePrimitive(PrimitiveType.Plane);
            plane.name = "Ground";
            plane.transform.SetParent(transform, false);
            plane.transform.localScale = new Vector3(6f, 1f, 6f);
            plane.GetComponent<Renderer>().material.color = Ground;

            Transform sand = CreateShape(PrimitiveType.Cylinder, "Circle", transform, Sand);
            sand.localPosition = new Vector3(0f, 0.005f, 0f);
            sand.localScale = new Vector3((radius + 0.5f) * 2f, 0.01f, (radius + 0.5f) * 2f);
        }

        private void BuildSpectators()
        {
            for (int i = 0; i < spectators; i++)
            {
                float angle = i * Mathf.PI * 2f / spectators;
                float distance = radius + 2f + (i % 3) * 0.8f;
                float height = 0.75f + (i * 7 % 5) * 0.04f;

                Transform person = CreateShape(PrimitiveType.Capsule, "Spectator", transform,
                    Color.Lerp(Ground, i % 2 == 0 ? Ivory : RedEarth, 0.35f));
                person.localPosition = new Vector3(Mathf.Cos(angle) * distance, height, Mathf.Sin(angle) * distance);
                person.localScale = new Vector3(0.5f, height, 0.5f);
            }
        }

        private void BuildLight()
        {
            if (FindObjectOfType<Light>() != null) return;

            var sun = new GameObject("Late afternoon sun").AddComponent<Light>();
            sun.transform.SetParent(transform);
            sun.transform.rotation = Quaternion.Euler(38f, -35f, 0f);
            sun.type = LightType.Directional;
            sun.color = new Color(1f, 0.88f, 0.72f);
            sun.intensity = 1.2f;
            sun.shadows = LightShadows.Soft;
        }

        private void BuildCamera(Transform first, Transform second)
        {
            Camera view = Camera.main;
            if (view == null)
            {
                var cameraObject = new GameObject("Main Camera") { tag = "MainCamera" };
                view = cameraObject.AddComponent<Camera>();
                cameraObject.AddComponent<AudioListener>();
            }

            view.clearFlags = CameraClearFlags.SolidColor;
            view.backgroundColor = new Color(0.79f, 0.60f, 0.45f);
            view.fieldOfView = 45f;
            view.transform.position = transform.position + new Vector3(0f, 3f, -8f);
            view.transform.LookAt(transform.position + Vector3.up);

            var follow = view.GetComponent<FightingCameraController>();
            if (follow == null) follow = view.gameObject.AddComponent<FightingCameraController>();
            follow.SetFighters(first, second);
            follow.SetDistance(6f, 6.5f, 12f);
        }

        /// <summary>
        /// Create a primitive without its collider
        /// </summary>
        internal static Transform CreateShape(PrimitiveType type, string label, Transform parent, Color colour)
        {
            GameObject shape = GameObject.CreatePrimitive(type);
            shape.name = label;

            var shapeCollider = shape.GetComponent<Collider>();
            shapeCollider.enabled = false; // Destroy only takes effect at the end of the frame
            Destroy(shapeCollider);

            shape.transform.SetParent(parent, false);
            shape.GetComponent<Renderer>().material.color = colour;
            return shape.transform;
        }
    }
}

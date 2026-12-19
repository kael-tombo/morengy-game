using UnityEngine;
using Morengy.Character;
using Morengy.Combat;

namespace Morengy.Prototype
{
    /// <summary>
    /// A stand-in body that makes attacks, blocks, hits and knockdowns readable
    /// until there are real models and animations.
    /// </summary>
    public class PrototypeFighterBody : MonoBehaviour
    {
        private const float PoseSpeed = 14f;

        private static readonly Vector3 LeftGuard = new Vector3(-0.28f, 1.25f, 0.38f);
        private static readonly Vector3 RightGuard = new Vector3(0.28f, 1.20f, 0.30f);
        private static readonly Vector3 LeftBlock = new Vector3(-0.13f, 1.55f, 0.36f);
        private static readonly Vector3 RightBlock = new Vector3(0.13f, 1.55f, 0.36f);

        private FighterController controller;
        private CombatSystem combat;
        private Transform pose;
        private Transform leftFist;
        private Transform rightFist;
        private Renderer torso;
        private Color colour;
        private float flash;

        public void Build(Color bodyColour)
        {
            controller = GetComponent<FighterController>();
            combat = GetComponent<CombatSystem>();
            combat.OnHitTaken += OnHitTaken;
            colour = bodyColour;

            pose = new GameObject("Body").transform;
            pose.SetParent(transform, false);

            Transform torsoShape = PrototypeArena.CreateShape(PrimitiveType.Capsule, "Torso", pose, colour);
            torsoShape.localPosition = new Vector3(0f, 0.75f, 0f);
            torsoShape.localScale = new Vector3(0.55f, 0.75f, 0.4f);
            torso = torsoShape.GetComponent<Renderer>();

            Color skin = new Color(0.36f, 0.23f, 0.16f);
            Transform head = PrototypeArena.CreateShape(PrimitiveType.Sphere, "Head", pose, skin);
            head.localPosition = new Vector3(0f, 1.64f, 0.02f);
            head.localScale = Vector3.one * 0.32f;

            leftFist = BuildFist("Left fist", LeftGuard, skin);
            rightFist = BuildFist("Right fist", RightGuard, skin);
        }

        private Transform BuildFist(string label, Vector3 position, Color skin)
        {
            Transform fist = PrototypeArena.CreateShape(PrimitiveType.Sphere, label, pose, skin);
            fist.localPosition = position;
            fist.localScale = Vector3.one * 0.2f;
            return fist;
        }

        private void OnDestroy()
        {
            if (combat != null) combat.OnHitTaken -= OnHitTaken;
        }

        private void OnHitTaken(bool blocked)
        {
            flash = blocked ? 0.35f : 1f;
        }

        private void LateUpdate()
        {
            if (pose == null) return;

            float follow = 1f - Mathf.Exp(-PoseSpeed * Time.deltaTime);

            Vector3 left = combat.IsBlocking ? LeftBlock : LeftGuard;
            Vector3 right = combat.IsBlocking ? RightBlock : RightGuard;

            if (combat.IsAttacking)
            {
                Strike(ref left, ref right);
                leftFist.localPosition = left;
                rightFist.localPosition = right;
            }
            else
            {
                leftFist.localPosition = Vector3.Lerp(leftFist.localPosition, left, follow);
                rightFist.localPosition = Vector3.Lerp(rightFist.localPosition, right, follow);
            }

            pose.localRotation = Quaternion.Slerp(pose.localRotation, Quaternion.Euler(Lean(), 0f, 0f), follow);

            flash = Mathf.MoveTowards(flash, 0f, Time.deltaTime * 5f);
            torso.material.color = Color.Lerp(colour, Color.white, flash);
        }

        private void Strike(ref Vector3 left, ref Vector3 right)
        {
            // Out and back, furthest in the middle of the attack
            float extension = Mathf.Sin(combat.AttackProgress * Mathf.PI);

            switch (combat.CurrentAttack)
            {
                case AttackType.Light:
                    left = Vector3.Lerp(left, new Vector3(0f, 1.45f, 1.05f), extension);
                    break;

                case AttackType.Heavy:
                    right = Vector3.Lerp(right, new Vector3(0f, 1.35f, 1.3f), extension);
                    right += Vector3.right * (extension * 0.35f);
                    break;

                case AttackType.Special:
                    left = Vector3.Lerp(left, new Vector3(-0.1f, 1.5f, 1.35f), extension);
                    right = Vector3.Lerp(right, new Vector3(0.1f, 1.3f, 1.35f), extension);
                    break;
            }
        }

        private float Lean()
        {
            switch (controller.CurrentState)
            {
                case FighterState.KnockedDown: return -88f;
                case FighterState.Stunned: return -16f;
                case FighterState.Dodging: return -22f;
                case FighterState.Crouching: return 18f;
                case FighterState.Attacking: return 8f;
                default: return 0f;
            }
        }
    }
}

using System.Collections;
using NUnit.Framework;
using UnityEngine;
using UnityEngine.TestTools;
using Morengy.AI;
using Morengy.Character;
using Morengy.Combat;
using Morengy.Core;
using Morengy.Managers;
using Morengy.Prototype;

namespace Morengy.Tests
{
    public class PrototypeFightTests
    {
        private GameObject root;
        private PrototypeArena arena;

        private void StartArena(bool bothComputer = false, float round = 60f)
        {
            root = new GameObject("Arena under test");
            root.SetActive(false);
            arena = root.AddComponent<PrototypeArena>();
            arena.Configure(bothComputer, round, 0.2f, 0f);
            root.SetActive(true);
        }

        [UnityTearDown]
        public IEnumerator TearDown()
        {
            Time.timeScale = 1f;
            Object.Destroy(root);
            if (Camera.main != null) Object.Destroy(Camera.main.gameObject);
            yield return null;
        }

        private IEnumerator WaitForState(MatchState state, float timeout)
        {
            float deadline = Time.realtimeSinceStartup + timeout;
            while (arena.Match.GetMatchState() != state && Time.realtimeSinceStartup < deadline) yield return null;
            Assert.AreEqual(state, arena.Match.GetMatchState());
        }

        // Take both fighters away from the player and the computer, face to face
        private void TakeControl(float distance)
        {
            arena.Fighter1.GetComponent<InputManager>().enabled = false;
            arena.Fighter2.GetComponent<AIBehavior>().enabled = false;
            Vector3 half = Vector3.right * (distance / 2f);
            arena.Fighter1.GetComponent<FighterController>().ResetForRound(-half, Quaternion.LookRotation(Vector3.right));
            arena.Fighter2.GetComponent<FighterController>().ResetForRound(half, Quaternion.LookRotation(Vector3.left));
        }

        [UnityTest]
        public IEnumerator FightersStandOnTheGround()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);
            yield return new WaitForSeconds(0.2f);

            Assert.IsTrue(arena.Fighter1.GetComponent<FighterController>().IsGrounded);
            Assert.IsTrue(arena.Fighter2.GetComponent<FighterController>().IsGrounded);
            Assert.AreEqual(0f, arena.Fighter1.transform.position.y, 0.15f);
        }

        [UnityTest]
        public IEnumerator FightersCannotLeaveTheCircle()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);
            TakeControl(4f);

            var walker = arena.Fighter1.GetComponent<FighterController>();
            walker.SetMoveInput(Vector2.left);
            yield return new WaitForSeconds(4f);

            Vector3 position = walker.transform.position;
            position.y = 0f;
            Assert.Greater(position.magnitude, arena.Radius - 1f, "the fighter should have reached the edge");
            Assert.LessOrEqual(position.magnitude, arena.Radius + 0.1f);
        }

        [UnityTest]
        public IEnumerator APunchLandsOnceAndABlockSoftensIt()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);
            TakeControl(1.4f);

            var attacker = arena.Fighter1.GetComponent<CombatSystem>();
            var defender = arena.Fighter2.GetComponent<CombatSystem>();
            int hits = 0;
            float open = 0f, blocked = 0f;
            attacker.OnHitDealt += (target, damage, wasBlocked) =>
            {
                hits++;
                if (wasBlocked) blocked = damage; else open = damage;
            };

            attacker.PerformLightAttack();
            yield return new WaitForSeconds(1.5f);
            Assert.AreEqual(1, hits, "one punch, one hit");

            TakeControl(1.4f);
            defender.StartBlocking();
            yield return new WaitForSeconds(0.4f);
            attacker.PerformLightAttack();
            yield return new WaitForSeconds(0.8f);

            Assert.AreEqual(2, hits);
            Assert.Less(blocked, open);
            Assert.IsTrue(defender.IsBlocking, "a blocked hit should not break the guard");
        }

        [UnityTest]
        public IEnumerator BlockingCostsBreath()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);
            TakeControl(5f);

            float before = arena.Fighter2.CurrentStamina;
            arena.Fighter2.GetComponent<CombatSystem>().StartBlocking();
            yield return new WaitForSeconds(1f);

            Assert.Less(arena.Fighter2.CurrentStamina, before - 1f);
        }

        [UnityTest]
        public IEnumerator AKnockoutEndsTheRoundAndTheNextOneStartsFresh()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);

            arena.Fighter2.TakeDamage(1000f);
            Assert.AreEqual(1, arena.Match.Player1RoundsWon);
            Assert.AreEqual(MatchState.PostRound, arena.Match.GetMatchState());

            yield return WaitForState(MatchState.RoundActive, 6f);
            Assert.AreEqual(2, arena.Match.GetCurrentRound());
            Assert.Greater(arena.Fighter2.HealthPercentage, 99f);

            arena.Fighter2.TakeDamage(1000f);
            yield return WaitForState(MatchState.MatchEnd, 5f);
            Assert.AreEqual(2, arena.Match.Player1RoundsWon);
        }

        [UnityTest]
        public IEnumerator TheComputerComesToAPassivePlayer()
        {
            StartArena();
            yield return WaitForState(MatchState.RoundActive, 5f);

            float deadline = Time.time + 20f;
            while (Time.time < deadline && arena.Fighter1.HealthPercentage >= 100f) yield return null;

            Assert.Less(arena.Fighter1.HealthPercentage, 100f, "the computer never landed a hit in 20 seconds");
        }

        [UnityTest]
        [Timeout(120000)]
        public IEnumerator TwoComputersFinishAMatch()
        {
            StartArena(bothComputer: true, round: 20f);
            Time.timeScale = 4f;
            yield return WaitForState(MatchState.MatchEnd, 60f);
        }
    }
}

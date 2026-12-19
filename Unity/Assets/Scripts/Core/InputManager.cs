using UnityEngine;
using Morengy.Character;
using Morengy.Combat;

namespace Morengy.Core
{
    /// <summary>
    /// Handles player input and maps to fighter actions.
    /// Can be replaced with Unity's new Input System for more flexibility.
    /// </summary>
    public class InputManager : MonoBehaviour
    {
        [Header("Target Fighter")]
        [SerializeField] private FighterController fighter;
        [SerializeField] private CombatSystem combatSystem;

        [Header("Input Settings")]
        [SerializeField] private bool useAlternativeControls = false;
        [SerializeField] private float inputBufferTime = 0.2f;

        [Header("Key Bindings - Primary")]
        [SerializeField] private KeyCode lightAttackKey = KeyCode.J;
        [SerializeField] private KeyCode heavyAttackKey = KeyCode.K;
        [SerializeField] private KeyCode specialAttackKey = KeyCode.L;
        [SerializeField] private KeyCode blockKey = KeyCode.I;
        [SerializeField] private KeyCode dodgeKey = KeyCode.Space;
        [SerializeField] private KeyCode sprintKey = KeyCode.LeftShift;
        [SerializeField] private KeyCode restKey = KeyCode.R;

        [Header("Alternative Bindings (Gamepad-style)")]
        [SerializeField] private KeyCode altLightAttack = KeyCode.Mouse0;
        [SerializeField] private KeyCode altHeavyAttack = KeyCode.Mouse1;
        [SerializeField] private KeyCode altBlock = KeyCode.LeftControl;

        // Input state
        private Vector2 moveInput;
        private bool blockPressed;
        private float lastInputTime;

        private void Awake()
        {
            // Auto-find components if not assigned
            if (fighter == null)
                fighter = GetComponent<FighterController>();

            if (combatSystem == null)
                combatSystem = GetComponent<CombatSystem>();

            if (fighter == null || combatSystem == null)
            {
                Debug.LogError($"InputManager on {gameObject.name} missing required components!");
            }
        }

        private void OnDisable()
        {
            blockPressed = false;
            moveInput = Vector2.zero;

            if (fighter != null)
            {
                fighter.ClearInput();
                fighter.GetComponent<FighterStats>().SetResting(false);
            }

            if (combatSystem != null) combatSystem.StopBlocking();
        }

        private void Update()
        {
            if (fighter == null || combatSystem == null) return;

            HandleMovementInput();
            HandleCombatInput();
            HandleDefensiveInput();
            HandleUtilityInput();
        }

        #region Movement Input

        /// <summary>
        /// Handle WASD/Arrow key movement input
        /// </summary>
        private void HandleMovementInput()
        {
            // Read movement axes
            float horizontal = Input.GetAxisRaw("Horizontal");
            float vertical = Input.GetAxisRaw("Vertical");

            moveInput = RelativeToCamera(new Vector2(horizontal, vertical));

            // Send to fighter controller
            fighter.SetMoveInput(moveInput);

            // Sprint input
            bool isSprinting = Input.GetKey(sprintKey);
            fighter.SetSprintInput(isSprinting);

            // Crouch input (can be toggle or hold)
            bool isCrouching = Input.GetKey(KeyCode.C) || Input.GetKey(KeyCode.LeftControl);
            fighter.SetCrouchInput(isCrouching);
        }

        /// <summary>
        /// The camera circles the fight, so "right" must mean right on screen
        /// </summary>
        private static Vector2 RelativeToCamera(Vector2 input)
        {
            Camera view = Camera.main;
            if (view == null) return input;

            Vector3 forward = view.transform.forward;
            forward.y = 0f;
            forward.Normalize();
            Vector3 right = new Vector3(forward.z, 0f, -forward.x);

            Vector3 world = right * input.x + forward * input.y;
            return new Vector2(world.x, world.z);
        }

        #endregion

        #region Combat Input

        /// <summary>
        /// Handle attack inputs with buffering
        /// </summary>
        private void HandleCombatInput()
        {
            // Light Attack
            if (GetAttackInput(lightAttackKey, altLightAttack))
            {
                combatSystem.PerformLightAttack();
                RegisterInput();
            }

            // Heavy Attack
            if (GetAttackInput(heavyAttackKey, altHeavyAttack))
            {
                combatSystem.PerformHeavyAttack();
                RegisterInput();
            }

            // Special Attack
            if (Input.GetKeyDown(specialAttackKey))
            {
                combatSystem.PerformSpecialAttack();
                RegisterInput();
            }
        }

        /// <summary>
        /// Get attack input with primary/alternative key support
        /// </summary>
        private bool GetAttackInput(KeyCode primary, KeyCode alternative)
        {
            if (useAlternativeControls)
            {
                return Input.GetKeyDown(alternative);
            }
            return Input.GetKeyDown(primary);
        }

        #endregion

        #region Defensive Input

        /// <summary>
        /// Handle blocking and dodging
        /// </summary>
        private void HandleDefensiveInput()
        {
            // Block (hold to maintain)
            KeyCode currentBlockKey = useAlternativeControls ? altBlock : blockKey;

            if (Input.GetKeyDown(currentBlockKey))
            {
                combatSystem.StartBlocking();
                blockPressed = true;
            }

            if (Input.GetKey(currentBlockKey) && blockPressed)
            {
                // Maintain block
                if (!combatSystem.IsBlocking)
                {
                    combatSystem.StartBlocking();
                }
            }

            if (Input.GetKeyUp(currentBlockKey))
            {
                combatSystem.StopBlocking();
                blockPressed = false;
            }

            // Dodge/Roll
            if (Input.GetKeyDown(dodgeKey))
            {
                // With no direction held, the fighter dodges backward
                fighter.PerformDodge(moveInput);
                RegisterInput();
            }
        }

        #endregion

        #region Utility Input

        /// <summary>
        /// Handle rest, taunt, and other utility actions
        /// </summary>
        private void HandleUtilityInput()
        {
            // Rest stance (fast stamina regen, but vulnerable)
            bool standingStill = fighter.CurrentState == FighterState.Idle;
            fighter.GetComponent<FighterStats>().SetResting(standingStill && Input.GetKey(restKey));

            // Taunt (gain crowd meter)
            if (Input.GetKeyDown(KeyCode.T))
            {
                PerformTaunt();
            }
        }

        /// <summary>
        /// Perform taunt action
        /// </summary>
        private void PerformTaunt()
        {
            // Only taunt if not in combat action
            if (combatSystem.IsAttacking || combatSystem.IsBlocking) return;

            // Gain special meter from crowd
            FighterStats stats = fighter.GetComponent<FighterStats>();
            stats.GainSpecialMeter(10f);

            Debug.Log($"{stats.FighterName} taunts! Crowd loves it!");
            // Trigger taunt animation
        }

        #endregion

        #region Input Buffering

        /// <summary>
        /// Register input timestamp for buffering
        /// </summary>
        private void RegisterInput()
        {
            lastInputTime = Time.time;
        }

        /// <summary>
        /// Check if input is within buffer window
        /// </summary>
        public bool IsInputRecent()
        {
            return Time.time - lastInputTime < inputBufferTime;
        }

        #endregion

        #region Control Scheme Switching

        /// <summary>
        /// Switch between primary and alternative control schemes
        /// </summary>
        public void ToggleControlScheme()
        {
            useAlternativeControls = !useAlternativeControls;
            Debug.Log($"Switched to {(useAlternativeControls ? "Alternative" : "Primary")} controls");
        }

        /// <summary>
        /// Set control scheme explicitly
        /// </summary>
        public void SetControlScheme(bool useAlternative)
        {
            useAlternativeControls = useAlternative;
        }

        #endregion

        #region Public Accessors

        /// <summary>
        /// Get current movement input (for AI or replay systems)
        /// </summary>
        public Vector2 GetMoveInput() => moveInput;

        /// <summary>
        /// Check if blocking
        /// </summary>
        public bool IsBlockingInput() => blockPressed;

        #endregion

    }
}

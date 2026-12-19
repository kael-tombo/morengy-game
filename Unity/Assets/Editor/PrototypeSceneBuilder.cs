using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using Morengy.Prototype;

namespace Morengy.EditorTools
{
    /// <summary>
    /// Creates the prototype scene, so nobody has to assemble it by hand.
    /// </summary>
    public static class PrototypeSceneBuilder
    {
        private const string ScenePath = "Assets/Scenes/PrototypeArena.unity";

        [InitializeOnLoadMethod]
        private static void CreateOnFirstOpen()
        {
            // Wait until the editor has finished loading before touching scenes
            EditorApplication.delayCall += () =>
            {
                if (Application.isBatchMode || EditorApplication.isPlayingOrWillChangePlaymode) return;
                if (!File.Exists(ScenePath)) Create();
            };
        }

        [MenuItem("Moraingy/Open Prototype Arena")]
        public static void Open()
        {
            if (!File.Exists(ScenePath))
            {
                Create();
            }
            else if (EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo())
            {
                EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Single);
            }
        }

        private static void Create()
        {
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;

            Directory.CreateDirectory(Path.GetDirectoryName(ScenePath));
            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            new GameObject("Prototype Arena").AddComponent<PrototypeArena>();

            if (!EditorSceneManager.SaveScene(scene, ScenePath)) return;

            AssetDatabase.Refresh();
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
            Debug.Log("Prototype arena created. Press Play to fight.");
        }
    }
}

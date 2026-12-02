// NEEDLE_CODEGEN_START
// auto generated code - do not edit directly

#pragma warning disable

namespace Needle.Typescript.GeneratedComponents
{
	public partial class DragTargetPlacement : UnityEngine.MonoBehaviour
	{
		[UnityEngine.Tooltip("The DragControls that carries the object into and out of drag targets. Empty uses the first one on this object that does not disallow drag targets.")]
		public Needle.Engine.Components.DragControls @dragControls;
		[UnityEngine.Tooltip("Invoked when the object lands in a drag target, and at start when it is in one.")]
		public UnityEngine.Events.UnityEvent @onPlaced = new UnityEngine.Events.UnityEvent();
		[UnityEngine.Tooltip("Invoked when the object is dragged out of a drag target, and at start when it is in none.")]
		public UnityEngine.Events.UnityEvent @onRemoved = new UnityEngine.Events.UnityEvent();
		public void OnEnable() {}
		public void OnDisable() {}
		public void Start() {}
	}
}

// NEEDLE_CODEGEN_END
import { Behaviour, delayForFrames, DragControls, DragEndedEventArgs, DragTarget, DropTargetMode, EventList, serializable } from "@needle-tools/engine";

// Documentation → https://docs.needle.tools/scripting

/**
 * Raises {@link onPlaced} when the object lands in a {@link DragTarget} and {@link onRemoved} when
 * it is dragged out again, by listening to the object's {@link DragControls}. At start it raises the
 * one matching where the object is.
 *
 * @example A door whose hinge only works while it is mounted
 * ```ts
 * const placement = door.addComponent(DragTargetPlacement);
 * placement.onPlaced.addEventListener(() => hinge.enabled = true);
 * placement.onRemoved.addEventListener(() => hinge.enabled = false);
 * ```
 */
export class DragTargetPlacement extends Behaviour {

    /** The DragControls that carries the object into and out of drag targets. Empty uses the first one on this object that does not disallow drag targets. */
    @serializable(DragControls)
    dragControls: DragControls | null = null;

    /** Invoked when the object lands in a drag target, and at start when it is in one. */
    @serializable(EventList)
    onPlaced: EventList = new EventList();

    /** Invoked when the object is dragged out of a drag target, and at start when it is in none. */
    @serializable(EventList)
    onRemoved: EventList = new EventList();

    /** The drag target holding the object, or `null`. */
    get target(): DragTarget | null { return this._target; }

    private _target: DragTarget | null = null;
    private _raised = false;
    private _listening: DragControls | null = null;

    onEnable() {
        const drag = this.dragControls
            ?? this.gameObject.getComponents(DragControls).find(d => d.dragTargets !== DropTargetMode.Disallow)
            ?? null;
        if (!drag) return;
        drag.dragStarted.addEventListener(this.onDragStarted);
        drag.dragEnded.addEventListener(this.onDragEnded);
        this._listening = drag;
    }

    onDisable() {
        this._listening?.dragStarted.removeEventListener(this.onDragStarted);
        this._listening?.dragEnded.removeEventListener(this.onDragEnded);
        this._listening = null;
    }

    async start() {
        // targets adopt their children in their own start
        await delayForFrames(1, this.context);
        if (!this._raised) this.setTarget(this.findHolder());
    }

    // dragStarted fires once the target has released the object
    private onDragStarted = () => this.setTarget(null);

    // a refused or cancelled release can put the object back into the slot it came from
    private onDragEnded = (e: DragEndedEventArgs) => this.setTarget(e.dropped ? e.dropTarget : this.findHolder());

    private findHolder(): DragTarget | null {
        const object = this._listening?.dragObject ?? this.gameObject;
        return DragTarget.getInstances(this.context).find(t => t.occupants.includes(object)) ?? null;
    }

    private setTarget(target: DragTarget | null) {
        if (this._raised && !!target === !!this._target) {
            this._target = target;
            return;
        }
        this._raised = true;
        this._target = target;
        if (target) this.onPlaced.invoke();
        else this.onRemoved.invoke();
    }
}

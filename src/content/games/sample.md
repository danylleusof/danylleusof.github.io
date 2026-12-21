---
title: "Tactical Grid Combat Prototype"
tagline: "Turn-based tactics prototype in Unity featuring A* pathfinding, line-of-sight raycasting, and a command-pattern undo stack."
engine: "Unity / C#"
role: "Solo Gameplay Programmer"
previewGif: "https://placehold.co"
repoUrl: "https://github.com"
playUrl: "https://itch.io"
featured: true
---

## Overview

Built a modular turn-based combat sandbox in Unity to test deterministic grid movement, cover evaluation, and reversible player actions without coupling gameplay rules to MonoBehaviour scene objects.

## Key Engineering Contributions

* **Decoupled Grid Simulation.** Separated board state and pathfinding from Unity `GameObject` transforms so turn validation runs in pure C# and supports automated unit tests.
* **Command-Pattern Action History.** Encapsulated movement, attacks, and status effects as `ICommand` objects with `Execute()` and `Undo()` hooks for instant turn rewinding.
* **Cached Threat & Sight Maps.** Precomputed tile visibility bitmasks after each unit move instead of firing per-frame physics raycasts during AI target evaluation.

## Code Highlight: Reversible Move Command (C#)

```csharp
public sealed class MoveUnitCommand : ICombatCommand
{
    private readonly GridUnit _unit;
    private readonly GridCoord _from;
    private readonly GridCoord _to;
    private readonly int _actionPointCost;

    public MoveUnitCommand(GridUnit unit, GridCoord destination, int apCost)
    {
        _unit = unit;
        _from = unit.CurrentCoord;
        _to = destination;
        _actionPointCost = apCost;
    }

    public void Execute(CombatBoard board)
    {
        board.MoveUnit(_unit, _from, _to);
        _unit.SpendActionPoints(_actionPointCost);
    }

    public void Undo(CombatBoard board)
    {
        board.MoveUnit(_unit, _to, _from);
        _unit.RefundActionPoints(_actionPointCost);
    }
}
```

## Performance & Lessons Learned

* **Zero-Allocation Pathfinding.** Replaced per-query `List<Node>` allocations in A* with a reusable `NativeArray` and flat index binary heap, eliminating GC spikes during multi-unit AI turns.
* **Next Steps.** Add serialized replay playback using the existing `ICombatCommand` stream.

"use client";

import { useApp } from "@/components/AppProvider";
import { DEMO_GROUP_CODE } from "@/lib/constants";

export function DemoControls() {
  const {
    group,
    member,
    state,
    switchMember,
    simulateReset,
    toggleDemoControls,
  } = useApp();

  if (!group || group.code !== DEMO_GROUP_CODE) return null;

  return (
    <div className="relative">
      <button className="btn-ghost bg-paper px-3 py-2 text-xs shadow-sm" onClick={toggleDemoControls}>
        Demo
      </button>
      {state.demoControlsOpen && (
        <div className="card demo-panel p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold text-forest-deep">Demo Controls</p>
            <button className="text-xs font-bold text-muted" onClick={toggleDemoControls}>
              Hide
            </button>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted">
            Switch members to test the progress board, or jump the clock to the next
            9:00 AM IST drop.
          </p>
          <label className="mt-3 block text-xs font-bold">
            Switch member
            <select
              className="field mt-1"
              value={member?.id}
              onChange={(event) => switchMember(event.target.value)}
            >
              {group.members.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.avatar} {person.name}
                </option>
              ))}
            </select>
          </label>
          <button className="btn-secondary mt-3 w-full text-sm" onClick={() => void simulateReset()}>
            Simulate 9 AM IST Reset
          </button>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";

// Learning project: components, props, state, lists and forms.
// All names below are sample data.
const initialMembers = [
  { id: 1, name: "Alex Sample", role: "Member", joined: 2024 },
  { id: 2, name: "Priya Sample", role: "Volunteer", joined: 2023 },
  { id: 3, name: "Jordan Sample", role: "Member", joined: 2025 },
];

function MemberRow({ member }) {
  return (
    <li>
      <strong>{member.name}</strong> — {member.role} (joined {member.joined})
    </li>
  );
}

export default function App() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");

  const visibleMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase()) || member.role.toLowerCase().includes(search.toLowerCase())
  );

  function addMember(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setMembers([
      ...members,
      { id: Date.now(), name, role: "Member", joined: new Date().getFullYear() },
    ]);
    setNewName("");
  }

  return (
    <main>
      <h1>Club Member List</h1>
      <p>Showing {visibleMembers.length} of {members.length} members</p>
      <label>
        Search members{" "}
        <input placeholder="Search by name or role" value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      {search && <button onClick={() => setSearch("")}>Clear search</button>}
      <p>Try a name or a role.</p>
      {visibleMembers.length === 0 ? (
        <p>No members match your search.</p>
      ) : (
        <ul>
          {visibleMembers.map((member) => (
            <MemberRow key={member.id} member={member} />
          ))}
        </ul>
      )}
      <form onSubmit={addMember}>
        <label>
          New member{" "}
          <input value={newName} onChange={(event) => setNewName(event.target.value)} />
        </label>
        <button type="submit" disabled={!newName.trim()}>Add member</button>
      </form>
    </main>
  );
}

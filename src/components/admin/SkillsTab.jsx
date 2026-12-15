import { useState } from 'react';

export default function SkillsTab({ skills, onSaveSkills }) {
  const [groups, setGroups] = useState(skills);

  const updateItem = (groupIdx, itemIdx, field, value) => {
    const next = groups.map((g, gi) => {
      if (gi !== groupIdx) return g;
      return {
        ...g,
        items: g.items.map((item, ii) =>
          ii === itemIdx ? { ...item, [field]: value } : item
        ),
      };
    });
    setGroups(next);
  };

  const addSkill = (groupIdx) => {
    const next = groups.map((g, gi) => {
      if (gi !== groupIdx) return g;
      return {
        ...g,
        items: [
          ...g.items,
          { id: `sk-${Date.now()}`, name: 'New skill', level: 'Intermediate', learning: false },
        ],
      };
    });
    setGroups(next);
  };

  const removeSkill = (groupIdx, itemIdx) => {
    const next = groups.map((g, gi) => {
      if (gi !== groupIdx) return g;
      return {
        ...g,
        items: g.items.filter((_, ii) => ii !== itemIdx),
      };
    });
    setGroups(next);
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSkills(groups, 'Updated', 'Skills matrix');
  };

  return (
    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Skills</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Manage the 4 skill columns shown in &ldquo;What I work with&rdquo;.
          </p>
        </div>
        <button type="submit" className="bt bp">
          Save all skills
        </button>
      </div>

      <div className="ad-grid-2">
        {groups.map((group, gi) => (
          <div
            key={group.id}
            className="cd"
            style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>{group.heading}</h2>
              <button
                type="button"
                className="bt"
                style={{ height: '32px', padding: '0 12px' }}
                onClick={() => addSkill(gi)}
              >
                + Add
              </button>
            </div>

            {group.items.map((item, ii) => (
              <div
                key={item.id}
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <input
                  className="in"
                  placeholder="Skill name"
                  value={item.name}
                  onChange={(e) => updateItem(gi, ii, 'name', e.target.value)}
                />
                <input
                  className="in"
                  style={{ width: '130px' }}
                  placeholder="Level"
                  value={item.level}
                  onChange={(e) => updateItem(gi, ii, 'level', e.target.value)}
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', whiteSpace: 'nowrap' }}>
                  <input
                    type="checkbox"
                    checked={item.learning}
                    onChange={(e) => updateItem(gi, ii, 'learning', e.target.checked)}
                  />
                  Learning
                </label>
                <button
                  type="button"
                  className="ib"
                  title="Delete skill"
                  onClick={() => removeSkill(gi, ii)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </form>
  );
}

import { useState } from 'react';
import { useConfirm } from './ConfirmContext';

export default function SkillsTab({ skills, onSaveSkills }) {
  const confirm = useConfirm();
  const [groups, setGroups] = useState(skills);

  const updateGroupField = (groupIdx, field, value) => {
    setGroups(
      groups.map((g, gi) => (gi === groupIdx ? { ...g, [field]: value } : g))
    );
  };

  const addSkillTable = () => {
    const newGroup = {
      id: `s-${Date.now()}`,
      heading: 'New Category',
      tagline: 'Tools & technologies',
      icon: 'code',
      items: [
        {
          id: `sk-${Date.now()}`,
          name: 'New skill',
          level: 'Intermediate',
          learning: false,
        },
      ],
    };
    setGroups([...groups, newGroup]);
  };

  const removeSkillTable = async (groupIdx, heading) => {
    const ok = await confirm({
      title: 'Delete Skill Table',
      message: `Delete skill table "${heading}"?`,
    });
    if (!ok) return;
    setGroups(groups.filter((_, gi) => gi !== groupIdx));
  };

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h1>Skills</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Manage skill category tables shown in &ldquo;What I work with&rdquo;.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="button" className="bt" onClick={addSkillTable}>
            + Add Skill Table
          </button>
          <button type="submit" className="bt bp">
            Save all skills
          </button>
        </div>
      </div>

      <div className="ad-grid-2">
        {groups.map((group, gi) => (
          <div
            key={group.id}
            className="cd"
            style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <input
                className="in"
                style={{ fontFamily: "'Instrument Serif',serif", fontSize: '24px', height: '38px' }}
                value={group.heading}
                onChange={(e) => updateGroupField(gi, 'heading', e.target.value)}
                aria-label="Category heading"
              />
              <button
                type="button"
                className="bt"
                style={{ height: '32px', padding: '0 12px', flex: 'none' }}
                onClick={() => addSkill(gi)}
              >
                + Add
              </button>
              <button
                type="button"
                className="ib"
                title="Delete skill table"
                style={{ color: '#B3261E', width: '32px', height: '32px' }}
                onClick={() => removeSkillTable(gi, group.heading)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                </svg>
              </button>
            </div>

            <input
              className="in"
              placeholder="Short category tagline"
              value={group.tagline || ''}
              onChange={(e) => updateGroupField(gi, 'tagline', e.target.value)}
            />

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

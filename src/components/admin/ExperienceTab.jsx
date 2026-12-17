import { useState } from 'react';
import ThemedSelect from './ThemedSelect';

const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function ExperienceTab({ experience, onSaveExperience }) {
  const initialRoles =
    experience.roles && experience.roles.length > 0
      ? experience.roles
      : [
          {
            id: `role-${Date.now()}`,
            title: experience.role || 'QA Intern',
            type: 'Internship',
            dates: experience.dates || '',
            location: experience.location || 'Remote',
            statusClass: experience.statusClass || 'c',
            statusLabel: experience.statusLabel || 'Completed',
            summary: (experience.highlights || []).join(' '),
            skills: [],
          },
        ];

  const [orgForm, setOrgForm] = useState({
    organization: experience.organization || experience.company || 'Za Charity Feed Foundation',
    totalDuration: experience.totalDuration || experience.dates || '6 mos',
    location: experience.location || 'Remote / India',
    logoUrl: experience.logoUrl || '',
  });
  const [roles, setRoles] = useState(initialRoles);
  const [selectedId, setSelectedId] = useState(initialRoles[0]?.id || null);

  const selectedRole = roles.find((r) => r.id === selectedId) || roles[0] || null;
  const [skillsInput, setSkillsInput] = useState((selectedRole?.skills || []).join(', '));

  const selectRole = (role) => {
    setSelectedId(role.id);
    setSkillsInput((role.skills || []).join(', '));
  };

  const updateRole = (id, field, value) => {
    setRoles(
      roles.map((r) => {
        if (r.id !== id) return r;
        const next = { ...r, [field]: value };
        if (field === 'statusLabel') {
          next.statusClass = STATUS_MAP[value] || 'c';
        }
        return next;
      })
    );
  };

  const handleAddExperience = () => {
    const newRole = {
      id: `role-${Date.now()}`,
      title: 'New Role',
      type: 'Full-time',
      dates: 'Present',
      location: orgForm.location || 'Remote',
      statusClass: 'i',
      statusLabel: 'In progress',
      summary: '',
      skills: [],
    };
    const nextRoles = [newRole, ...roles];
    setRoles(nextRoles);
    setSelectedId(newRole.id);
    setSkillsInput('');
  };

  const handleMoveRole = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= roles.length) return;
    const next = [...roles];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setRoles(next);
  };

  const handleDeleteRole = (role) => {
    if (!window.confirm(`Delete experience role "${role.title}"?`)) return;
    const next = roles.filter((r) => r.id !== role.id);
    setRoles(next);
    if (selectedId === role.id) {
      const nextSelected = next[0] || null;
      setSelectedId(nextSelected?.id || null);
      setSkillsInput((nextSelected?.skills || []).join(', '));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveExperience(
      {
        ...experience,
        ...orgForm,
        company: orgForm.organization,
        role: roles[0]?.title || experience.role,
        dates: orgForm.totalDuration,
        roles,
      },
      'Updated',
      `${orgForm.organization} experience (${roles.length} roles)`
    );
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h1>Experience</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Manage your organization details and multiple career roles in the timeline.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="button" className="bt bp" onClick={handleAddExperience}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 5v14M5 12h14" />
            </svg>
            + Add experience
          </button>
          <button type="submit" className="bt">
            Save experience
          </button>
        </div>
      </div>

      {/* Organization Header Settings */}
      <div className="cd" style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        <div>
          <div className="lb">Organization</div>
          <input
            className="in"
            value={orgForm.organization}
            onChange={(e) => setOrgForm({ ...orgForm, organization: e.target.value })}
          />
        </div>
        <div>
          <div className="lb">Total Duration</div>
          <input
            className="in"
            value={orgForm.totalDuration}
            onChange={(e) => setOrgForm({ ...orgForm, totalDuration: e.target.value })}
          />
        </div>
        <div>
          <div className="lb">Location</div>
          <input
            className="in"
            value={orgForm.location}
            onChange={(e) => setOrgForm({ ...orgForm, location: e.target.value })}
          />
        </div>
        <div>
          <div className="lb">Logo URL (optional)</div>
          <input
            className="in"
            placeholder="https://..."
            value={orgForm.logoUrl}
            onChange={(e) => setOrgForm({ ...orgForm, logoUrl: e.target.value })}
          />
        </div>
      </div>

      <div className="ad-split">
        <div className="cd">
          <div className="th">
            <span className="mo" style={{ flex: 1 }}>Roles ({roles.length})</span>
            <span className="mo" style={{ width: '100px' }}>Status</span>
            <span style={{ width: '116px' }} />
          </div>
          {roles.map((role, idx) => (
            <div
              key={role.id}
              className={`row ${selectedRole?.id === role.id ? 'row-selected' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => selectRole(role)}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: "400 22px/1.15 'Instrument Serif',serif" }}>
                  {role.title}
                </div>
                <div className="mo" style={{ marginTop: '4px' }}>
                  {role.type} · {role.dates}
                </div>
              </div>
              <span style={{ width: '100px' }}>
                <span className={`st ${role.statusClass || 'c'}`}>
                  <i />
                  {role.statusLabel || 'Completed'}
                </span>
              </span>
              <button
                type="button"
                className="ib"
                title="Move up"
                disabled={idx === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMoveRole(idx, -1);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6 14l6-6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                className="ib"
                title="Move down"
                disabled={idx === roles.length - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMoveRole(idx, 1);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6 10l6 6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="ib"
                title="Delete role"
                style={{ color: '#B3261E' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteRole(role);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {selectedRole && (
          <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2>Edit role</h2>
            <div>
              <div className="lb">Role Title</div>
              <input
                className="in"
                value={selectedRole.title}
                onChange={(e) => updateRole(selectedRole.id, 'title', e.target.value)}
              />
            </div>
            <div className="ad-grid-2">
              <div>
                <div className="lb">Type</div>
                <input
                  className="in"
                  value={selectedRole.type}
                  onChange={(e) => updateRole(selectedRole.id, 'type', e.target.value)}
                />
              </div>
              <div>
                <div className="lb">Status</div>
                <ThemedSelect
                  ariaLabel="Role status"
                  value={selectedRole.statusLabel || 'Completed'}
                  options={['Completed', 'In progress', 'Planned']}
                  onChange={(val) => updateRole(selectedRole.id, 'statusLabel', val)}
                />
              </div>
            </div>
            <div className="ad-grid-2">
              <div>
                <div className="lb">Dates / Duration</div>
                <input
                  className="in"
                  value={selectedRole.dates}
                  onChange={(e) => updateRole(selectedRole.id, 'dates', e.target.value)}
                />
              </div>
              <div>
                <div className="lb">Location</div>
                <input
                  className="in"
                  value={selectedRole.location || ''}
                  onChange={(e) => updateRole(selectedRole.id, 'location', e.target.value)}
                />
              </div>
            </div>
            <div>
              <div className="lb">Summary</div>
              <textarea
                className="in"
                value={selectedRole.summary || ''}
                onChange={(e) => updateRole(selectedRole.id, 'summary', e.target.value)}
              />
            </div>
            <div>
              <div className="lb">Skills (comma separated — unlimited)</div>
              <textarea
                className="in"
                rows={3}
                placeholder="e.g. Manual Testing, Playwright, Python, SQL, API Testing, ..."
                value={skillsInput}
                onChange={(e) => {
                  const raw = e.target.value;
                  setSkillsInput(raw);
                  updateRole(
                    selectedRole.id,
                    'skills',
                    raw
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  );
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
              <button type="submit" className="bt bp">
                Save experience
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

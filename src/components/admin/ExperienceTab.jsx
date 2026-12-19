import { useMemo, useState } from 'react';
import { useConfirm } from './ConfirmContext';
import ThemedSelect from './ThemedSelect';

const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function ExperienceTab({ experience, onSaveExperience }) {
  const confirm = useConfirm();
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

  const handleDeleteRole = async (role) => {
    const ok = await confirm({
      title: 'Delete Experience Role',
      message: `Delete experience role "${role.title}"?`,
    });
    if (!ok) return;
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

  const autoSummary = useMemo(() => {
    const activeRole =
      roles.find(
        (r) =>
          r.statusClass === 'i' ||
          (r.statusLabel || '').toLowerCase().includes('progress') ||
          (r.dates || '').toLowerCase().includes('present')
      ) ||
      roles.find((r) => r.statusClass === 'c') ||
      roles[0];

    const datesStr = activeRole?.dates || '';
    const startMonth = datesStr.split(/[–-]/)[0]?.trim() || '—';

    return {
      organization: activeRole?.organization || orgForm.organization || '—',
      role: activeRole?.title || '—',
      startMonth,
      statusClass: activeRole?.statusClass || 'c',
      statusLabel: activeRole?.statusLabel || 'Completed',
      isCurrent: activeRole?.statusClass === 'i' || (datesStr || '').toLowerCase().includes('present'),
    };
  }, [roles, orgForm.organization]);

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
            Add experience
          </button>
          <button type="submit" className="bt">
            Save experience
          </button>
        </div>
      </div>

      {/* Auto-Computed Read-Only Experience Summary */}
      <div
        className="cd"
        style={{
          padding: '20px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          alignItems: 'center',
          background: '#FBF8F2',
        }}
      >
        <div>
          <span className="mo">{autoSummary.isCurrent ? 'Current Company' : 'Last Completed Company'}</span>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#1A0D10', marginTop: '4px' }}>
            {autoSummary.organization}
          </div>
        </div>
        <div>
          <span className="mo">{autoSummary.isCurrent ? 'Current Role' : 'Latest Role'}</span>
          <div style={{ font: "400 22px/1.15 'Instrument Serif',serif", color: '#1A0D10', marginTop: '4px' }}>
            {autoSummary.role}
          </div>
        </div>
        <div>
          <span className="mo">Start Month</span>
          <div style={{ fontWeight: 600, fontSize: '15px', color: '#4A383C', marginTop: '4px' }}>
            {autoSummary.startMonth}
          </div>
        </div>
        <div>
          <span className="mo">Status (Auto-synced)</span>
          <div style={{ marginTop: '6px' }}>
            <span className={`st ${autoSummary.statusClass}`}>
              <i />
              {autoSummary.statusLabel}
            </span>
          </div>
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

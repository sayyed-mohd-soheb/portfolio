import { useEffect, useRef, useState } from 'react';
import { useConfirm } from './ConfirmContext';
import ThemedSelect from './ThemedSelect';

const AVAILABILITY_OPTIONS = [
  'Open to Full-Time & Freelance',
  'Open to Full-Time Roles',
  'Available for Freelance & Consulting',
  'Open to Collaborations',
  'Currently Booked',
];

const DEFAULT_MODULES = {
  aboutUpcoming: true,
  docsHub: false,
  contentStudio: false,
  servicesSection: false,
};

function buildInitialForm(settings = {}) {
  return {
    monogram: settings.monogram ?? 'S. M.',
    ownerName: settings.ownerName ?? '',
    tagline: settings.tagline ?? '',
    location: settings.location ?? 'Mumbai, India · IST',
    copyrightYear: settings.copyrightYear ?? String(new Date().getFullYear()),
    email: settings.email ?? '',
    phone: settings.phone ?? '',
    linkedin: settings.linkedin ?? '',
    github: settings.github ?? '',
    instagram: settings.instagram ?? '',
    instagramHandle: settings.instagramHandle ?? '',
    kaggle: settings.kaggle ?? '',
    youtube: settings.youtube ?? '',
    xUrl: settings.xUrl ?? '',
    bookingUrl: settings.bookingUrl ?? '',
    availabilityStatus: settings.availabilityStatus ?? 'Open to Full-Time & Freelance',
    showAvailabilityBadge: settings.showAvailabilityBadge ?? true,
    freelanceMode: settings.freelanceMode ?? false,
    announcementText: settings.announcementText ?? '',
    notificationEmail: settings.notificationEmail ?? '',
    analyticsId: settings.analyticsId ?? '',
    maintenanceMode: settings.maintenanceMode ?? false,
    modules: {
      ...DEFAULT_MODULES,
      ...(settings.modules || {}),
    },
    portraitUrl: settings.portraitUrl ?? '',
    portraitAlt: settings.portraitAlt ?? '',
  };
}

function ToggleRow({ title, subtitle, checked, onToggle }) {
  return (
    <div className="row" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: '14px', color: '#1A0D10' }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: '12px', color: '#6A565A', marginTop: '2px' }}>{subtitle}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        aria-label={title}
        className={`tg ${checked ? '' : 'off'}`}
        onClick={onToggle}
      />
    </div>
  );
}

export default function SettingsTab({
  settings,
  portfolio,
  storageMode = 'json',
  onSaveSettings,
  onRestorePortfolio,
  onResetAll,
}) {
  const confirm = useConfirm();
  const [form, setForm] = useState(() => buildInitialForm(settings));
  const [backupNotice, setBackupNotice] = useState('');
  const importInputRef = useRef(null);

  useEffect(() => {
    setForm(buildInitialForm(settings));
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(form, 'Updated', 'Site & Hub Settings');
  };

  const toggleModule = (key) => {
    setForm((prev) => ({
      ...prev,
      modules: {
        ...prev.modules,
        [key]: !prev.modules[key],
      },
    }));
  };

  const handleExportBackup = () => {
    const payload = portfolio || { settings: form };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('Exported full JSON backup.');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBackupNotice('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !parsed.settings || !parsed.seo) {
        setBackupNotice('Invalid backup file: missing settings or seo sections.');
        return;
      }
      const ok = await confirm({
        title: 'Restore Backup',
        message: 'Restore this backup? Current portfolio data will be replaced.',
        confirmLabel: 'Restore',
        danger: false,
      });
      if (!ok) {
        return;
      }
      if (onRestorePortfolio) {
        await onRestorePortfolio(parsed);
        setBackupNotice('Backup restored successfully.');
      }
    } catch {
      setBackupNotice('Could not parse JSON backup file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResetConfirm = async () => {
    const ok = await confirm({
      title: 'Reset to Sample Data',
      message: 'Reset ALL portfolio content and settings back to sample data?',
      note: 'This action cannot be undone unless you have exported a JSON backup.',
      confirmLabel: 'Reset All',
    });
    if (ok) {
      onResetAll?.();
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1>Settings</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Central control for your identity, contact channels, freelancing mode, content modules, and backups.
          </p>
        </div>
        <button
          type="submit"
          form="settings-form"
          className="bt bp"
        >
          Save all settings
        </button>
      </div>

      <form
        id="settings-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '880px' }}
      >
        {/* 1. Identity & Footer */}
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <span className="mo" style={{ color: '#7A1530' }}>01 · Brand &amp; Footer</span>
            <h2 style={{ marginTop: '4px' }}>Identity &amp; Footer</h2>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Monogram (Admin &amp; Aria)</div>
              <input
                className="in"
                value={form.monogram}
                onChange={(e) => setForm({ ...form, monogram: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">Your Name</div>
              <input
                className="in"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
              />
            </div>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Location &amp; Timezone</div>
              <input
                className="in"
                placeholder="Mumbai, India · IST"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">Copyright Year</div>
              <input
                className="in"
                value={form.copyrightYear}
                onChange={(e) => setForm({ ...form, copyrightYear: e.target.value })}
              />
            </div>
          </div>

          <div>
            <div className="lb">Footer Tagline</div>
            <input
              className="in"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>
        </div>

        {/* 2. Contact & Social Channels */}
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <span className="mo" style={{ color: '#7A1530' }}>02 · Direct Channels</span>
            <h2 style={{ marginTop: '4px' }}>Contact &amp; Social Links</h2>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Email URL (e.g. mailto:you@email.com)</div>
              <input
                className="in"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">Phone / WhatsApp Number</div>
              <input
                className="in"
                placeholder="9892490365"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">LinkedIn URL</div>
              <input
                className="in"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">GitHub URL</div>
              <input
                className="in"
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
              />
            </div>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Instagram URL</div>
              <input
                className="in"
                value={form.instagram}
                onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">Instagram Handle</div>
              <input
                className="in"
                placeholder="@sayyedshoaib0786"
                value={form.instagramHandle}
                onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
              />
            </div>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Kaggle / Data Science Profile URL</div>
              <input
                className="in"
                placeholder="https://kaggle.com/..."
                value={form.kaggle}
                onChange={(e) => setForm({ ...form, kaggle: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">YouTube / X URL</div>
              <input
                className="in"
                placeholder="https://youtube.com/... or https://x.com/..."
                value={form.youtube}
                onChange={(e) => setForm({ ...form, youtube: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* 3. Availability & Freelance / Business Mode */}
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <span className="mo" style={{ color: '#7A1530' }}>03 · Work &amp; Business</span>
            <h2 style={{ marginTop: '4px' }}>Availability &amp; Freelancing Mode</h2>
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Availability Status</div>
              <ThemedSelect
                value={form.availabilityStatus}
                options={AVAILABILITY_OPTIONS}
                onChange={(val) => setForm({ ...form, availabilityStatus: val })}
              />
            </div>
            <div>
              <div className="lb">Call / Booking Link (Calendly / Cal.com)</div>
              <input
                className="in"
                placeholder="https://cal.com/your-handle/15min"
                value={form.bookingUrl}
                onChange={(e) => setForm({ ...form, bookingUrl: e.target.value })}
              />
            </div>
          </div>

          <div>
            <div className="lb">Announcement / Availability Note (Optional)</div>
            <input
              className="in"
              placeholder="e.g. Available for AI/ML freelance projects & full-time Data Science roles."
              value={form.announcementText}
              onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
            />
          </div>

          <div style={{ borderTop: '1px solid #E8DFD1', paddingTop: '6px' }}>
            <ToggleRow
              title="Show Availability Badge on Site"
              subtitle="Displays your current availability status on the Contact / Final Scene section."
              checked={form.showAvailabilityBadge}
              onToggle={() =>
                setForm((prev) => ({ ...prev, showAvailabilityBadge: !prev.showAvailabilityBadge }))
              }
            />
            <ToggleRow
              title="Freelance & Services Mode"
              subtitle="Enables freelance / consulting CTA & booking link visibility alongside your job portfolio."
              checked={form.freelanceMode}
              onToggle={() =>
                setForm((prev) => ({ ...prev, freelanceMode: !prev.freelanceMode }))
              }
            />
          </div>
        </div>

        {/* 4. Site Modules, Content Studio & Deployment */}
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <span className="mo" style={{ color: '#7A1530' }}>04 · Hub Controls</span>
            <h2 style={{ marginTop: '4px' }}>Site Modules &amp; Deployment</h2>
          </div>

          <div>
            <ToggleRow
              title="About Me — Upcoming Overlay"
              subtitle="Keep the blurred Upcoming state active on /about until the page is ready."
              checked={form.modules.aboutUpcoming}
              onToggle={() => toggleModule('aboutUpcoming')}
            />
            <ToggleRow
              title="Docs Hub (Knowledge Base)"
              subtitle="Prepare / mark your personal documentation & notes hub as active."
              checked={form.modules.docsHub}
              onToggle={() => toggleModule('docsHub')}
            />
            <ToggleRow
              title="Content Studio (Articles & Posts)"
              subtitle="Prepare / mark your blog and content studio module as active."
              checked={form.modules.contentStudio}
              onToggle={() => toggleModule('contentStudio')}
            />
            <ToggleRow
              title="Maintenance Mode"
              subtitle="Flag the site as under maintenance when making major updates."
              checked={form.maintenanceMode}
              onToggle={() =>
                setForm((prev) => ({ ...prev, maintenanceMode: !prev.maintenanceMode }))
              }
            />
          </div>

          <div className="ad-grid-2">
            <div>
              <div className="lb">Contact Alert Email</div>
              <input
                className="in"
                placeholder="sayyedsoheb145@gmail.com"
                value={form.notificationEmail}
                onChange={(e) => setForm({ ...form, notificationEmail: e.target.value })}
              />
            </div>
            <div>
              <div className="lb">Analytics Measurement ID (GA4 / Plausible)</div>
              <input
                className="in"
                placeholder="G-XXXXXXXXXX"
                value={form.analyticsId}
                onChange={(e) => setForm({ ...form, analyticsId: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
            <button type="submit" className="bt bp">
              Save all settings
            </button>
          </div>
        </div>
      </form>

      {/* 5. Data Backup & Danger Zone */}
      <div
        className="cd"
        style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          maxWidth: '880px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mo" style={{ color: '#7A1530' }}>05 · Backup &amp; Safety</span>
            <h2 style={{ marginTop: '4px' }}>Data Backup &amp; Reset</h2>
          </div>
          <span
            style={{
              padding: '5px 12px',
              borderRadius: '999px',
              background: '#F3EDE2',
              border: '1px solid #DCD1BE',
              fontSize: '12px',
              fontWeight: 600,
              color: '#4A383C',
            }}
          >
            Storage: {storageMode === 'mongodb' ? 'MongoDB' : 'Local JSON'}
          </span>
        </div>

        {backupNotice && (
          <div
            role="status"
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              background: '#F3EDE2',
              border: '1px solid #DCD1BE',
              fontSize: '13px',
              fontWeight: 600,
              color: '#1A0D10',
            }}
          >
            {backupNotice}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" className="bt" onClick={handleExportBackup}>
              Export JSON Backup
            </button>
            <button
              type="button"
              className="bt"
              onClick={() => importInputRef.current?.click()}
            >
              Restore from JSON
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
          </div>

          <button type="button" className="bt bd" onClick={handleResetConfirm}>
            Reset to sample data
          </button>
        </div>
      </div>
    </>
  );
}

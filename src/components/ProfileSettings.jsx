import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, User, Globe, Shield } from 'lucide-react';

export default function ProfileSettings({ profile, updateProfile }) {
  const [targetCompany, setTargetCompany] = useState(profile.targetCompany || 'Google');
  const [language, setLanguage] = useState(profile.language || 'javascript');
  const [experience, setExperience] = useState(profile.experience || 'Intermediate');
  const [fullName, setFullName] = useState(profile.fullName || 'Software Engineer Candidate');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      targetCompany,
      language,
      experience,
      fullName
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <div className="page-header">
        <div>
          <h2>Profile & Interview Target Settings</h2>
          <p className="page-subtitle">Configure your target targets so that PrepGenius can customize recommendations and roadmaps.</p>
        </div>
      </div>

      <form className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSave}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
          <Settings size={20} style={{ color: 'var(--color-primary)' }} />
          Personalization Preferences
        </h3>

        {saved && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', backgroundColor: 'var(--color-success-glow)', border: '1px solid var(--color-success)', color: 'var(--color-success-hover)', borderRadius: '6px', fontSize: '0.9rem' }}>
            <CheckCircle2 size={16} /> Target configurations updated successfully!
          </div>
        )}

        <div className="settings-grid">
          
          {/* Full Name */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><User size={14} /> Profile Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Candidate Name"
              required
            />
          </div>

          {/* Target Company */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Globe size={14} /> Target Interview Company</label>
            <select 
              className="form-select"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
            >
              <option value="Google">Google</option>
              <option value="Amazon">Amazon</option>
              <option value="Meta">Meta</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Netflix">Netflix</option>
              <option value="Stripe">Stripe</option>
            </select>
          </div>

          {/* Preferred Language */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Settings size={14} /> Default Workspace Language</label>
            <select 
              className="form-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>

          {/* Experience Level */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Shield size={14} /> Experience Target Preset</label>
            <select 
              className="form-select"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="Beginner">Beginner (College Student / Junior)</option>
              <option value="Intermediate">Intermediate (L4 SWE / 2-4 YOE)</option>
              <option value="Advanced">Advanced (L5/L6 Senior / 5+ YOE)</option>
            </select>
          </div>

        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

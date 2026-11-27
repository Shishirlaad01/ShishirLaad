import { useEffect, useRef } from 'react';
import { track } from '../lib/track.js';

// One tailored resume per role. Files live in public/resumes/.
const roles = [
  {
    id: 'pm',
    label: 'Agile Project Manager / Sr. Business Analyst',
    file: '/resumes/Shishir_laad_Project_Manager.pdf',
    event: 'resume_project_manager',
  },
  {
    id: 'po',
    label: 'Product Manager / Owner',
    file: '/resumes/Shishir_laad_Product_Manager.pdf',
    event: 'resume_product_manager',
  },
  {
    id: 'sm',
    label: 'Scrum Master',
    file: '/resumes/Shishir_Laad_Scrum_Master_Resume.pdf',
    event: 'resume_scrum_master',
  },
];

// Native <dialog> gives focus trapping, Esc to close and a backdrop for free.
export default function ResumePicker({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function pick(role) {
    track('resume_download');
    track(role.event);
    onClose();
  }

  return (
    <dialog
      ref={ref}
      className="resume-picker"
      aria-labelledby="resume-picker-title"
      onClose={onClose}
      // Clicking the backdrop (the dialog element itself, outside the card) closes it.
      onClick={e => { if (e.target === ref.current) onClose(); }}
    >
      <div className="resume-picker-card">
        <button type="button" className="resume-picker-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <h2 id="resume-picker-title">Which role are you hiring for?</h2>
        <div className="resume-picker-options">
          {roles.map(role => (
            <a
              key={role.id}
              href={role.file}
              download
              className="resume-picker-option"
              onClick={() => pick(role)}
            >
              {role.label}
            </a>
          ))}
        </div>
      </div>
    </dialog>
  );
}

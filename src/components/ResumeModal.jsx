import Modal from './Modal';
import { PROFILE } from '../data/profile';

const RESUME_TRACKS = [
  PROFILE.resumes.frontend,
  PROFILE.resumes.fullstack,
];

export default function ResumeModal({ isOpen, activeTrack = 'frontend', onChangeTrack, onClose }) {
  const currentResume = PROFILE.resumes[activeTrack] ?? PROFILE.resumes.frontend;

  return (
    <Modal isOpen={isOpen} onClose={onClose} sizeClass="modal-xl">
      <div className="modal-header border-0 pb-0 d-flex justify-content-between align-items-center flex-wrap gap-2 w-100">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-file-earmark-pdf-fill text-terracotta fs-4" />
          <div>
            <h5 className="modal-title fw-bold text-espresso mb-0" id="resumeModalLabel">
              {PROFILE.name} — Resume
            </h5>
            <small className="text-muted">{currentResume.roleTitle}</small>
          </div>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Select resume version">
          {RESUME_TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === track.id}
              className={`filter-pill${activeTrack === track.id ? ' active' : ''}`}
              onClick={() => onChangeTrack(track.id)}
            >
              {track.label}
            </button>
          ))}
        </div>

        <div className="d-flex align-items-center gap-2 ms-auto">
          <a
            href={currentResume.path}
            download={currentResume.downloadName}
            className="btn btn-sm btn-terracotta px-3 py-1 d-inline-flex align-items-center gap-1"
          >
            <i className="bi bi-download" /> <span>Download PDF</span>
          </a>
          <button type="button" className="btn-close ms-1" aria-label="Close" onClick={onClose} />
        </div>
      </div>

      <div className="modal-body pt-3">
        <div className="pdf-viewer-container">
          <iframe
            key={currentResume.path}
            src={`${currentResume.path}#toolbar=1`}
            className="pdf-iframe"
            title={`${PROFILE.name} ${currentResume.label}`}
          />
        </div>
      </div>

      <div className="modal-footer border-0 pt-0 justify-content-between">
        <small className="text-muted">
          Having trouble viewing?{' '}
          <a
            href={currentResume.path}
            target="_blank"
            rel="noopener noreferrer"
            className="text-terracotta fw-semibold"
          >
            Open in new tab
          </a>
        </small>
        <button type="button" className="btn btn-sm btn-outline-warm" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}

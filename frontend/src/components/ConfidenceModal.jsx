import { ConfidenceScore } from "./ConfidenceScore";

// simple modal wrapper around ConfidenceScore
export function ConfidenceModal({ scheme, formData, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>AI confidence score</h2>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>
        <div style={styles.content}>
          {scheme ? (
            <ConfidenceScore schemeName={scheme.schemeName} scheme={scheme} formData={formData} />
          ) : (
            <p style={styles.noData}>Please select a scheme to view its confidence score.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(26, 29, 46, 0.55)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "white",
    borderRadius: "6px",
    maxWidth: "600px",
    width: "90%",
    maxHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 12px 40px rgba(26, 29, 46, 0.22)",
  },
  header: {
    padding: "18px",
    borderBottom: "1px solid var(--rule)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--text)",
    margin: 0,
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "var(--muted)",
  },
  content: {
    overflowY: "auto",
    padding: "24px",
    flex: 1,
  },
  noData: {
    fontSize: "14px",
    color: "var(--muted)",
    textAlign: "center",
    padding: "40px 20px",
  },
};

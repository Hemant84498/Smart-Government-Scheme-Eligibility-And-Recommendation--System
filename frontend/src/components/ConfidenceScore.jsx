import { useState, useEffect } from "react";
import { aiService } from "../utils/aiService";

export function ConfidenceScore({ schemeName, scheme, formData, isLoading = false }) {
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(isLoading);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!score && !loading && formData && scheme) {
      loadConfidence();
    }
  }, [formData, scheme]);

  const loadConfidence = async () => {
    setLoading(true);
    const data = await aiService.getConfidenceScore(schemeName, formData, scheme);
    setScore(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingBar}></div>
      </div>
    );
  }

  if (!score || !score.confidenceScore) return null;

  const confidencePercent = score.confidenceScore;
  const getColor = (percent) => {
    if (percent >= 85) return "var(--ok)";
    if (percent >= 70) return "var(--ink)";
    if (percent >= 50) return "var(--marigold)";
    return "var(--bad)";
  };

  const getText = (percent) => {
    if (percent >= 85) return "Very High Confidence";
    if (percent >= 70) return "High Confidence";
    if (percent >= 50) return "Moderate Confidence";
    return "Low Confidence";
  };

  const color = getColor(confidencePercent);

  return (
    <div style={styles.container}>
      <div
        style={{...styles.card, borderLeft: `4px solid ${color}`}}
        onClick={() => setExpanded(!expanded)}
      >
        <div style={styles.header}>
          <div style={styles.titleSection}>
            <p style={styles.label}>AI confidence score</p>
            <h4 style={styles.title}>{getText(confidencePercent)}</h4>
            {score.confidenceReason && (
              <p style={styles.reasonText}>{score.confidenceReason}</p>
            )}
          </div>
          <div style={{...styles.scoreDisplay, background: color}}>
            <span style={styles.percentage}>{confidencePercent}%</span>
          </div>
        </div>

        <div style={{...styles.progressBar, background: "var(--rule)"}}>
          <div
            style={{
              ...styles.progressFill,
              width: `${confidencePercent}%`,
              background: color,
              transition: "width 0.6s ease"
            }}
          ></div>
        </div>

        {expanded && (
          <div style={styles.details}>
            {score.matchBreakdown && (
              <div style={styles.detailSection}>
                <p style={styles.detailTitle}>Match breakdown</p>
                <div style={styles.breakdownGrid}>
                  {Object.entries(score.matchBreakdown).map(([key, val]) => (
                    <div key={key} style={styles.breakdownItem}>
                      <div style={styles.breakdownLabel}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </div>
                      <div style={{...styles.miniBar, marginBottom: "4px"}}>
                        <div
                          style={{
                            ...styles.miniBarFill,
                            width: `${val}%`,
                            background: getColor(val)
                          }}
                        ></div>
                      </div>
                      <div style={styles.breakdownScore}>{val}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {score.strengths && score.strengths.length > 0 && (
              <div style={styles.detailSection}>
                <p style={styles.detailTitle}>Strengths</p>
                <div style={styles.list}>
                  {score.strengths.map((strength, i) => (
                    <div key={i} style={styles.listItem}>
                      <span style={styles.checkmark}>✓</span>
                      {strength}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {score.riskFactors && score.riskFactors.length > 0 && (
              <div style={styles.detailSection}>
                <p style={styles.riskTitle}>Risks</p>
                <div style={styles.list}>
                  {score.riskFactors.map((risk, i) => (
                    <div key={i} style={styles.riskItem}>
                      <span style={styles.riskmark}>!</span>
                      {risk}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {score.recommendations && score.recommendations.length > 0 && (
              <div style={styles.detailSection}>
                <p style={styles.recommendationTitle}>What to do next</p>
                <div style={styles.list}>
                  {score.recommendations.map((rec, i) => (
                    <div key={i} style={styles.recommendationItem}>
                      <span style={styles.bullett}>→</span>
                      {rec}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div style={styles.footer}>
          {expanded ? "Hide details" : "Show details"}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "20px",
  },
  loadingBar: {
    height: "6px",
    background: "var(--ink)",
    borderRadius: "3px",
    animation: "shimmer 2s infinite",
  },
  card: {
    background: "white",
    border: "1.5px solid var(--rule)",
    borderRadius: "4px",
    padding: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
    gap: "16px",
  },
  titleSection: {
    flex: 1,
  },
  label: {
    fontSize: "11px",
    fontWeight: "700",
    color: "var(--muted)",
    margin: "0 0 4px 0",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "15px",
    fontWeight: "700",
    color: "var(--text)",
    margin: 0,
  },
  scoreDisplay: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: "none",
  },
  percentage: {
    color: "white",
    fontSize: "20px",
    fontWeight: "700",
  },
  progressBar: {
    height: "8px",
    borderRadius: "4px",
    overflow: "hidden",
    marginBottom: "12px",
  },
  progressFill: {
    height: "100%",
    borderRadius: "4px",
  },
  footer: {
    fontSize: "12px",
    color: "var(--ink)",
    fontWeight: "600",
    textAlign: "center",
    marginTop: "12px",
    paddingTop: "12px",
    borderTop: "1px solid var(--rule)",
  },
  details: {
    marginTop: "16px",
    paddingTop: "16px",
    borderTop: "1px solid var(--rule)",
  },
  detailSection: {
    marginBottom: "16px",
  },
  detailTitle: {
    fontSize: "12px",
    fontWeight: "700",
    color: "var(--text)",
    margin: "0 0 10px 0",
  },
  riskTitle: {
    fontSize: "12px",
    fontWeight: "700",
    color: "var(--bad)",
    margin: "0 0 10px 0",
  },
  reasonText: {
    fontSize: "13px",
    color: "var(--text)",
    margin: "4px 0 0 0",
  },
  recommendationTitle: {
    fontSize: "12px",
    fontWeight: "700",
    color: "var(--ok)",
    margin: "0 0 10px 0",
  },
  breakdownGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))",
    gap: "12px",
  },
  breakdownItem: {
    background: "var(--paper-2)",
    padding: "10px",
    borderRadius: "3px",
    border: "1px solid var(--rule)",
  },
  breakdownLabel: {
    fontSize: "11px",
    fontWeight: "700",
    color: "var(--text)",
    marginBottom: "6px",
  },
  miniBar: {
    height: "4px",
    background: "var(--rule)",
    borderRadius: "2px",
    overflow: "hidden",
  },
  miniBarFill: {
    height: "100%",
  },
  breakdownScore: {
    fontSize: "12px",
    fontWeight: "700",
    color: "var(--ink)",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  listItem: {
    fontSize: "12px",
    color: "var(--text-2)",
    display: "flex",
    gap: "8px",
    alignItems: "flex-start",
    background: "var(--tint)",
    padding: "8px",
    borderRadius: "3px",
    border: "1px solid var(--rule)",
  },
  checkmark: {
    color: "var(--ok)",
    fontWeight: "700",
    minWidth: "20px",
  },
  riskItem: {
    fontSize: "12px",
    color: "var(--bad)",
    display: "flex",
    gap: "8px",
    alignItems: "flex-start",
    background: "var(--bad-tint)",
    padding: "8px",
    borderRadius: "3px",
    border: "1px solid var(--bad-rule)",
  },
  riskmark: {
    color: "var(--bad)",
    fontWeight: "700",
    minWidth: "20px",
  },
  recommendationItem: {
    fontSize: "12px",
    color: "var(--ok)",
    display: "flex",
    gap: "8px",
    alignItems: "flex-start",
    background: "var(--ok-tint)",
    padding: "8px",
    borderRadius: "3px",
    border: "1px solid var(--ok-rule)",
  },
  bullett: {
    color: "var(--ok)",
    fontWeight: "700",
    minWidth: "20px",
  },
};

export default function ArchivedBanner() {
  return (
    <div
      style={{
        background: "#1f232c",
        border: "1px solid #2a2f3a",
        borderLeft: "4px solid #ffb020",
        color: "#e8eaed",
        padding: "12px 14px",
        borderRadius: 10,
        marginBottom: 14,
        fontSize: 14,
        lineHeight: 1.5,
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 4, color: "#ffb020" }}>
        Archived — incident resolved
      </div>
      <div style={{ color: "#9aa3ad" }}>
        This page is a preserved snapshot of the Garden Grove MMA tank response.
        Data, news, and observations below are frozen as of May 26, 2026 and are
        no longer updating. For any current emergency, dial 911 or check your
        local agency&apos;s official channels.
      </div>
    </div>
  );
}

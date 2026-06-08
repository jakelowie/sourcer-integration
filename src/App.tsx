import { useState } from "react";

const TABS = ["sourcer-profile-list", "sourcer-search", "sourcer-profile-card", "sourcer-icon"] as const;
type Tab = (typeof TABS)[number];

const SAMPLE_PROFILE = JSON.stringify({
  id: "12345",
  firstName: "Jane",
  lastName: "Doe",
  title: "Software Engineer",
  location: "New York, NY",
  summary: "Experienced software engineer with 5+ years in full-stack development.",
}, null, 2);

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "6px 8px",
  border: "1px solid #ccc",
  borderRadius: 4,
  fontSize: 13,
  fontFamily: "monospace",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  marginBottom: 4,
  color: "#444",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 0",
  background: "#0057b8",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
  marginTop: 4,
};

function Field({
  label,
  value,
  onChange,
  textarea,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  options?: string[];
}) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={labelStyle}>{label}</label>
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt || "(none)"}</option>
          ))}
        </select>
      ) : textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      )}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("sourcer-profile-list");

  // Shared props
  const [apiBaseUrl, setApiBaseUrl] = useState("");
  const [sourcerBaseUrl, setSourcerBaseUrl] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [jobId, setJobId] = useState("");
  const [env, setEnv] = useState("uat");
  const [utmMedium, setUtmMedium] = useState("sourcer-component-test");
  const [utmCampaign, setUtmCampaign] = useState("");
  const [resultLimit, setResultLimit] = useState("10");

  // sourcer-profile-card specific
  const [profile, setProfile] = useState(SAMPLE_PROFILE);

  // sourcer-icon specific
  const [iconName, setIconName] = useState("star");
  const [iconSize, setIconSize] = useState("24");
  const [iconLabel, setIconLabel] = useState("");

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h2 style={{ marginBottom: 20 }}>Sourcer Component Tester</h2>

      {/* Tab bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: "2px solid #e0e0e0" }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              border: "none",
              borderBottom: activeTab === tab ? "2px solid #0057b8" : "2px solid transparent",
              background: "none",
              cursor: "pointer",
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? "#0057b8" : "#555",
              fontSize: 14,
              marginBottom: -2,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Config + Component */}
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24, alignItems: "start" }}>

        {/* Config panel */}
        <div style={{ background: "#f8f8f8", border: "1px solid #e0e0e0", borderRadius: 8, padding: 16 }}>
          <p style={{ fontWeight: 600, fontSize: 13, marginTop: 0, marginBottom: 16, color: "#222" }}>Props</p>

          {activeTab === "sourcer-profile-list" && (
            <>
              <Field label="apiBaseUrl" value={apiBaseUrl} onChange={setApiBaseUrl} />
              <Field label="authToken" value={authToken} onChange={setAuthToken} />
              <Field label="jobId" value={jobId} onChange={setJobId} />
              <Field label="sourcerBaseUrl" value={sourcerBaseUrl} onChange={setSourcerBaseUrl} />
              <Field label="env" value={env} onChange={setEnv} options={["qa", "uat", "prod"]} />
              <Field label="utmMedium" value={utmMedium} onChange={setUtmMedium} />
              <Field label="utmCampaign" value={utmCampaign} onChange={setUtmCampaign} />
              <Field label="resultLimit" value={resultLimit} onChange={setResultLimit} />
            </>
          )}

          {activeTab === "sourcer-search" && (
            <>
              <Field label="apiBaseUrl" value={apiBaseUrl} onChange={setApiBaseUrl} />
              <Field label="authToken" value={authToken} onChange={setAuthToken} />
              <Field label="jobId" value={jobId} onChange={setJobId} />
              <Field label="sourcerBaseUrl" value={sourcerBaseUrl} onChange={setSourcerBaseUrl} />
              <Field label="env" value={env} onChange={setEnv} options={["qa", "uat", "prod"]} />
            </>
          )}

          {activeTab === "sourcer-profile-card" && (
            <>
              <Field label="profile (JSON)" value={profile} onChange={setProfile} textarea />
              <Field label="sourcerBaseUrl" value={sourcerBaseUrl} onChange={setSourcerBaseUrl} />
              <Field label="jobId" value={jobId} onChange={setJobId} />
              <Field label="utmMedium" value={utmMedium} onChange={setUtmMedium} />
              <Field label="utmCampaign" value={utmCampaign} onChange={setUtmCampaign} />
            </>
          )}

          {activeTab === "sourcer-icon" && (
            <>
              <Field label="name" value={iconName} onChange={setIconName} />
              <Field label="size" value={iconSize} onChange={setIconSize} />
              <Field label="label" value={iconLabel} onChange={setIconLabel} />
            </>
          )}
        </div>

        {/* Component output */}
        <div style={{ minHeight: 300 }}>
          {activeTab === "sourcer-profile-list" && authToken && jobId && (
            <sourcer-profile-list
              apiBaseUrl={apiBaseUrl}
              authToken={authToken}
              jobId={jobId}
              sourcerBaseUrl={sourcerBaseUrl}
              currentEnv={env}
              utmMedium={utmMedium || undefined}
              utmCampaign={utmCampaign || undefined}
              resultLimit={Number(resultLimit) || undefined}
            />
          )}


          {activeTab === "sourcer-search" && (
            <sourcer-search
              apiBaseUrl={apiBaseUrl}
              authToken={authToken}
              jobId={jobId}
              sourcerBaseUrl={sourcerBaseUrl}
              env={env || undefined}
            />
          )}

          {activeTab === "sourcer-profile-card" && (
            <sourcer-profile-card
              profile={profile}
              sourcerBaseUrl={sourcerBaseUrl}
              jobId={jobId}
              utmMedium={utmMedium || undefined}
              utmCampaign={utmCampaign || undefined}
            />
          )}

          {activeTab === "sourcer-icon" && (
            <sourcer-icon
              name={iconName}
              size={Number(iconSize) || undefined}
              label={iconLabel || undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

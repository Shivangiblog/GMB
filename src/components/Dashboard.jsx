import React from "react";

export default function Dashboard({ data, onLogout }) {
  const { business, account, locations } = data;

  return (
    <div className="dashboard">
      {/* ── Header ── */}
      <header className="dash-header">
        <div className="dash-header-left">
          <div className="dash-avatar">
            {business.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="dash-title">{business.name}</h1>
            {account?.name && (
              <p className="dash-account">Account: {account.name}</p>
            )}
          </div>
        </div>
        <button className="btn-logout" onClick={onLogout}>
          Disconnect
        </button>
      </header>

      {/* ── Stats row ── */}
      <section className="stats-row">
        <StatCard
          icon="⭐"
          label="Average Rating"
          value={
            business.rating != null
              ? `${Number(business.rating).toFixed(1)} / 5`
              : "—"
          }
          sub={
            business.totalReviewCount
              ? `${business.totalReviewCount} reviews`
              : null
          }
        />
        <StatCard
          icon="📍"
          label="Locations"
          value={locations.length}
          sub="on Google Maps"
        />
        <StatCard
          icon="🏷️"
          label="Categories"
          value={business.categories.length || "—"}
          sub={business.categories[0] || ""}
        />
        <StatCard
          icon="🌐"
          label="Website"
          value={business.website ? "Linked" : "Not set"}
          sub={business.website ? shorten(business.website) : null}
          link={business.website}
        />
      </section>

      {/* ── Business Details Card ── */}
      <section className="card details-card">
        <h2 className="card-heading">Business Details</h2>
        <div className="details-grid">
          <DetailRow
            icon="📍"
            label="Address"
            value={business.address || "Not available"}
          />
          <DetailRow
            icon="📞"
            label="Phone"
            value={business.phone || "Not available"}
            link={business.phone ? `tel:${business.phone}` : null}
          />
          <DetailRow
            icon="🌐"
            label="Website"
            value={business.website || "Not available"}
            link={business.website}
          />
          <DetailRow
            icon="🗂️"
            label="Categories"
            value={
              business.categories.length
                ? business.categories.join(", ")
                : "Not set"
            }
          />
          {business.googleMapsUrl && (
            <DetailRow
              icon="🗺️"
              label="Google Maps"
              value="View on Google Maps"
              link={business.googleMapsUrl}
            />
          )}
          {business.placeId && (
            <DetailRow
              icon="🔑"
              label="Place ID"
              value={business.placeId}
            />
          )}
        </div>
      </section>

      {/* ── Locations Table (if more than 1) ── */}
      {locations.length > 1 && (
        <section className="card">
          <h2 className="card-heading">All Locations ({locations.length})</h2>
          <div className="locations-table-wrap">
            <table className="locations-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Address</th>
                  <th>Phone</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
                {locations.map((loc, i) => (
                  <tr key={i}>
                    <td>{loc.name}</td>
                    <td>{loc.address || "—"}</td>
                    <td>{loc.phone || "—"}</td>
                    <td>
                      {loc.website ? (
                        <a href={loc.website} target="_blank" rel="noreferrer">
                          {shorten(loc.website)}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, link }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <div className="stat-body">
        <p className="stat-label">{label}</p>
        {link ? (
          <a
            className="stat-value"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            {value}
          </a>
        ) : (
          <p className="stat-value">{value}</p>
        )}
        {sub && <p className="stat-sub">{sub}</p>}
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value, link }) {
  return (
    <div className="detail-row">
      <span className="detail-icon">{icon}</span>
      <div className="detail-body">
        <p className="detail-label">{label}</p>
        {link ? (
          <a
            className="detail-value link"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            {value}
          </a>
        ) : (
          <p className="detail-value">{value}</p>
        )}
      </div>
    </div>
  );
}

function shorten(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

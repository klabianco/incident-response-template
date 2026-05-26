"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Rectangle,
  Polygon,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { HOTLINES, INCIDENT, NEARBY_FACILITIES, SHELTERS as DATA_SHELTERS, ZONE } from "../data";
import { useT } from "../i18n/context";
import { track } from "../lib/track";

const TANK: [number, number] = INCIDENT.siteCoords;
const EVAC_BOUNDS = ZONE.fallbackBounds;

const SHELTERS = DATA_SHELTERS.filter((s) => s.coords).map((s) => ({
  name: `${s.name} — ${s.city}`,
  lat: s.coords![0],
  lng: s.coords![1],
}));

const tankIcon = L.divIcon({
  className: "",
  html: `<div style="width:18px;height:18px;background:#ff5252;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px #ff5252"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const shelterIcon = L.divIcon({
  className: "",
  html: `<div style="width:14px;height:14px;background:#4ade80;border:2px solid #fff;border-radius:50%"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const chemFacilityIcon = L.divIcon({
  className: "",
  html: `<div style="width:11px;height:11px;background:#c084fc;border:2px solid #fff;border-radius:2px;transform:rotate(45deg)"></div>`,
  iconSize: [11, 11],
  iconAnchor: [5, 5],
});

const userIcon = L.divIcon({
  className: "",
  html: `<div style="width:16px;height:16px;background:#7aa2ff;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px #7aa2ff"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function isInBox(
  lat: number,
  lng: number,
  bounds: [[number, number], [number, number]]
): boolean {
  const [[s, w], [n, e]] = bounds;
  return lat >= s && lat <= n && lng >= w && lng <= e;
}

function isInPolygon(lat: number, lng: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i];
    const [yj, xj] = poly[j];
    const intersect =
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function FlyTo({ pos }: { pos: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (pos) map.flyTo(pos, 14, { duration: 0.8 });
  }, [pos, map]);
  return null;
}

type GeocodeResp = {
  result?: { lat: number; lng: number; displayName: string } | null;
  error?: string;
};

export default function LeafletMap() {
  const { t } = useT();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [userLabel, setUserLabel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [zonePoly, setZonePoly] = useState<[number, number][] | null>(null);
  const [prevZonePoly, setPrevZonePoly] = useState<[number, number][] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/snapshot/zone.json")
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        if (Array.isArray(d?.polygon) && d.polygon.length >= 3) {
          setZonePoly(d.polygon as [number, number][]);
        }
        if (Array.isArray(d?.previousPolygon) && d.previousPolygon.length >= 3) {
          setPrevZonePoly(d.previousPolygon as [number, number][]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const inZone = useMemo(() => {
    if (!userPos) return null;
    if (zonePoly) return isInPolygon(userPos[0], userPos[1], zonePoly);
    return isInBox(userPos[0], userPos[1], EVAC_BOUNDS);
  }, [userPos, zonePoly]);

  const check = async () => {
    const q = address.trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      // Geocoding API removed in archived snapshot — try Nominatim directly.
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`,
        { headers: { Accept: "application/json" } }
      );
      const arr = (await res.json()) as Array<{ lat: string; lon: string; display_name: string }>;
      const first = arr[0];
      const json: GeocodeResp = first
        ? { result: { lat: parseFloat(first.lat), lng: parseFloat(first.lon), displayName: first.display_name } }
        : {};
      if (json.error) {
        setError(json.error);
        setUserPos(null);
        setUserLabel(null);
      } else if (!json.result) {
        setError(t("map.addressNotFound"));
        setUserPos(null);
        setUserLabel(null);
      } else {
        const pos: [number, number] = [json.result.lat, json.result.lng];
        setUserPos(pos);
        setUserLabel(json.result.displayName);
        const polyForCheck = zonePoly;
        const inside = polyForCheck
          ? isInPolygon(pos[0], pos[1], polyForCheck)
          : isInBox(pos[0], pos[1], EVAC_BOUNDS);
        track("address_check", { in_zone: inside });
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 10,
          flexWrap: "wrap",
        }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder={t("map.addressPlaceholder")}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          style={{
            flex: "1 1 220px",
            background: "var(--panel2)",
            border: "1px solid var(--border)",
            color: "var(--fg)",
            borderRadius: 6,
            padding: "8px 10px",
            font: "inherit",
          }}
        />
        <button
          onClick={check}
          disabled={loading}
          style={{
            background: "var(--accent)",
            color: "#0f1115",
            border: "none",
            borderRadius: 6,
            padding: "8px 16px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {loading ? t("map.checking") : t("map.check")}
        </button>
      </div>

      {error && <div className="error" style={{ marginBottom: 8 }}>{error}</div>}

      {userPos && (
        <div
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            marginBottom: 10,
            background: inZone ? "#ff5252" : "#1a4a2e",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          {inZone ? t("map.inZone") : t("map.outsideZone")}
          <div style={{ fontWeight: 400, fontSize: 13, marginTop: 4 }}>
            {userLabel}
          </div>
        </div>
      )}

      <div style={{ height: 420, borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)" }}>
        <MapContainer
          center={TANK}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {prevZonePoly && (
            <Polygon
              positions={prevZonePoly}
              pathOptions={{
                color: "#ff5252",
                weight: 2,
                dashArray: "6 6",
                fillColor: "#ff5252",
                fillOpacity: 0,
              }}
            >
              <Popup>
                <strong>Previous evacuation zone</strong>
                <br />
                <span style={{ fontSize: 11, color: "#555" }}>
                  Released as of 6 PM PT Mon May 25. Residents in this outer band may be home now.
                </span>
              </Popup>
            </Polygon>
          )}
          {zonePoly ? (
            <Polygon
              positions={zonePoly}
              pathOptions={{
                color: "#ff5252",
                weight: 2,
                fillColor: "#ff5252",
                fillOpacity: 0.28,
              }}
            >
              <Popup>
                <strong>Current evacuation zone</strong>
                <br />
                {ZONE.south} → {ZONE.north}
                <br />
                {ZONE.west} → {ZONE.east}
                <br />
                <span style={{ fontSize: 11, color: "#555" }}>
                  Contracted at 6 PM PT Mon May 25 per ggcity.org/emergency
                </span>
              </Popup>
            </Polygon>
          ) : (
            <Rectangle
              bounds={EVAC_BOUNDS}
              pathOptions={{
                color: "#ff5252",
                weight: 2,
                fillColor: "#ff5252",
                fillOpacity: 0.15,
              }}
            >
              <Popup>
                <strong>Evacuation zone</strong>
                <br />
                {ZONE.south} → {ZONE.north}
                <br />
                {ZONE.west} → {ZONE.east}
              </Popup>
            </Rectangle>
          )}
          <Marker position={TANK} icon={tankIcon}>
            <Popup>
              <strong>{INCIDENT.facility} tank</strong>
              <br />
              {INCIDENT.street}
            </Popup>
          </Marker>
          {SHELTERS.map((s) => (
            <Marker key={s.name} position={[s.lat, s.lng]} icon={shelterIcon}>
              <Popup>
                <strong>Shelter</strong>
                <br />
                {s.name}
              </Popup>
            </Marker>
          ))}
          {NEARBY_FACILITIES.map((f) => (
            <Marker key={f.triId} position={f.coords} icon={chemFacilityIcon}>
              <Popup>
                <strong>{f.name}</strong>
                <br />
                <span style={{ fontSize: 12 }}>{f.address}</span>
                <br />
                <span style={{ fontSize: 11, color: "#888" }}>
                  {f.distFt.toLocaleString()} ft from GKN · EPA-listed (TRI)
                </span>
                {f.chemicals.length > 0 && (
                  <>
                    <br />
                    <span style={{ fontSize: 11 }}>
                      Top chemicals: {f.chemicals.slice(0, 2).map((c) => c.name).join(", ")}
                    </span>
                  </>
                )}
              </Popup>
            </Marker>
          ))}
          {userPos && (
            <Marker position={userPos} icon={userIcon}>
              <Popup>
                Your address
                <br />
                <span style={{ fontSize: 12, color: "#555" }}>{userLabel}</span>
              </Popup>
            </Marker>
          )}
          <FlyTo pos={userPos} />
        </MapContainer>
      </div>

      <div className="countdown-meta" style={{ marginTop: 8, fontSize: 12 }}>
        {t("map.boundariesNote", { phone: HOTLINES.ocPublicInfo.number })
          .split(HOTLINES.ocPublicInfo.number)
          .flatMap((seg, i, arr) =>
            i < arr.length - 1
              ? [
                  <span key={`s${i}`}>{seg}</span>,
                  <a key={`l${i}`} href={`tel:${HOTLINES.ocPublicInfo.number}`}>
                    {HOTLINES.ocPublicInfo.number}
                  </a>,
                ]
              : [<span key={`s${i}`}>{seg}</span>]
          )}
      </div>
    </div>
  );
}

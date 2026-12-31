// Illustrations only. None of these show real findings or client data.

const dumped =
  "Conducted an end-to-end memory forensic investigation on a memory image using the Volatility Framework.";
const marked = "memory image";
const from = dumped.indexOf(marked);

/** A true hex dump: every byte decodes to the sentence above. */
export function HexDump({ rows = 13 }: { rows?: number }) {
  return (
    <div className="hex">
      {Array.from({ length: Math.min(rows, Math.ceil(dumped.length / 8)) }, (_, r) => {
        const chars = [...dumped.slice(r * 8, r * 8 + 8)].map((char, c) => {
          const at = r * 8 + c;
          return { char, at, hit: at >= from && at < from + marked.length };
        });
        return (
          <div key={r}>
            <span className="hex-at">{(r * 8).toString(16).padStart(4, "0")}</span>
            <span className="hex-bytes">
              {chars.map(({ char, at, hit }) => (
                <i key={at} data-hit={hit}>
                  {char.charCodeAt(0).toString(16).padStart(2, "0")}
                </i>
              ))}
            </span>
            <span className="hex-text">
              {chars.map(({ char, at, hit }) => (
                <i key={at} data-hit={hit}>{char}</i>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}

const nodes = [
  [132, 82], [62, 44], [58, 116], [116, 28], [204, 42], [212, 112], [146, 138],
] as const;

export function NetworkArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <g stroke="#fff" strokeOpacity=".45" strokeWidth="1.5">
        {nodes.slice(1).map(([x, y]) => (
          <line key={x} x1={nodes[0][0]} y1={nodes[0][1]} x2={x} y2={y} />
        ))}
        <line x1="62" y1="44" x2="116" y2="28" />
        <line x1="212" y1="112" x2="146" y2="138" />
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i ? 9 : 17} fill={i === 5 ? "#ffb454" : "#fff"} />
      ))}
      <circle cx="212" cy="112" r="18" fill="none" stroke="#ffb454" strokeWidth="2" />
    </svg>
  );
}

const hosts = [
  [860, 120], [1010, 210], [1180, 110], [1330, 230], [1120, 330], [940, 380], [1270, 400], [1400, 90],
  [1420, 480], [1060, 500], [780, 270], [1210, 560], [700, 420], [1340, 680], [960, 640], [1120, 740],
] as const;
const links = [
  [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [4, 6], [3, 6], [2, 7], [3, 7], [6, 8], [5, 9], [4, 9],
  [0, 10], [10, 5], [10, 12], [6, 11], [9, 11], [11, 13], [8, 13], [9, 14], [14, 15], [11, 15],
] as const;

// A closed loop of links that one probe travels, host to host. Timing is in globals.css, for six hops.
const route = [2, 7, 3, 6, 4, 1];

export function NetworkBackdrop() {
  return (
    <>
      <svg className="net" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={hosts[a][0]} y1={hosts[a][1]} x2={hosts[b][0]} y2={hosts[b][1]} />
        ))}
        {hosts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 5 === 4 ? 7 : 4} />
        ))}
      </svg>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice">
        {route.map((host, i) => {
          const [x, y] = hosts[host];
          const [toX, toY] = hosts[route[(i + 1) % route.length]];
          return (
            <g key={host}>
              <circle className="ping" cx={toX} cy={toY} r="26" style={{ "--i": i } as React.CSSProperties} />
              <circle
                className="hop"
                cx={x}
                cy={y}
                r="6"
                style={{ "--i": i, "--dx": `${toX - x}px`, "--dy": `${toY - y}px` } as React.CSSProperties}
              />
            </g>
          );
        })}
      </svg>
    </>
  );
}

export function RiskArt() {
  const heat = ["#7fb7a3", "#b9c77e", "#f2c35b", "#ee8f4e", "#d9534f"];
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 20 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const level = Math.min(4, Math.floor((col + 3 - row) / 1.6));
        return (
          <rect key={i} x={52 + col * 33} y={18 + row * 33} width="29" height="29" rx="7" fill={heat[level]} />
        );
      })}
    </svg>
  );
}

export function ShopArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <rect x="32" y="26" width="200" height="160" rx="10" fill="#fff" />
      <rect x="46" y="38" width="44" height="7" rx="3.5" fill="#5a2f5c" />
      <circle cx="214" cy="41.5" r="6" fill="#c4586a" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${46 + i * 60} 58)`}>
          <rect width="52" height="60" rx="8" fill="#f6ecf1" />
          <g fill="none" stroke="#8a4a78" strokeWidth="1.8" strokeLinejoin="round">
            {i === 1 ? (
              <>
                <circle cx="26" cy="36" r="12" />
                <path d="m20 19 3-4h6l3 4-6 6z" />
              </>
            ) : (
              <path d="M14 26l6-8h12l6 8-12 16zM14 26h24M20 18l6 24 6-24" />
            )}
          </g>
          <rect y="68" width="38" height="5" rx="2.5" fill="#d9cdd6" />
          <rect y="78" width="24" height="5" rx="2.5" fill="#e8dfe5" />
        </g>
      ))}
    </svg>
  );
}

export function PhonesArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      {[70, 142].map((x, i) => (
        <g key={x} transform={`translate(${x} ${24 + i * 12})`}>
          <rect width="56" height="150" rx="12" fill={i ? "#1f2430" : "#fff"} />
          {i ? <circle cx="28" cy="9" r="2.6" fill="#fff" /> : <rect x="19" y="6" width="18" height="5" rx="2.5" fill="#1d1d1f" />}
          <rect x="8" y="20" width="40" height="32" rx="7" fill={i ? "#4f8cff" : "#cfe0ff"} />
          {[62, 80, 98, 116].map((y) => (
            <g key={y} fill={i ? "#3a4152" : "#e6e8ef"}>
              <rect x="8" y={y} width="12" height="12" rx="4" />
              <rect x="25" y={y + 3} width="23" height="5" rx="2.5" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Kalinga-style temple towers, for Bhubaneswar. */
export function Skyline() {
  const tower = (
    <>
      <path d="M-36 0v-64c0-36 7-60 21-76h30c14 16 21 40 21 76V0z" />
      <path d="M-11-148h22v9h-22z" />
      <ellipse cy="-151" rx="22" ry="7" />
      <path d="M-13-157h26l-9-9h-8z" />
      <circle cy="-170" r="5" />
      <path d="M-1-190h2v16h-2z" />
    </>
  );
  const hall = (
    <>
      <path d="M-46 0v-40h92V0zM-54-40h108l-9-9h-90zM-46-52h92l-9-9h-74zM-38-64h76l-9-9h-58zM-29-76h58l-9-9h-40z" />
      <ellipse cy="-89" rx="13" ry="5" />
      <path d="M-1-104h2v12h-2z" />
    </>
  );
  return (
    <svg className="skyline" viewBox="0 0 768 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#1d1020">
        <g transform="translate(392 200)">{tower}</g>
        <g transform="translate(482 200)">{hall}</g>
        <g transform="translate(300 200) scale(.5)">{tower}</g>
        <g transform="translate(580 200) scale(.62)">{tower}</g>
        <g transform="translate(638 200) scale(.6)">{hall}</g>
        <g transform="translate(196 200) scale(.36)">{tower}</g>
        <path d="M0 200v-9q190-8 384-4t384 2v11z" />
      </g>
    </svg>
  );
}

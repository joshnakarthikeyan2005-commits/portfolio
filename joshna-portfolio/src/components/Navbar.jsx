import React, { useState, useEffect } from "react";

export default function Navbar({ dark = false, setDark = () => {} }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onHashChange = () => setActive(window.location.hash.replace("#", "") || "home");
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "certifications", label: "Certifications" },
    { id: "resume", label: "Resume" },
  ];

  return (
    <nav className="site-nav">
      <div className="container nav-inner">
        <a className="brand" href="#home">JOSHNA<span style={{ color: '#0b74ff' }}>.</span></a>

        <div className="nav-links">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'active' : ''}
              onClick={() => { setActive(l.id); setOpen(false); }}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="nav-toggle" onClick={() => setOpen((s) => !s)} aria-label="toggle menu">☰</button>
          <button className="btn-primary" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</button>
        </div>
      </div>

      {open && (
        <div className="container" style={{ padding: '10px 24px 20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => { setActive(l.id); setOpen(false); }} style={{ padding: '10px 6px', borderRadius: 8 }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

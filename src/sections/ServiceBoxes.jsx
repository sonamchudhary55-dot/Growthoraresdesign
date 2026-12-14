import { useEffect, useRef, useState } from 'react';
import './service-boxes.css';
import { SERVICES } from './data';

/* Services grid: 6 boxes, "See more" shows the rest, "Read details" opens a dialog */
export function Services({ onOpenService }) {
  const [all, setAll] = useState(false);
  const [sel, setSel] = useState(null);
  const dlg = useRef(null);
  useEffect(() => {
    const d = dlg.current;
    if (sel !== null && d && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  }, [sel]);
  const close = () => {
    const d = dlg.current;
    if (d && d.close) d.close(); else if (d) d.removeAttribute('open');
    setSel(null);
  };
  const s = sel !== null ? SERVICES[sel] : null;
  return (
    <>
      <div className="svcgrid" id="svcGrid">
        {SERVICES.map((x, i) => (i < 6 || all) && (
          <div key={x.title} className={'sbox' + (i === 1 ? ' hot' : '')}>
            <span className="ic"><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: x.icon }} /></span>
            <h3>{x.title}</h3>
            <p>{x.desc}</p>
            <button
              type="button"
              className="rd"
              data-track="read_details"
              onClick={() => {
                if (onOpenService) {
                  onOpenService(i);
                } else {
                  setSel(i);
                }
              }}
            >
              Read details
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-nv more" aria-expanded={all} aria-controls="svcGrid" data-track="see_more_services" onClick={() => setAll(!all)}>
        {all ? 'See less' : 'See more'}
      </button>
      <dialog ref={dlg} aria-labelledby="dT" onClick={(e) => { if (e.target === dlg.current) close(); }} onClose={() => setSel(null)}>
        <button type="button" className="dx" aria-label="Close" onClick={close}>&times;</button>
        {s && (
          <>
            <span className="ic"><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} /></span>
            <h3 id="dT">{s.title}</h3>
            <p>{s.details}</p>
            <ul className="ck">
              {s.points.map((t) => (<li key={t}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>{t}</li>))}
            </ul>
          </>
        )}
        <a className="btn btn-or" href="#audit" id="cta-dialog" data-track="cta_free_audit_dialog" onClick={close}>Get a Free Audit</a>
      </dialog>
    </>
  );
}

export default function ServiceBoxes({ onOpenService }) {
  return (
    <section>
      <div className="w prob">
        <div className="txt">
          <h2>Is Your Business Facing <span className="hl">Any of These?</span></h2>
          <p className="close">These are fixable. Most of the time the problem isn’t the product, it’s how the business shows up online.</p>
        </div>
        <div>
          <Services onOpenService={onOpenService} />
        </div>
      </div>
    </section>
  );
}

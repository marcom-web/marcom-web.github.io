// The clients outside the US, in a compact slider right under the globe's US grid.
import { ABROAD, WORK } from '../data.jsx';
import { openProject } from '../hooks.js';
import { ArrowUpRight } from '../icons.jsx';
import { Slider } from './Work.jsx';

export function Abroad() {
  return (
    <section className="abroad" aria-labelledby="abroad-h">
      <div className="wrap">
        <div className="abroad-head rv">
          <p className="eyebrow">More of our work</p>
          <h2 id="abroad-h">{ABROAD.length} more sites across the US, Canada, the UK and Australia</h2>
        </div>
        <Slider label="More client websites" className="abroad-slider rv">
          {ABROAD.map((w) => (
            <a key={w.url} className="acard tilt" href={w.url} onClick={(e) => { e.preventDefault(); openProject(WORK.indexOf(w)); }}>
              <span className="acard-shot"><img src={`/images/work/${w.img}-640.webp`} alt={w.name + ' website'} width="640" height="400" loading="lazy" decoding="async" /></span>
              <span className="acard-info"><span><b>{w.name}</b><small>{w.loc}</small></span><span className="go" aria-hidden="true"><ArrowUpRight /></span></span>
            </a>
          ))}
        </Slider>
      </div>
    </section>
  );
}

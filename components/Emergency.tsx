// Markup imported from the supplied design package.
export default function Emergency() { return (<section className="emergency" id="emergency" aria-labelledby="emergency-title">
        <div className="emergency-card">
          <div className="emergency-head">
            <span className="emergency-icon"><img src="/assets/phone-call.svg" alt="" width="24" height="24" /></span>
            <div>
              <h2 id="emergency-title">Emergency Contact Numbers</h2>
              <p>Hospital reception and emergency assistance</p>
            </div>
          </div>

          <ul className="emergency-list">
            <li>
              <a className="emergency-row" href="tel:+912423258666">
                <span className="emergency-row-icon"><img src="/assets/icon-hospital.svg" alt="" width="28" height="28" /></span>
                <span className="emergency-info">
                  <span className="emergency-name">
                    Sai Baba Hospital
                    <span className="emergency-tag">Super Speciality</span>
                  </span>
                  <span className="emergency-desk">Reception Desk</span>
                </span>
                <span className="emergency-number">
                  <img src="/assets/phone-call.svg" alt="" width="24" height="24" />
                  02423 258666
                  <img className="emergency-arrow" src="/assets/arrow-right.svg" alt="" width="28" height="28" />
                </span>
              </a>
            </li>
            <li>
              <a className="emergency-row" href="tel:+912423258555">
                <span className="emergency-row-icon"><img src="/assets/icon-hospital.svg" alt="" width="28" height="28" /></span>
                <span className="emergency-info">
                  <span className="emergency-name">
                    Shree Sainath Hospital
                    <span className="emergency-tag">General &amp; Charitable</span>
                  </span>
                  <span className="emergency-desk">Emergency &amp; ambulance: 02423-258555</span>
                </span>
                <span className="emergency-number">
                  <img src="/assets/phone-call.svg" alt="" width="24" height="24" />
                  02423 258555
                  <img className="emergency-arrow" src="/assets/arrow-right.svg" alt="" width="28" height="28" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>); }

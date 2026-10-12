// Markup imported from the supplied design package.
export default function AboutContent() { return (<main id="main-content">
      
      <section className="dept-hero about-hero">
        <div className="dept-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About us</span>
          </nav>
          <div className="about-hero-copy">
            <div className="eyebrow">
              <span className="sprite sprite-diamond" aria-hidden="true"></span>
              <span className="sprite sprite-line flip" aria-hidden="true"></span>
              <span className="eyebrow-text">About us</span>
              <span className="sprite sprite-line" aria-hidden="true"></span>
              <span className="sprite sprite-diamond" aria-hidden="true"></span>
            </div>
            <h1>Serving every family since 1964</h1>
            <p>
              Shree Sainath Hospital, Shirdi, provides medical care to people from all sections of society — especially
              the poor and needy — following the teachings of Shree Sai Baba.
            </p>
          </div>
          <figure className="about-banner">
            <img src="/assets/about-campus.webp" alt="The Shree Sainath Hospital campus in Shirdi, with patients and visitors along the main walkway" />
          </figure>
          <dl className="about-facts">
            <div><dt>1964</dt><dd>Year established</dd></div>
            <div><dt>3</dt><dd>Surgical complexes</dd></div>
            <div><dt>2</dt><dd>ICUs (10 &amp; 8 beds)</dd></div>
            <div><dt>300</dt><dd>Total beds</dd></div>
          </dl>
        </div>
        <div className="rangoli dept-hero-rangoli" aria-hidden="true"></div>
      </section>

      
      <section className="about-history" id="history">
        <div className="about-history-copy">
          <h2>Our History</h2>
          <p>
            With the objective of providing medical services to people from all sections of society, especially the
            poor and needy, Shree Sainath Hospital was established in 1964, following the teachings of Shree Sai Baba.
          </p>
          <p>
            The hospital offers treatment across Allopathy and Ayurveda, along with laboratory testing, X-ray, ECG and
            paramedical facilities. In collaboration with the District Hospital, Ahilyanagar, it also operates a DOT
            centre for TB patients and provides AIDS counselling and free HIV testing.
          </p>
          <p>
            Three well-equipped surgical complexes handle General Surgery, Orthopaedics, and Gynaecology/Obstetrics,
            with separate operating theatres for ENT and Ophthalmology. Two ICUs (10 and 8 beds) treat critically ill
            patients, and the hospital's blood bank supplies blood at government-prescribed rates — free for patients
            under Government Schemes. PMJAY has recently launched at the hospital.
          </p>
        </div>
        <figure className="about-history-photo">
          <img loading="lazy" decoding="async" src="/assets/about-entrance.webp" alt="Patients queueing at the entrance of Shree Sainath Hospital (Charitable), Shirdi" />
          <figcaption>The main entrance of Shree Sainath Hospital (Charitable), Shirdi</figcaption>
        </figure>
      </section>

      
      <section className="about-facilities" id="facilities">
        <div className="pattern-band pattern-band-soft" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Facilities</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Care under one roof</h2>
          <p>Medical, surgical, diagnostic and community health services available at the hospital.</p>
        </div>
        <div className="facility-grid">
          <article className="facility-card">
            <span className="facility-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-stethoscope.svg" alt="" width="28" height="28" /></span>
            <h3>Allopathy &amp; Ayurveda</h3>
            <p>Treatment across modern medicine and traditional Ayurveda under one roof.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-activity.svg" alt="" width="28" height="28" /></span>
            <h3>Laboratory, X-ray &amp; ECG</h3>
            <p>In-house laboratory testing, X-ray, ECG and paramedical facilities.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-scissors.svg" alt="" width="28" height="28" /></span>
            <h3>Three surgical complexes</h3>
            <p>General Surgery, Orthopaedics and Gynaecology/Obstetrics, plus separate operating theatres for ENT and Ophthalmology.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-bed-double.svg" alt="" width="28" height="28" /></span>
            <h3>Two ICUs</h3>
            <p>Intensive care units with 10 and 8 beds for critically ill patients.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-droplet.svg" alt="" width="28" height="28" /></span>
            <h3 id="blood-centre">Blood bank</h3>
            <p>Blood at government-prescribed rates — free for patients under Government Schemes.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-shield-check.svg" alt="" width="28" height="28" /></span>
            <h3>DOT centre for TB</h3>
            <p>Run in collaboration with the District Hospital, Ahilyanagar.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-ribbon.svg" alt="" width="28" height="28" /></span>
            <h3>AIDS counselling &amp; HIV testing</h3>
            <p>Confidential counselling and free HIV testing.</p>
          </article>
          <article className="facility-card">
            <span className="facility-icon"><img src="/assets/about-icon-hand-heart.svg" alt="" width="28" height="28" /></span>
            <h3>PMJAY now available</h3>
            <p>Cashless treatment for eligible patients under Pradhan Mantri Jan Arogya Yojana.</p>
          </article>
        </div>
      </section>

      
      <section className="about-management" id="management">
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Management</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Management (Shree Saibaba Sansthan Trust)</h2>
          <p>Shree Sainath Hospital is managed by the Shree Saibaba Sansthan Trust, Shirdi.</p>
        </div>
        <div className="person-grid">
          <article className="person-card">
            <span className="person-avatar" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
            </span>
            <h3>Name</h3>
            <p>Designation</p>
          </article>
          <article className="person-card">
            <span className="person-avatar" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
            </span>
            <h3>Name</h3>
            <p>Designation</p>
          </article>
          <article className="person-card">
            <span className="person-avatar" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
            </span>
            <h3>Name</h3>
            <p>Designation</p>
          </article>
          <article className="person-card">
            <span className="person-avatar" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
            </span>
            <h3>Name</h3>
            <p>Designation</p>
          </article>
        </div>
      </section>

      
      <section className="about-gallery">
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Gallery</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Life at the hospital</h2>
        </div>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-wide"><img src="/assets/about-campus.webp" alt="Hospital campus walkway" /></figure>
          <figure className="gallery-item"><img loading="lazy" decoding="async" src="/assets/about-entrance.webp" alt="Hospital entrance" /></figure>
          <div className="gallery-item gallery-placeholder">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
            <span>Photo coming soon</span>
          </div>
          <div className="gallery-item gallery-placeholder">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
            <span>Photo coming soon</span>
          </div>
          <div className="gallery-item gallery-placeholder">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
            <span>Photo coming soon</span>
          </div>
        </div>
      </section>

      
      <section className="emergency" id="emergency" aria-labelledby="emergency-title">
        <div className="emergency-card">
          <div className="emergency-head">
            <span className="emergency-icon"><img src="/assets/phone-call.svg" alt="" width="24" height="24" /></span>
            <div>
              <h2 id="emergency-title">Emergency Contact Numbers</h2>
              <p>24×7 direct hospital reception lines for immediate care</p>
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
                    Sainath Baba Hospital
                    <span className="emergency-tag">General &amp; Charitable</span>
                  </span>
                  <span className="emergency-desk">Reception Desk</span>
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
      </section>
    </main>); }

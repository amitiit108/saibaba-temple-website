// Markup imported from the supplied design package.
export default function HomeContent() { return (<main id="main-content">
      
      <section className="hero" id="home">
        <div className="hero-photo" aria-hidden="true">
          <img src="/assets/hero-bg.webp" alt="" />
        </div>

        <div className="hero-panel">
          <div className="rangoli rangoli-top" aria-hidden="true"><img src="/assets/rangoli-strip.webp" alt="" /></div>
          <img className="arch arch-1" src="/assets/arch-ornament.webp" alt="" aria-hidden="true" />
          <img className="arch arch-2" src="/assets/arch-ornament.webp" alt="" aria-hidden="true" />
          <img className="arch arch-3" src="/assets/arch-ornament.webp" alt="" aria-hidden="true" />
          <div className="rangoli rangoli-bottom" aria-hidden="true"><img src="/assets/rangoli-strip.webp" alt="" /></div>

          <div className="hero-copy">
            <h1>Free &amp; Affordable Care for Every Family</h1>
            <p>
              Since 1964, Shree Sainath Hospital has served the community with Allopathy, Ayurveda, surgery and
              diagnostic care — including cashless treatment under PMJAY.
            </p>
          </div>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="/contact">
              <span className="btn-icon"><img src="/assets/phone.svg" alt="" width="18" height="18" /></span>
              Contact us for appointment
            </a>
            <a className="btn btn-outline btn-lg" href="#pmjay">Learn about PMJAY</a>
          </div>
        </div>
      </section>

      
      <section className="pmjay" id="pmjay">
        <div className="pmjay-ribbon" aria-hidden="true"><img src="/assets/tricolor-ribbon.webp" alt="" /></div>
        <div className="pmjay-copy">
          <h2>Pradhan Mantri Jan Arogya Yojana (PMJAY) Now Available</h2>
          <p>Eligible patients receive cashless, free medical treatment. <a href="/contact#patient-information">Learn more</a></p>
        </div>
        <div className="pmjay-badge"><img src="/assets/tricolor-ribbon.webp" alt="PM-JAY logo" /></div>
      </section>

      
      <section className="stats" aria-label="Hospital statistics">
        <div className="stats-rangoli" aria-hidden="true"><img src="/assets/rangoli-strip.webp" alt="" /></div>

        <div className="stat-card">
          <img className="stat-bar" src="/assets/stat-bar.svg" alt="" width="9" height="63" />
          <div className="stat-text">
            <div className="stat-number" role="img" aria-label="3,43,710">
              <span className="reel" aria-hidden="true">
                <span>0</span><span>38,190</span><span>76,380</span><span>1,14,570</span><span>1,52,760</span
                ><span>1,90,950</span><span>2,29,140</span><span>2,67,330</span><span>3,05,520</span
                ><span>3,43,710</span>
              </span>
            </div>
            <p className="stat-label">total OPD Patients (2024-2025)</p>
          </div>
        </div>

        <div className="stat-card">
          <img className="stat-bar" src="/assets/stat-bar.svg" alt="" width="9" height="63" />
          <div className="stat-text">
            <div className="stat-number" role="img" aria-label="12,923">
              <span className="reel" aria-hidden="true">
                <span>0</span><span>1.436</span><span>2.872</span><span>4.308</span><span>5.744</span><span>7.179</span
                ><span>8.615</span><span>10.051</span><span>11.487</span><span>12,923</span>
              </span>
            </div>
            <p className="stat-label">total IPD Patients (2024-2025)</p>
          </div>
        </div>

        <div className="stat-card">
          <img className="stat-bar" src="/assets/stat-bar.svg" alt="" width="9" height="63" />
          <div className="stat-text">
            <div className="stat-number" role="img" aria-label="300">
              <span className="reel" aria-hidden="true">
                <span>0</span><span>33</span><span>67</span><span>100</span><span>133</span><span>167</span
                ><span>200</span><span>233</span><span>267</span><span>300</span>
              </span>
            </div>
            <p className="stat-label">Total beds</p>
          </div>
        </div>
      </section>

      
      <section className="departments" id="departments">
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Departments</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Comprehensive Care for Every Stage of Life</h2>
          <p>
            Wide range of medical services delivered with expertise, compassion and devotion to the well being of
            every patient.
          </p>
          <img className="corner corner-left" src="/assets/corner-ornament.webp" alt="" aria-hidden="true" />
          <img className="corner corner-right" src="/assets/corner-ornament.webp" alt="" aria-hidden="true" />
        </div>

        <div className="dept-grid">
          <a className="dept-card" href="/departments/general-medicine">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-general-medicine.webp" alt="" style={{"left":"-12px","top":"-100px","width":"420px","height":"280px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-stethoscope.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>General Medicine</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Diagnosis and treatment of everyday and long-term illnesses for adults of every age.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/orthopaedics">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-orthopaedics.webp" alt="" style={{"left":"-67px","top":"-117px","width":"541px","height":"360px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-bone.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Orthopaedics</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Care for bones, joints, muscles and injuries — from fractures to long-term joint pain.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/gynaecology">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-gynaecology.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-baby.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Gynaecology</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Women's health and maternity care through every stage of life.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/general-surgery">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-general-surgery.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-syringe.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>General Surgery</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Planned and emergency surgical care with attentive pre- and post-operative support.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/ent">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-ent.webp" alt="" style={{"left":"-157px","top":"-126px","width":"569px","height":"380px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img src="/assets/ear.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>ENT</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Expert care for ear, nose and throat conditions using advanced diagnostic tools.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/dental">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-dental.webp" alt="" style={{"left":"-83px","top":"-122px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-tooth.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Dental</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Complete dental care for healthy teeth and gums, for the whole family.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/ophthalmology">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-ophthalmology.webp" alt="" style={{"left":"-99px","top":"-93px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-eye.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Ophthalmology</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Eye examinations, vision care and cataract surgery to protect your sight.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/ayurvedic">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-ayurvedic.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-leaf.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Ayurvedic</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Traditional Ayurvedic care that supports overall health and long-term wellbeing.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/laboratory">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-laboratory.webp" alt="" style={{"left":"-91px","top":"-170px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-flask.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Laboratory</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Accurate, timely diagnostic tests that support every department of the hospital.</p>
              </div>
            </div>
          </a>

          <a className="dept-card" href="/departments/radiology">
            <div className="dept-media">
              <img loading="lazy" decoding="async" src="/assets/dept-radiology.webp" alt="" style={{"left":"-13px","top":"-130px","width":"523px","height":"348px"}} />
            </div>
            <div className="dept-body">
              <span className="dept-icon"><img loading="lazy" decoding="async" src="/assets/dept-icon-scan.svg" alt="" width="28" height="28" /></span>
              <div className="dept-text">
                <div className="dept-title">
                  <h3>Radiology</h3>
                  <span className="dept-arrow"><img src="/assets/arrow-right.svg" alt="" width="28" height="28" /></span>
                </div>
                <p>Imaging and scans that help doctors see clearly and diagnose with confidence.</p>
              </div>
            </div>
          </a>
        </div>
      </section>

      
      <section className="outreach" id="camps">
        <div className="pattern-band pattern-band-soft" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Community Outreach</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Upcoming Camps</h2>
          <p className="lowercase">Join our free health screening camps and specialized clinical drives organized regularly for rural communities</p>
        </div>
        <div className="card-grid">
          <a className="camp-card" href="/camps">
            <div className="camp-media">
              <img loading="lazy" decoding="async" src="/assets/camp-eye-checkup.webp" alt="" />
              <span className="pill pill-light">Ophthalmology</span>
              <span className="pill pill-dark">12th Mar, 2026</span>
            </div>
            <div className="camp-body">
              <h3>Free Eye Check-up &amp; Cataract Surgery Camp</h3>
              <p className="camp-location">at Main Hospital Campus</p>
              <span className="camp-link">Read more</span>
            </div>
          </a>
          <a className="camp-card" href="/camps">
            <div className="camp-media">
              <img loading="lazy" decoding="async" src="/assets/camp-eye-checkup.webp" alt="" />
              <span className="pill pill-light">Ophthalmology</span>
              <span className="pill pill-dark">12th Mar, 2026</span>
            </div>
            <div className="camp-body">
              <h3>Free Eye Check-up &amp; Cataract Surgery Camp</h3>
              <p className="camp-location">at Main Hospital Campus</p>
              <span className="camp-link">Read more</span>
            </div>
          </a>
          <a className="camp-card" href="/camps">
            <div className="camp-media">
              <img loading="lazy" decoding="async" src="/assets/camp-eye-checkup.webp" alt="" />
              <span className="pill pill-light">Ophthalmology</span>
              <span className="pill pill-dark">12th Mar, 2026</span>
            </div>
            <div className="camp-body">
              <h3>Free Eye Check-up &amp; Cataract Surgery Camp</h3>
              <p className="camp-location">at Main Hospital Campus</p>
              <span className="camp-link">Read more</span>
            </div>
          </a>
        </div>
      </section>

      
      <section className="outreach" id="impact">
        <div className="pattern-band pattern-band-soft" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Historical Impact</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h2>Past Achievement &amp; Impact</h2>
          <p className="lowercase">Reflecting our ongoing humanitarian commitment — delivering accessible care to thousands of rural families.</p>
        </div>
        <div className="card-grid">
          <article className="impact-card">
            <div className="impact-media"><span>Photo coming soon</span></div>
            <div className="impact-body">
              <h3>Free Hearing Aid Distribution Camp</h3>
              <p>
                Provided essential hearing support to rural communities, restoring communication for hundreds of
                elderly residents.
              </p>
              <img className="impact-divider" src="/assets/card-divider.svg" alt="" width="378.667" height="1" />
              <div className="impact-meta">
                <div className="impact-stat"><strong>510</strong><span>Distributed</span></div>
                <span className="impact-place">Palghar District, Maharashtra</span>
              </div>
            </div>
          </article>
          <article className="impact-card">
            <div className="impact-media"><span>Photo coming soon</span></div>
            <div className="impact-body">
              <h3>Free Hearing Aid Distribution Camp</h3>
              <p>
                Provided essential hearing support to rural communities, restoring communication for hundreds of
                elderly residents.
              </p>
              <img className="impact-divider" src="/assets/card-divider.svg" alt="" width="378.667" height="1" />
              <div className="impact-meta">
                <div className="impact-stat"><strong>510</strong><span>Distributed</span></div>
                <span className="impact-place">Palghar District, Maharashtra</span>
              </div>
            </div>
          </article>
          <article className="impact-card">
            <div className="impact-media"><span>Photo coming soon</span></div>
            <div className="impact-body">
              <h3>Free Hearing Aid Distribution Camp</h3>
              <p>
                Provided essential hearing support to rural communities, restoring communication for hundreds of
                elderly residents.
              </p>
              <img className="impact-divider" src="/assets/card-divider.svg" alt="" width="378.667" height="1" />
              <div className="impact-meta">
                <div className="impact-stat"><strong>510</strong><span>Distributed</span></div>
                <span className="impact-place">Palghar District, Maharashtra</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      
      <section className="motto" id="about">
        <div className="pattern-band pattern-band-top" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
        <div className="motto-head">
          <div className="eyebrow">
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <h2 className="motto-title">Our Motto</h2>
            <span className="sprite sprite-line" aria-hidden="true"></span>
          </div>
          <div className="motto-art"><img src="/assets/motto.webp" alt="Shraddha Saburi — Faith, Patience" /></div>
        </div>
        <div className="pattern-band pattern-band-bottom" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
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

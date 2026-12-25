"use client";
import { LocalizedContent } from "./Language";
import { useHospital } from "./HospitalContext";
import { SaibabaServices } from "./SaibabaContent";
// Markup imported from the supplied design package.
export default function DepartmentGrid() { if (useHospital() === "saibaba") return <SaibabaServices standalone />; return (<LocalizedContent><section className="departments" id="departments">
        <div className="section-head">
          <div className="eyebrow">
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
            <span className="sprite sprite-line flip" aria-hidden="true"></span>
            <span className="eyebrow-text">Departments</span>
            <span className="sprite sprite-line" aria-hidden="true"></span>
            <span className="sprite sprite-diamond" aria-hidden="true"></span>
          </div>
          <h1>Comprehensive Care for Every Stage of Life</h1>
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-general-medicine.webp" alt="" style={{"left":"-12px","top":"-100px","width":"420px","height":"280px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-orthopaedics.webp" alt="" style={{"left":"-67px","top":"-117px","width":"541px","height":"360px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-gynaecology.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-general-surgery.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-ent.webp" alt="" style={{"left":"-157px","top":"-126px","width":"569px","height":"380px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-dental.webp" alt="" style={{"left":"-83px","top":"-122px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-ophthalmology.webp" alt="" style={{"left":"-99px","top":"-93px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-ayurvedic.webp" alt="" style={{"left":"-75px","top":"-122px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-laboratory.webp" alt="" style={{"left":"-91px","top":"-170px","width":"523px","height":"348px"}} />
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
              <img loading="lazy" decoding="async" src="/images/hospitals/dept-radiology.webp" alt="" style={{"left":"-13px","top":"-130px","width":"523px","height":"348px"}} />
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
      </section></LocalizedContent>); }

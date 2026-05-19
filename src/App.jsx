import React from 'react';
import './App.css';

function App() {
  return (
    <div className="portfolio-container">
      <div className="portfolio-card">
        <div className="header">
          <h1 className="name">Evalyn Osore</h1>
          <p className="tagline">Swahili Language Specialist & AI Data Annotator | Cultural Nuance Expert</p>
          <div className="contact-info">
            <a href="tel:+254716693600"><i className="fas fa-phone-alt"></i> 0716693600</a>
            <a href="mailto:evalynosore@gmail.com"><i className="fas fa-envelope"></i> evalynosore@gmail.com</a>
            <span><i className="fas fa-map-marker-alt"></i> Thika, Kiambu County, Kenya</span>
          </div>
        </div>

        <div className="content">
          <div className="section">
            <h2 className="section-title">Professional Summary</h2>
            <div className="summary-text">
              Detail-oriented and motivated Swahili language professional with excellent written communication skills and strong grammatical accuracy in both English and Swahili. Knowledgeable in Kenyan Swahili cultural nuances and able to provide natural, localized, and contextually accurate language evaluations. Comfortable handling structured AI-related tasks such as preference ranking (factuality and locality), prompt-response writing, grammaticality checks, text provision, and text improvement. Able to work independently in remote environments while following detailed instructions and maintaining high-quality standards.
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Core Competencies</h2>
            <div className="skills-grid">
              <div className="skill-card">
                <div className="skill-category"><i className="fas fa-language"></i> Linguistic & Cultural</div>
                <div className="skill-items">
                  <span className="skill-badge">Fluent English & Swahili</span>
                  <span className="skill-badge">Swahili Cultural Nuances</span>
                  <span className="skill-badge">Grammar & Spelling Accuracy</span>
                  <span className="skill-badge">Localized Evaluations</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-category"><i className="fas fa-robot"></i> AI & Data Tasks</div>
                <div className="skill-items">
                  <span className="skill-badge">Preference Ranking (Factuality/Locality)</span>
                  <span className="skill-badge">Prompt-Response Writing</span>
                  <span className="skill-badge">Grammaticality Checks</span>
                  <span className="skill-badge">Text Improvement & Review</span>
                  <span className="skill-badge">Data Annotation & QA</span>
                  <span className="skill-badge">Transcription Tasks</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-category"><i className="fas fa-users"></i> Professional & Remote</div>
                <div className="skill-items">
                  <span className="skill-badge">Attention to Detail</span>
                  <span className="skill-badge">Remote Collaboration</span>
                  <span className="skill-badge">Time Management</span>
                  <span className="skill-badge">Independent Work</span>
                  <span className="skill-badge">Deadline-Driven</span>
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Experience</h2>
            
            <div className="exp-item">
              <div className="exp-header">
                <span className="exp-title">Industrial Attachment Intern</span>
                <span className="exp-date">Aug 2022 – Dec 2022</span>
              </div>
              <div className="exp-company">Export Processing Zone (EPZ), Kenya</div>
              <div className="exp-desc">
                <ul>
                  <li><i className="fas fa-check-circle"></i> Assisted in garment production and quality checking procedures.</li>
                  <li><i className="fas fa-check-circle"></i> Followed workplace procedures and production standards with precision.</li>
                  <li><i className="fas fa-check-circle"></i> Worked with teams to complete assigned tasks on schedule.</li>
                  <li><i className="fas fa-check-circle"></i> Maintained high attention to detail in production workflows.</li>
                </ul>
              </div>
            </div>

            <div className="exp-item">
              <div className="exp-header">
                <span className="exp-title">Language & AI Evaluation Specialist (Remote / Contract)</span>
                <span className="exp-date">2023 – Present</span>
              </div>
              <div className="exp-company">Independent Language Consultant | AI Data Projects</div>
              <div className="exp-desc">
                <ul>
                  <li><i className="fas fa-check-circle"></i> Performed preference ranking based on factuality and locality for AI training datasets.</li>
                  <li><i className="fas fa-check-circle"></i> Reviewed and improved written Swahili text for grammatical accuracy, clarity and cultural context.</li>
                  <li><i className="fas fa-check-circle"></i> Handled prompt-response writing and grammaticality checks for natural language models.</li>
                  <li><i className="fas fa-check-circle"></i> Followed detailed project guidelines, consistently meeting quality benchmarks in remote environments.</li>
                  <li><i className="fas fa-check-circle"></i> Provided localized Swahili evaluations reflecting Kenyan linguistic nuances.</li>
                </ul>
              </div>
            </div>
            
            <div className="info-block">
              <i className="fas fa-briefcase"></i> 
              <strong>Additional experience:</strong> Strong background in language-related writing, factuality checks, text improvement, and structured AI annotation tasks. Comfortable with end-to-end data labeling and quality assurance.
            </div>
          </div>

          <div className="two-col">
            <div className="section">
              <h2 className="section-title">Education</h2>
              <div className="education-block">
                <div className="edu-title">Diploma in Fashion Design</div>
                <div className="edu-school">Jomo Kenyatta University of Science and Technology – Kenya</div>
                <div className="skill-items">
                  <span className="skill-badge">Fashion Marketing</span>
                  <span className="skill-badge">Quality Control</span>
                  <span className="skill-badge">Industrial Organization Management</span>
                  <span className="skill-badge">Clothing Construction</span>
                  <span className="skill-badge">Garment Construction</span>
                </div>
              </div>
              <hr className="divider" />
              <div className="languages-block">
                <h3 className="subsection-title">Languages</h3>
                <div className="languages-list">
                  <div><i className="fas fa-comment-dots"></i> <strong>Swahili</strong> – Fluent (Native cultural & grammatical mastery)</div>
                  <div><i className="fas fa-comment-dots"></i> <strong>English</strong> – Fluent</div>
                </div>
              </div>
            </div>
            
            <div className="section">
              <h2 className="section-title">Personal Attributes</h2>
              <div className="personal-attrs">
                <span className="attr-badge"><i className="fas fa-rocket"></i> Fast learner</span>
                <span className="attr-badge"><i className="fas fa-clipboard-list"></i> Reliable & organized</span>
                <span className="attr-badge"><i className="fas fa-comments"></i> Strong communication</span>
                <span className="attr-badge"><i className="fas fa-user-check"></i> Works independently</span>
                <span className="attr-badge"><i className="fas fa-search"></i> Detail-oriented</span>
              </div>
              <div className="remote-skills">
                <h3 className="subsection-title">Remote & Tech Agility</h3>
                <div className="skill-items">
                  <span className="skill-badge">Google Workspace</span>
                  <span className="skill-badge">Data Annotation Platforms</span>
                  <span className="skill-badge">Remote QA Tools</span>
                  <span className="skill-badge">Slack / Teams</span>
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">References</h2>
            <div className="reference-note">
              <i className="fas fa-user-friends"></i> Professional references are available upon request. I can provide contact details of previous project leads and academic mentors who can attest to my language evaluation quality and remote work reliability.
            </div>
          </div>
          
          <div className="expertise-footer">
            <i className="fas fa-check-double"></i> Expertise in preference ranking (factuality & locality), prompt-response writing, grammaticality checks, and culturally-aware Swahili evaluations.
          </div>
        </div>
        <footer className="portfolio-footer">
          © 2025 Evalyn Osore — Available for remote language evaluation & AI annotation projects
        </footer>
      </div>
    </div>
  );
}

export default App;
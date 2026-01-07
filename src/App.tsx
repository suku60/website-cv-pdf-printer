import { useState } from 'react'
import html2pdf from 'html2pdf.js'
import './App.css'

/* =========================
   TYPES
========================= */

type Experience = {
  company: string
  role: string
  startDate: string
  endDate: string
  description: string
}

type Education = {
  institution: string
  degree: string
  startDate: string
  endDate: string
}

type ResumeData = {
  name: string
  title: string
  location: string
  email: string
  phone: string
  profile: string
  skills: string[]
  experience: Experience[]
  education: Education[]
}

type SectionKey =
  | 'personal'
  | 'profile'
  | 'skills'
  | 'experience'
  | 'education';


/* =========================
   APP
========================= */

function App() {
  const [resume, setResume] = useState<ResumeData>({
    name: 'Your Name',
    title: 'Software Engineer',
    location: 'City, Country',
    email: 'example@gmail.com',
    phone: '+12 345 6789',
    profile:
      'Software engineer with experience in building modern web applications and delivering high-quality solutions.',
    skills: ['JavaScript', 'React', 'TypeScript', 'CSS'],
    experience: [
      {
        company: 'Company Name',
        role: 'Senior Software Developer',
        startDate: '2022',
        endDate: '2023',
        description:
          'Developed and maintained web applications, collaborated with cross-functional teams.'
      }
    ],
    education: [
      {
        institution: 'University Name',
        degree: 'Bachelor in Computer Science',
        startDate: '2018',
        endDate: '2022'
      }
    ]
  })


  const [visibleSections, setVisibleSections] = useState({
    personal: true,
    profile: true,
    skills: true,
    experience: true,
    education: true,
  });

  const setSectionVisibility = (section: SectionKey, value: boolean) => {
    setVisibleSections(prev => ({
      ...prev,
      [section]: value,
    }));
  };


  /* =========================
     PDF
  ========================= */

  const downloadPDF = () => {
    const element = document.getElementById('cv')
    if (!element) return

    html2pdf()
      .from(element)
      .set({
        margin: 0,
        filename: 'cv.pdf',
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { format: 'a4', orientation: 'portrait' }
      })
      .save()
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="app">
      {/* ================= FORM ================= */}
      <div className="form">                        

        <button className="download" onClick={downloadPDF}>
          Download PDF
        </button>


        <div className={`form-container personal ${visibleSections.personal ? 'visible' : ''}`} id='personal'

        >
          <h2 onClick={() => { setSectionVisibility('personal', !visibleSections.personal) }}>Personal Info</h2>

          <div className="input-block">
            <input
              placeholder="Name"
              value={resume.name}
              onChange={e => setResume({ ...resume, name: e.target.value })}
            />
            <input
              placeholder="Title"
              value={resume.title}
              onChange={e => setResume({ ...resume, title: e.target.value })}
            />
            <input
              placeholder="Location"
              value={resume.location}
              onChange={e => setResume({ ...resume, location: e.target.value })}
            />
            <input
              placeholder="Email"
              value={resume.email}
              onChange={e => setResume({ ...resume, email: e.target.value })}
            />
            <input
              placeholder="Phone"
              value={resume.phone}
              onChange={e => setResume({ ...resume, phone: e.target.value })}
            />
          </div>

        </div>

        <div className={`form-container profile ${visibleSections.profile ? 'visible' : ''}`} id='profile'
        >
          <h2
            onClick={() => { setSectionVisibility('profile', !visibleSections.profile) }}>Profile</h2>

          <textarea
            placeholder="Profile summary"
            value={resume.profile}
            onChange={e => setResume({ ...resume, profile: e.target.value })}
          />
        </div>

        <div className={`form-container skills ${visibleSections.skills ? 'visible' : ''}`} id='skills'
        >
          <h2
            onClick={() => { setSectionVisibility('skills', !visibleSections.skills) }}>Skills</h2>

          {resume.skills.map((skill, index) => (
            <div key={index} className="skill-block">
              <input
                value={skill}
                onChange={e => {
                  const updated = [...resume.skills]
                  updated[index] = e.target.value
                  setResume({ ...resume, skills: updated })
                }}
              />
              <button
                onClick={() => {
                  const updated = resume.skills.filter((_, i) => i !== index)
                  setResume({ ...resume, skills: updated })
                }}
              >

              </button>
            </div>
          ))}

          <button
            onClick={() =>
              setResume({ ...resume, skills: [...resume.skills, ''] })
            }
          >
            Add Skill
          </button>
        </div>

        <div className={`form-container experience ${visibleSections.experience ? 'visible' : ''}`} id='experience'
        >
          <h2
            onClick={() => { setSectionVisibility('experience', !visibleSections.experience) }}>Experience</h2>

          {resume.experience.map((exp, index) => (
            <div key={index} className="input-block exp-block">
              <input
                placeholder="Company"
                value={exp.company}
                onChange={e => {
                  const updated = [...resume.experience]
                  updated[index].company = e.target.value
                  setResume({ ...resume, experience: updated })
                }}
              />

              <input
                placeholder="Role"
                value={exp.role}
                onChange={e => {
                  const updated = [...resume.experience]
                  updated[index].role = e.target.value
                  setResume({ ...resume, experience: updated })
                }}
              />

              <div className="date-block">
                <input
                  placeholder="Start"
                  value={exp.startDate}
                  onChange={e => {
                    const updated = [...resume.experience]
                    updated[index].startDate = e.target.value
                    setResume({ ...resume, experience: updated })
                  }}
                />

                <input
                  placeholder="End"
                  value={exp.endDate}
                  onChange={e => {
                    const updated = [...resume.experience]
                    updated[index].endDate = e.target.value
                    setResume({ ...resume, experience: updated })
                  }}
                />
              </div>

              <textarea
                placeholder="Description"
                value={exp.description}
                onChange={e => {
                  const updated = [...resume.experience]
                  updated[index].description = e.target.value
                  setResume({ ...resume, experience: updated })
                }}
              />

              <button
                onClick={() => {
                  const updated = resume.experience.filter(
                    (_, i) => i !== index
                  )
                  setResume({ ...resume, experience: updated })
                }}
                className='delete'
              >
                Delete
              </button>
            </div>
          ))}

          <button
            onClick={() =>
              setResume({
                ...resume,
                experience: [
                  ...resume.experience,
                  {
                    company: '',
                    role: '',
                    startDate: '',
                    endDate: '',
                    description: ''
                  }
                ]
              })
            }
          >
            Add Experience
          </button>
        </div>

        <div className={`form-container education ${visibleSections.education ? 'visible' : ''}`} id='education'
        >
          <h2 onClick={() => { setSectionVisibility('education', !visibleSections.education) }}>Education</h2>

          {resume.education.map((edu, index) => (
            <div key={index} className="input-block exp-block">
              <input
                placeholder="Institution"
                value={edu.institution}
                onChange={e => {
                  const updated = [...resume.education]
                  updated[index].institution = e.target.value
                  setResume({ ...resume, education: updated })
                }}
              />

              <input
                placeholder="Degree"
                value={edu.degree}
                onChange={e => {
                  const updated = [...resume.education]
                  updated[index].degree = e.target.value
                  setResume({ ...resume, education: updated })
                }}
              />

              <div className="date-block">
                <input
                  placeholder="Start"
                  value={edu.startDate}
                  onChange={e => {
                    const updated = [...resume.education]
                    updated[index].startDate = e.target.value
                    setResume({ ...resume, education: updated })
                  }}
                />

                <input
                  placeholder="End"
                  value={edu.endDate}
                  onChange={e => {
                    const updated = [...resume.education]
                    updated[index].endDate = e.target.value
                    setResume({ ...resume, education: updated })
                  }}
                />
              </div>

              <button
                className='delete'
                onClick={() => {
                  const updated = resume.education.filter((_, i) => i !== index)
                  setResume({ ...resume, education: updated })
                }}
              >
                Delete
              </button>
            </div>
          ))}

          <button
            onClick={() =>
              setResume({
                ...resume,
                education: [
                  ...resume.education,
                  {
                    institution: '',
                    degree: '',
                    startDate: '',
                    endDate: ''
                  }
                ]
              })
            }

          >
            Add Education
          </button>
        </div>

      </div>

      {/* ================= PREVIEW ================= */}
      <div className="preview">
        <div id="cv" className="cv">
          <aside className="cv-left">
            <h1>{resume.name}</h1>
            <p className="title">{resume.title}</p>

            <div className="section">
              <h3>Contact</h3>
              <p>{resume.location}</p>
              <p>{resume.email}</p>
              <p>{resume.phone}</p>
            </div>

            <div className="section">
              <h3>Skills</h3>
              <ul>
                {resume.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          </aside>

          <main className="cv-right">
            <div className="section">
              <h2>Profile</h2>
              <p>{resume.profile}</p>
            </div>

            <div className="section">
              <h2>Experience</h2>
              {resume.experience.map((exp, i) => (
                <div key={i} className="item">
                  <strong>{exp.role}</strong>
                  <span>
                    {' '}
                    – {exp.company} ({exp.startDate} – {exp.endDate})
                  </span>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>

            <div className="section">
              <h2>Education</h2>
              {resume.education.map((edu, i) => (
                <div key={i} className="item">
                  <strong>{edu.degree}</strong>
                  <span>
                    {' '}
                    – {edu.institution} ({edu.startDate} – {edu.endDate})
                  </span>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App

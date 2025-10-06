import React, { useState } from 'react'
import Hero from './components/Hero'
import Features from './components/Features'
import Challenges from './components/Challenges'
import Education from './components/Education'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState('cyber') // cyber theme
  const [onboardingStep, setOnboardingStep] = useState(1)

  const handleLogin = () => {
    setUser({ name: 'John Doe', email: 'john@university.edu' })
    setCurrentPage('onboarding')
  }

  const handleCompleteOnboarding = () => {
    setCurrentPage('matching')
  }

  const handleCreateGroup = () => {
    setCurrentPage('createGroup')
  }

  const handleBackToMatching = () => {
    setCurrentPage('matching')
  }

  const handleBackToLanding = () => {
    setUser(null)
    setCurrentPage('landing')
  }

  const toggleTheme = () => {
    setTheme(theme === 'blue' ? 'white' : 'blue')
  }

  const nextOnboardingStep = () => {
    if (onboardingStep < 3) {
      setOnboardingStep(onboardingStep + 1)
    } else {
      handleCompleteOnboarding()
    }
  }

  const prevOnboardingStep = () => {
    if (onboardingStep > 1) {
      setOnboardingStep(onboardingStep - 1)
    }
  }

  // Landing Page
  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <Header />
        <Hero />
        <Features />
        <Challenges />
        <Education />
        <Stats />
        <CTA />
        <Footer />
      </div>
    )
  }

  // Onboarding Page
  if (currentPage === 'onboarding') {
    return (
      <div style={{
        background: '#F9FAFB',
        minHeight: '100vh',
        color: '#374151',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#3B82F6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#3B82F6' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button onClick={toggleTheme} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '8px 16px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {theme === 'blue' ? '🌙 White Theme' : '☀️ Blue Theme'}
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '12px 24px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Progress Indicator */}
        <div style={{
          background: '#FFFFFF',
          padding: '20px 50px',
          borderBottom: '1px solid #E5E7EB'
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
            {[1, 2, 3].map((step) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: step <= onboardingStep ? '#3B82F6' : '#E5E7EB',
                  color: step <= onboardingStep ? 'white' : '#9CA3AF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  {step}
                </div>
                <span style={{
                  color: step <= onboardingStep ? '#3B82F6' : '#9CA3AF',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  {step === 1 ? 'Upload Schedule' : step === 2 ? 'Study Goals' : 'Availability'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Onboarding Content */}
        <div style={{ padding: '60px 50px', maxWidth: '900px', margin: '0 auto' }}>
          {/* Step 1: Upload Schedule */}
          {onboardingStep === 1 && (
            <div style={{
              background: '#FFFFFF',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E5E7EB'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📸</div>
                <h1 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: '700', color: '#1E3A8A' }}>Upload Your Class Schedule</h1>
                <p style={{ fontSize: '18px', color: '#6B7280', maxWidth: '600px', margin: '0 auto' }}>
                  Take a photo or upload an image of your schedule to automatically extract class information
                </p>
              </div>
              
              {/* Upload Area */}
              <div style={{
                border: '2px dashed #3B82F6',
                borderRadius: '12px',
                padding: '60px 40px',
                textAlign: 'center',
                background: '#F9FAFB',
                marginBottom: '30px'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📷</div>
                <h3 style={{ color: '#3B82F6', marginBottom: '10px', fontSize: '18px', fontWeight: '600' }}>Upload Schedule Photo</h3>
                <p style={{ color: '#6B7280', marginBottom: '20px' }}>Drag & drop or click to upload</p>
                <button style={{
                  background: '#3B82F6',
                  color: 'white',
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  Choose File
                </button>
              </div>

              {/* Manual Entry */}
              <div style={{ marginTop: '30px' }}>
                <h4 style={{ color: '#374151', marginBottom: '15px', fontSize: '16px', fontWeight: '600' }}>Or enter manually:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                  <input placeholder="Subject (e.g., Biology 101)" style={{
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px'
                  }} />
                  <input placeholder="Teacher/Professor" style={{
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px'
                  }} />
                  <input placeholder="Section (e.g., 001)" style={{
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px'
                  }} />
                </div>
                <button style={{
                  background: 'transparent',
                  color: '#3B82F6',
                  padding: '12px 24px',
                  border: '2px solid #3B82F6',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  marginTop: '15px',
                  fontSize: '16px',
                  fontWeight: '500'
                }}>
                  + Add Another Class
                </button>
              </div>

              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <button onClick={nextOnboardingStep} style={{
                  background: '#3B82F6',
                  color: 'white',
                  padding: '16px 32px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Study Goals */}
          {onboardingStep === 2 && (
            <div style={{
              background: '#FFFFFF',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E5E7EB'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🎯</div>
                <h1 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: '700', color: '#1E3A8A' }}>Tell Us About Your Study Goals</h1>
                <p style={{ fontSize: '18px', color: '#6B7280', maxWidth: '600px', margin: '0 auto' }}>
                  Help us find the perfect study partners by sharing your goals and academic history
                </p>
              </div>

              <div style={{ marginBottom: '40px' }}>
                <h3 style={{ color: '#374151', marginBottom: '20px', fontSize: '18px', fontWeight: '600' }}>What are your study group goals?</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                  {[
                    'Get a good grade',
                    'Find social connections', 
                    'Learn the material better',
                    'Have resources to ask questions',
                    'Get info from missed class lectures',
                    'Test prep',
                    'Other'
                  ].map(goal => (
                    <button key={goal} style={{
                      padding: '16px 20px',
                      background: 'transparent',
                      border: '2px solid #E5E7EB',
                      borderRadius: '8px',
                      color: '#374151',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '500',
                      textAlign: 'left',
                      transition: 'all 0.2s ease'
                    }}>
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '15px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>What is your target grade in the class?</label>
                  <select style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px'
                  }}>
                    <option>A</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B</option>
                    <option>B-</option>
                    <option>C+</option>
                    <option>C</option>
                    <option>C-</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '15px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>What is your average grade in similar classes?</label>
                  <select style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px'
                  }}>
                    <option>A</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B</option>
                    <option>B-</option>
                    <option>C+</option>
                    <option>C</option>
                    <option>C-</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                <button onClick={prevOnboardingStep} style={{
                  background: 'transparent',
                  color: '#6B7280',
                  padding: '16px 32px',
                  border: '2px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}>
                  Back
                </button>
                <button onClick={nextOnboardingStep} style={{
                  background: '#3B82F6',
                  color: 'white',
                  padding: '16px 32px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Availability */}
          {onboardingStep === 3 && (
            <div style={{
              background: '#FFFFFF',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E5E7EB'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📅</div>
                <h1 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: '700', color: '#1E3A8A' }}>Set Your Study Availability</h1>
                <p style={{ fontSize: '18px', color: '#6B7280', maxWidth: '600px', margin: '0 auto' }}>
                  Choose how you'd like to set your availability for study sessions
                </p>
              </div>

              <div style={{ marginBottom: '40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                  <button style={{
                    padding: '20px',
                    background: 'transparent',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500',
                    textAlign: 'center'
                  }}>
                    📷 Upload Calendar Image
                  </button>
                  <button style={{
                    padding: '20px',
                    background: 'transparent',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500',
                    textAlign: 'center'
                  }}>
                    🔗 Sync Google Calendar
                  </button>
                  <button style={{
                    padding: '20px',
                    background: 'transparent',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500',
                    textAlign: 'center'
                  }}>
                    📅 Enter Manually
                  </button>
                </div>

                {/* Calendar Grid */}
                <div style={{ background: '#F9FAFB', padding: '30px', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
                  <h4 style={{ color: '#374151', marginBottom: '20px', textAlign: 'center', fontSize: '16px', fontWeight: '600' }}>Select your available study times:</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '8px' }}>
                    {/* Header row */}
                    <div style={{ padding: '10px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>Time</div>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} style={{ padding: '10px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>{day}</div>
                    ))}
                    
                    {/* Time slots */}
                    {['9AM', '12PM', '3PM', '6PM', '9PM'].map(time => (
                      <React.Fragment key={time}>
                        <div style={{ padding: '10px', textAlign: 'center', color: '#374151', fontWeight: '500' }}>{time}</div>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                          <button key={`${day}-${time}`} style={{
                            padding: '8px',
                            background: 'transparent',
                            border: '2px solid #E5E7EB',
                            borderRadius: '8px',
                            color: '#374151',
                            cursor: 'pointer',
                            fontSize: '12px',
                            transition: 'all 0.2s ease'
                          }}>
                            ✓
                          </button>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                <button onClick={prevOnboardingStep} style={{
                  background: 'transparent',
                  color: '#6B7280',
                  padding: '16px 32px',
                  border: '2px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}>
                  Back
                </button>
                <button onClick={nextOnboardingStep} style={{
                  background: '#3B82F6',
                  color: 'white',
                  padding: '16px 32px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Finish Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Matching Page
  if (currentPage === 'matching') {
    return (
      <div style={{
        background: '#F9FAFB',
        minHeight: '100vh',
        color: '#374151',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#3B82F6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#3B82F6' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={toggleTheme} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '8px 16px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {theme === 'blue' ? '🌙 White Theme' : '☀️ Blue Theme'}
            </button>
            <button onClick={handleCreateGroup} style={{
              background: '#3B82F6',
              color: 'white',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              Create Group
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '12px 24px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Matching Content */}
        <div style={{ padding: '60px 50px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h1 style={{ 
              fontSize: '32px', 
              marginBottom: '20px', 
              fontWeight: '700',
              color: theme === 'blue' ? '#1E3A8A' : '#111827'
            }}>Find Your Study Partners</h1>
            <p style={{ 
              fontSize: '18px', 
              color: theme === 'blue' ? '#6B7280' : '#4B5563' 
            }}>Connect with classmates who share your study goals and availability</p>
          </div>

          {/* Best Matches */}
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ 
              fontSize: '24px', 
              marginBottom: '30px', 
              fontWeight: '700',
              color: theme === 'blue' ? '#1E3A8A' : '#111827'
            }}>⭐ Best Matches</h2>
            <p style={{ 
              fontSize: '16px', 
              color: theme === 'blue' ? '#6B7280' : '#4B5563',
              marginBottom: '30px'
            }}>Students with matching class, goals, target grade, and availability</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
              {[
                {
                  name: 'Sarah Johnson',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Get a good grade, Test prep',
                  targetGrade: 'A',
                  availability: 'Mon 2-4pm, Wed 3-5pm',
                  contact: 'sarah.j@university.edu'
                },
                {
                  name: 'Mike Chen',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Learn the material better',
                  targetGrade: 'B+',
                  availability: 'Tue 1-3pm, Thu 2-4pm',
                  contact: 'mike.c@university.edu'
                },
                {
                  name: 'Emily Davis',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Find social connections',
                  targetGrade: 'A-',
                  availability: 'Mon 3-5pm, Fri 1-3pm',
                  contact: 'emily.d@university.edu'
                }
              ].map((match, index) => (
                <div key={index} style={{
                  background: '#FFFFFF',
                  border: '2px solid #10B981',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                  <h3 style={{ 
                    fontSize: '20px', 
                    marginBottom: '15px', 
                    fontWeight: '700',
                    color: theme === 'blue' ? '#1E3A8A' : '#111827'
                  }}>{match.name}</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Class:</strong> 
                      <span style={{ color: '#374151' }}> {match.class}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Goals:</strong> 
                      <span style={{ color: '#374151' }}> {match.goals}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Target Grade:</strong> 
                      <span style={{ color: '#374151' }}> {match.targetGrade}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Available:</strong> 
                      <span style={{ color: '#374151' }}> {match.availability}</span>
                    </div>
                    <div style={{ fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Contact:</strong> 
                      <span style={{ color: '#3B82F6' }}> {match.contact}</span>
                    </div>
                  </div>
                  <button style={{
                    background: '#3B82F6',
                    color: 'white',
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600',
                    width: '100%'
                  }}>
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Possible Matches */}
          <div>
            <h2 style={{ 
              fontSize: '24px', 
              marginBottom: '30px', 
              fontWeight: '700',
              color: theme === 'blue' ? '#1E3A8A' : '#111827'
            }}>🤝 Possible Matches</h2>
            <p style={{ 
              fontSize: '16px', 
              color: theme === 'blue' ? '#6B7280' : '#4B5563',
              marginBottom: '30px'
            }}>Students with matching class and availability, plus 2 other criteria</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
              {[
                {
                  name: 'Alex Rodriguez',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Get a good grade',
                  targetGrade: 'B',
                  availability: 'Wed 2-4pm, Fri 3-5pm',
                  contact: 'alex.r@university.edu'
                },
                {
                  name: 'Jessica Lee',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Test prep, Learn the material better',
                  targetGrade: 'A-',
                  availability: 'Tue 2-4pm, Thu 1-3pm',
                  contact: 'jessica.l@university.edu'
                },
                {
                  name: 'David Kim',
                  class: 'CS 101 - Introduction to Programming',
                  goals: 'Have resources to ask questions',
                  targetGrade: 'B+',
                  availability: 'Mon 1-3pm, Wed 3-5pm',
                  contact: 'david.k@university.edu'
                }
              ].map((match, index) => (
                <div key={index} style={{
                  background: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}>
                  <h3 style={{ 
                    fontSize: '20px', 
                    marginBottom: '15px', 
                    fontWeight: '700',
                    color: theme === 'blue' ? '#1E3A8A' : '#111827'
                  }}>{match.name}</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Class:</strong> 
                      <span style={{ color: '#374151' }}> {match.class}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Goals:</strong> 
                      <span style={{ color: '#374151' }}> {match.goals}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Target Grade:</strong> 
                      <span style={{ color: '#374151' }}> {match.targetGrade}</span>
                    </div>
                    <div style={{ marginBottom: '8px', fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Available:</strong> 
                      <span style={{ color: '#374151' }}> {match.availability}</span>
                    </div>
                    <div style={{ fontSize: '14px' }}>
                      <strong style={{ color: '#6B7280' }}>Contact:</strong> 
                      <span style={{ color: '#3B82F6' }}> {match.contact}</span>
                    </div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: '#3B82F6',
                    padding: '12px 24px',
                    border: '2px solid #3B82F6',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600',
                    width: '100%'
                  }}>
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Create Study Group Page
  if (currentPage === 'createGroup') {
    return (
      <div style={{
        background: '#F9FAFB',
        minHeight: '100vh',
        color: '#374151',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#3B82F6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#3B82F6' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={toggleTheme} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '8px 16px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {theme === 'blue' ? '🌙 White Theme' : '☀️ Blue Theme'}
            </button>
            <button onClick={handleBackToMatching} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '12px 24px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Back to Matches
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: '#6B7280',
              padding: '12px 24px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Create Group Content */}
        <div style={{ padding: '60px 50px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h1 style={{ 
              fontSize: '32px', 
              marginBottom: '20px', 
              fontWeight: '700',
              color: theme === 'blue' ? '#1E3A8A' : '#111827'
            }}>Create Study Group</h1>
            <p style={{ 
              fontSize: '18px', 
              color: theme === 'blue' ? '#6B7280' : '#4B5563' 
            }}>Set up your study group and invite members</p>
          </div>

          {/* Group Creation Form */}
          <div style={{
            background: '#FFFFFF',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            border: '1px solid #E5E7EB',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>Group Name</label>
              <input 
                placeholder="Enter group name (e.g., CS 101 Study Group)" 
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#FFFFFF',
                  border: '2px solid #E5E7EB',
                  borderRadius: '8px',
                  color: '#374151',
                  fontSize: '16px'
                }}
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>Class</label>
              <select style={{
                width: '100%',
                padding: '12px 16px',
                background: '#FFFFFF',
                border: '2px solid #E5E7EB',
                borderRadius: '8px',
                color: '#374151',
                fontSize: '16px'
              }}>
                <option>CS 101 - Introduction to Programming</option>
                <option>MATH 201 - Calculus I</option>
                <option>ENG 101 - Composition</option>
                <option>BIOL 101 - General Biology</option>
              </select>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>Group Objective</label>
              <select style={{
                width: '100%',
                padding: '12px 16px',
                background: '#FFFFFF',
                border: '2px solid #E5E7EB',
                borderRadius: '8px',
                color: '#374151',
                fontSize: '16px'
              }}>
                <option>Get a good grade</option>
                <option>Test prep</option>
                <option>Learn the material better</option>
                <option>Find study partners</option>
              </select>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>Add Members</label>
              <div style={{
                background: '#F9FAFB',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB'
              }}>
                <input 
                  placeholder="Search for students to add..." 
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: '8px',
                    color: '#374151',
                    fontSize: '16px',
                    marginBottom: '20px'
                  }}
                />
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {['Sarah Johnson', 'Mike Chen', 'Emily Davis'].map((member, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      background: '#EFF6FF',
                      border: '1px solid #3B82F6',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      <div style={{
                        width: '24px',
                        height: '24px',
                        background: '#3B82F6',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: 'white',
                        fontWeight: 'bold'
                      }}>
                        {member.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ color: '#3B82F6' }}>{member}</span>
                      <button style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#3B82F6',
                        cursor: 'pointer',
                        fontSize: '16px'
                      }}>×</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', color: '#374151', fontSize: '16px', fontWeight: '600' }}>Study Schedule</label>
              <div style={{
                background: '#F9FAFB',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB'
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '20px' }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} style={{ padding: '10px', textAlign: 'center', fontWeight: '600', color: '#374151' }}>{day}</div>
                  ))}
                  {['9AM', '12PM', '3PM', '6PM'].map(time => (
                    <React.Fragment key={time}>
                      <div style={{ padding: '10px', textAlign: 'center', color: '#374151', fontWeight: '500' }}>{time}</div>
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <button key={`${day}-${time}`} style={{
                          padding: '8px',
                          background: 'transparent',
                          border: '2px solid #E5E7EB',
                          borderRadius: '8px',
                          color: '#374151',
                          cursor: 'pointer',
                          fontSize: '12px',
                          transition: 'all 0.2s ease'
                        }}>
                          ✓
                        </button>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button style={{
                background: '#3B82F6',
                color: 'white',
                padding: '16px 32px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '600'
              }}>
                Create Group
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Study Groups Page
  if (currentPage === 'groups') {
  return (
      <div style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '30px 50px',
          borderBottom: '2px solid #fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'black', fontWeight: 'bold', fontSize: '24px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={handleBackToMatching} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Find Matches
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Groups Content */}
        <div style={{ padding: '60px 50px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
            <div>
              <h1 style={{ fontSize: '3.5rem', margin: '0 0 15px 0', fontWeight: 'bold' }}>Study Groups</h1>
              <p style={{ color: '#ccc', fontSize: '1.3rem', margin: 0 }}>Manage your study groups and sessions</p>
            </div>
            <button style={{
              background: 'white',
              color: 'black',
              padding: '20px 40px',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}>
              + Create Group
            </button>
          </div>

          {/* Groups Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '40px' }}>
            {[
              {
                name: 'Biology 101 Study Group',
                description: 'Weekly study sessions for Biology 101 midterm preparation',
                class: 'Biology 101',
                members: 3,
                nextSession: 'Monday, Jan 15 at 2:00 PM',
                topic: 'Cell Biology Review',
                location: 'Library Room 201'
              },
              {
                name: 'Chemistry Study Squad',
                description: 'Advanced chemistry problem solving and lab preparation',
                class: 'Chemistry 201',
                members: 4,
                nextSession: 'Tuesday, Jan 16 at 3:00 PM',
                topic: 'Organic Chemistry Mechanisms',
                location: 'Chemistry Lab 3'
              }
            ].map((group, index) => (
              <div key={index} style={{
                background: 'black',
                border: '2px solid #fff',
                borderRadius: '25px',
                padding: '40px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.8rem', margin: '0 0 15px 0', color: 'white', fontWeight: 'bold' }}>{group.name}</h3>
                    <p style={{ color: '#ccc', margin: '0 0 20px 0', fontSize: '1.1rem' }}>{group.description}</p>
                    <div style={{ display: 'flex', gap: '25px', color: '#ccc', fontSize: '16px' }}>
                      <span>📚 {group.class}</span>
                      <span>👥 {group.members} members</span>
                    </div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: '#ff6b6b',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '24px'
                  }}>
                    ⚙️
                  </button>
                </div>

                {/* Next Session */}
                <div style={{
                  background: '#111',
                  border: '2px solid #fff',
                  borderRadius: '15px',
                  padding: '25px',
                  marginBottom: '25px'
                }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>📅 Next Session</h4>
                  <div style={{ color: 'white' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '1.1rem' }}>{group.topic}</div>
                    <div style={{ fontSize: '16px', color: '#ccc', marginBottom: '5px' }}>{group.nextSession}</div>
                    <div style={{ fontSize: '16px', color: '#ccc' }}>📍 {group.location}</div>
                  </div>
                </div>

                {/* Schedule */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Regular Schedule</h4>
                  <div style={{ fontSize: '16px', color: '#ccc' }}>
                    <div style={{ marginBottom: '8px' }}>🕐 Monday 2:00 PM - Library Room 201</div>
                    <div style={{ marginBottom: '8px' }}>🕐 Wednesday 2:00 PM - Library Room 201</div>
                    <div>🕐 Friday 2:00 PM - Library Room 201</div>
                  </div>
                </div>

                {/* Members */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Members</h4>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {['Sarah J', 'Mike C', 'Emily R', 'You'].map((member, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 15px',
                        background: '#111',
                        border: '2px solid #fff',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          background: 'white',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          color: 'black',
                          fontWeight: 'bold'
                        }}>
                          {member.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span style={{ color: 'white' }}>{member}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button style={{
                    flex: 1,
                    background: 'white',
                    color: 'black',
                    padding: '15px',
                    border: 'none',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    💬 Chat
                  </button>
                  <button style={{
                    flex: 1,
                    background: 'transparent',
                    color: 'white',
                    padding: '15px',
                    border: '2px solid #fff',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    📅 Schedule
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px',
            marginTop: '60px'
          }}>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👥</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>7</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Total Members</div>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📅</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>6</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Weekly Sessions</div>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>2</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Classes Covered</div>
            </div>
          </div>
        </div>
    </div>
  )
  }

  return null
}

export default App
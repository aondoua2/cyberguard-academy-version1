import React, { useState } from 'react'

const Education = () => {
  const [activeModule, setActiveModule] = useState(0)
  const [expandedLesson, setExpandedLesson] = useState(null)

  const modules = [
    {
      title: 'Foundations of Cybersecurity',
      description: 'Learn the fundamental concepts and principles that form the backbone of cybersecurity',
      icon: '🏗️',
      color: 'from-blue-500 to-cyan-600',
      duration: '2 hours',
      lessonCount: 8,
      difficulty: 'Beginner',
      lessons: [
        {
          title: 'What is Cybersecurity?',
          duration: '15 min',
          type: 'Video + Quiz',
          description: 'Introduction to cybersecurity concepts and why it matters',
          completed: false
        },
        {
          title: 'Types of Cyber Threats',
          duration: '20 min',
          type: 'Interactive Module',
          description: 'Explore different categories of cyber attacks and their impact',
          completed: false
        },
        {
          title: 'Security Principles',
          duration: '25 min',
          type: 'Tutorial + Practice',
          description: 'Learn the CIA triad and other fundamental security concepts',
          completed: false
        },
        {
          title: 'Risk Assessment Basics',
          duration: '30 min',
          type: 'Case Study',
          description: 'Understand how to identify and evaluate security risks',
          completed: false
        }
      ]
    },
    {
      title: 'Network Security Essentials',
      description: 'Master the art of protecting networks from unauthorized access and attacks',
      icon: '🌐',
      color: 'from-green-500 to-emerald-600',
      duration: '3 hours',
      lessonCount: 12,
      difficulty: 'Intermediate',
      lessons: [
        {
          title: 'Network Fundamentals',
          duration: '20 min',
          type: 'Video + Lab',
          description: 'Understanding network architecture and protocols',
          completed: false
        },
        {
          title: 'Firewall Configuration',
          duration: '35 min',
          type: 'Hands-on Lab',
          description: 'Set up and configure firewalls for maximum protection',
          completed: false
        },
        {
          title: 'Intrusion Detection',
          duration: '30 min',
          type: 'Simulation',
          description: 'Learn to detect and respond to network intrusions',
          completed: false
        },
        {
          title: 'VPN and Remote Access',
          duration: '25 min',
          type: 'Tutorial + Practice',
          description: 'Secure remote connections and virtual private networks',
          completed: false
        }
      ]
    },
    {
      title: 'Social Engineering Defense',
      description: 'Recognize and defend against human-based cyber attacks',
      icon: '🎭',
      color: 'from-purple-500 to-pink-600',
      duration: '2.5 hours',
      lessonCount: 10,
      difficulty: 'Advanced',
      lessons: [
        {
          title: 'Psychology of Social Engineering',
          duration: '25 min',
          type: 'Video + Analysis',
          description: 'Understand how attackers manipulate human psychology',
          completed: false
        },
        {
          title: 'Phishing Recognition',
          duration: '30 min',
          type: 'Interactive Training',
          description: 'Spot and avoid phishing attempts in emails and messages',
          completed: false
        },
        {
          title: 'Pretexting Scenarios',
          duration: '35 min',
          type: 'Role Play',
          description: 'Practice identifying and responding to pretexting attacks',
          completed: false
        },
        {
          title: 'Building Security Awareness',
          duration: '20 min',
          type: 'Workshop',
          description: 'Create effective security awareness programs for your organization',
          completed: false
        }
      ]
    },
    {
      title: 'Incident Response',
      description: 'Learn to effectively respond to and recover from security incidents',
      icon: '🚨',
      color: 'from-red-500 to-orange-600',
      duration: '4 hours',
      lessonCount: 15,
      difficulty: 'Expert',
      lessons: [
        {
          title: 'Incident Response Planning',
          duration: '30 min',
          type: 'Strategy Workshop',
          description: 'Develop comprehensive incident response procedures',
          completed: false
        },
        {
          title: 'Forensic Investigation',
          duration: '45 min',
          type: 'Hands-on Lab',
          description: 'Learn digital forensics techniques and evidence collection',
          completed: false
        },
        {
          title: 'Communication During Incidents',
          duration: '25 min',
          type: 'Simulation',
          description: 'Practice communicating with stakeholders during security incidents',
          completed: false
        },
        {
          title: 'Recovery and Lessons Learned',
          duration: '35 min',
          type: 'Case Study',
          description: 'Post-incident analysis and continuous improvement',
          completed: false
        }
      ]
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-400'
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400'
      case 'Advanced': return 'bg-orange-500/20 text-orange-400'
      case 'Expert': return 'bg-red-500/20 text-red-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  return (
    <section id="education" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Comprehensive Education
            </span>
            <br />
            <span className="text-white">From Beginner to Expert</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our structured learning paths take you from cybersecurity basics to advanced incident response. 
            Perfect for schools, businesses, and individual learners.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Module selector */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Learning Modules</h3>
            {modules.map((module, index) => (
              <div
                key={index}
                onClick={() => setActiveModule(index)}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeModule === index
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/50 shadow-xl shadow-cyan-500/10'
                    : 'bg-slate-800/50 border border-slate-700 hover:bg-slate-800/70 hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center text-xl`}>
                    {module.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-2">{module.title}</h4>
                    <p className="text-gray-300 text-sm mb-3">{module.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <span className={`px-2 py-1 rounded-full font-medium ${getDifficultyColor(module.difficulty)}`}>
                        {module.difficulty}
                      </span>
                      <span>⏱️ {module.duration}</span>
                      <span>📚 {module.lessonCount} lessons</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Module content */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${modules[activeModule].color} flex items-center justify-center text-2xl`}>
                  {modules[activeModule].icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{modules[activeModule].title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mt-2">
                    <span className={`px-3 py-1 rounded-full font-medium ${getDifficultyColor(modules[activeModule].difficulty)}`}>
                      {modules[activeModule].difficulty}
                    </span>
                    <span>⏱️ {modules[activeModule].duration}</span>
                    <span>📚 {modules[activeModule].lessonCount} lessons</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 text-lg mb-8">{modules[activeModule].description}</p>

              {/* Lessons list */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-4">Course Lessons</h4>
                {modules[activeModule].lessons.map((lesson, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border transition-all duration-200 ${
                      expandedLesson === index
                        ? 'bg-slate-700/50 border-cyan-500/50'
                        : 'bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 hover:border-cyan-500/30'
                    }`}
                  >
                    <div
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => setExpandedLesson(expandedLesson === index ? null : index)}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          lesson.completed ? 'bg-green-500' : 'bg-slate-600'
                        }`}>
                          {lesson.completed ? (
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="text-xs font-bold text-gray-300">{index + 1}</span>
                          )}
                        </div>
                        <div>
                          <h5 className="text-white font-medium">{lesson.title}</h5>
                          <div className="flex items-center space-x-3 text-sm text-gray-400">
                            <span>⏱️ {lesson.duration}</span>
                            <span>📝 {lesson.type}</span>
                          </div>
                        </div>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          expandedLesson === index ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>

                    {expandedLesson === index && (
                      <div className="mt-4 pt-4 border-t border-slate-600">
                        <p className="text-gray-300 mb-4">{lesson.description}</p>
                        <div className="flex space-x-3">
                          <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors duration-200 text-sm font-medium">
                            Start Lesson
                          </button>
                          <button className="px-4 py-2 border border-slate-600 text-gray-300 rounded-lg hover:bg-slate-700 transition-colors duration-200 text-sm font-medium">
                            Preview
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Module actions */}
              <div className="mt-8 pt-6 border-t border-slate-600">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className={`px-6 py-3 bg-gradient-to-r ${modules[activeModule].color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex-1`}>
                    Start Module
                  </button>
                  <button className="px-6 py-3 border border-slate-600 text-gray-300 rounded-lg hover:bg-slate-700 transition-colors duration-200 font-medium">
                    Add to Favorites
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning paths */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Choose Your Learning Path</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Whether you're a student, professional, or organization, we have tailored learning paths for your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                🎓
              </div>
              <h4 className="text-xl font-bold text-white mb-4">For Students</h4>
              <p className="text-gray-300 mb-6">
                Interactive modules designed for classroom use with teacher dashboards and progress tracking
              </p>
              <ul className="text-left text-gray-300 space-y-2 mb-6">
                <li>• Age-appropriate content</li>
                <li>• Gamified learning</li>
                <li>• Teacher resources</li>
                <li>• Progress reports</li>
              </ul>
              <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                Start Student Path
              </button>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                💼
              </div>
              <h4 className="text-xl font-bold text-white mb-4">For Professionals</h4>
              <p className="text-gray-300 mb-6">
                Advanced training modules for IT professionals and security teams
              </p>
              <ul className="text-left text-gray-300 space-y-2 mb-6">
                <li>• Industry certifications</li>
                <li>• Hands-on labs</li>
                <li>• Real-world scenarios</li>
                <li>• Continuing education</li>
              </ul>
              <button className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                Start Professional Path
              </button>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-6">
                🏢
              </div>
              <h4 className="text-xl font-bold text-white mb-4">For Organizations</h4>
              <p className="text-gray-300 mb-6">
                Comprehensive security awareness programs for employee onboarding and training
              </p>
              <ul className="text-left text-gray-300 space-y-2 mb-6">
                <li>• Custom content</li>
                <li>• Admin dashboard</li>
                <li>• Compliance tracking</li>
                <li>• Phishing simulations</li>
              </ul>
              <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                Start Organization Path
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education

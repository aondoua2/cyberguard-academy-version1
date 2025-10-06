import React, { useState } from 'react'

const Challenges = () => {
  const [selectedChallenge, setSelectedChallenge] = useState(0)

  const challenges = [
    {
      id: 1,
      title: 'Phishing Detective',
      difficulty: 'Beginner',
      duration: '15 min',
      description: 'Identify phishing emails and learn to spot red flags in suspicious messages',
      icon: '🎣',
      color: 'from-red-500 to-pink-600',
      scenario: 'You receive an email claiming to be from your bank asking for urgent password verification. What do you do?',
      options: [
        'Click the link and enter your password',
        'Forward the email to your IT department',
        'Reply with your password via email',
        'Delete the email immediately'
      ],
      correct: 1,
      explanation: 'Phishing emails often create urgency and ask for sensitive information. Always verify through official channels.'
    },
    {
      id: 2,
      title: 'Password Fortress',
      difficulty: 'Intermediate',
      duration: '20 min',
      description: 'Create and test strong passwords while learning about password security best practices',
      icon: '🔐',
      color: 'from-blue-500 to-cyan-600',
      scenario: 'Your company requires a new password policy. Which password would you recommend?',
      options: [
        'Password123!',
        'MyDog&Cat2024!',
        'P@ssw0rd!',
        'Tr0ub4dor&3'
      ],
      correct: 3,
      explanation: 'The best passwords are long, unique, and use a mix of characters. Avoid common patterns and personal information.'
    },
    {
      id: 3,
      title: 'Network Guardian',
      difficulty: 'Advanced',
      duration: '25 min',
      description: 'Secure a simulated network and defend against various cyber attacks',
      icon: '🛡️',
      color: 'from-green-500 to-emerald-600',
      scenario: 'Your company\'s network is under attack. Which security measure should you implement first?',
      options: [
        'Update all software',
        'Enable two-factor authentication',
        'Install a firewall',
        'Change all passwords'
      ],
      correct: 2,
      explanation: 'A firewall is the first line of defense, blocking unauthorized access before other security measures can be applied.'
    },
    {
      id: 4,
      title: 'Social Engineering Shield',
      difficulty: 'Expert',
      duration: '30 min',
      description: 'Recognize and resist social engineering tactics used by cybercriminals',
      icon: '🎭',
      color: 'from-purple-500 to-pink-600',
      scenario: 'A caller claims to be from IT support and asks for your login credentials to "fix a security issue." What do you do?',
      options: [
        'Provide your credentials immediately',
        'Ask for their employee ID and verify through official channels',
        'Give them a fake password to test them',
        'Hang up and report to security'
      ],
      correct: 3,
      explanation: 'Legitimate IT support never asks for passwords over the phone. Always verify through official channels and report suspicious calls.'
    }
  ]

  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const handleOptionSelect = (optionIndex) => {
    setSelectedOption(optionIndex)
    setShowResult(true)
  }

  const resetChallenge = () => {
    setSelectedOption(null)
    setShowResult(false)
  }

  return (
    <section id="challenges" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              Interactive Challenges
            </span>
            <br />
            <span className="text-white">Test Your Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Put your cybersecurity knowledge to the test with realistic scenarios and hands-on challenges. 
            Learn from mistakes and build confidence through practical experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Challenge selector */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Choose Your Challenge</h3>
            {challenges.map((challenge, index) => (
              <div
                key={challenge.id}
                onClick={() => {
                  setSelectedChallenge(index)
                  resetChallenge()
                }}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedChallenge === index
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/50 shadow-xl shadow-cyan-500/10'
                    : 'bg-slate-800/50 border border-slate-700 hover:bg-slate-800/70 hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${challenge.color} flex items-center justify-center text-xl`}>
                      {challenge.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{challenge.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          challenge.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                          challenge.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                          challenge.difficulty === 'Advanced' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {challenge.difficulty}
                        </span>
                        <span>⏱️ {challenge.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-cyan-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-300 mt-3">{challenge.description}</p>
              </div>
            ))}
          </div>

          {/* Challenge interface */}
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${challenges[selectedChallenge].color} flex items-center justify-center text-2xl`}>
                {challenges[selectedChallenge].icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{challenges[selectedChallenge].title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    challenges[selectedChallenge].difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                    challenges[selectedChallenge].difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    challenges[selectedChallenge].difficulty === 'Advanced' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {challenges[selectedChallenge].difficulty}
                  </span>
                  <span>⏱️ {challenges[selectedChallenge].duration}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-600">
                <h4 className="text-lg font-semibold text-white mb-4">Scenario:</h4>
                <p className="text-gray-300 leading-relaxed">{challenges[selectedChallenge].scenario}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white">What would you do?</h4>
                {challenges[selectedChallenge].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(index)}
                    disabled={showResult}
                    className={`w-full p-4 text-left rounded-lg border transition-all duration-200 ${
                      showResult
                        ? index === challenges[selectedChallenge].correct
                          ? 'bg-green-500/20 border-green-500 text-green-300'
                          : selectedOption === index
                          ? 'bg-red-500/20 border-red-500 text-red-300'
                          : 'bg-slate-700/50 border-slate-600 text-gray-400'
                        : 'bg-slate-700/50 border-slate-600 text-gray-300 hover:bg-slate-700 hover:border-cyan-500/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        showResult
                          ? index === challenges[selectedChallenge].correct
                            ? 'border-green-500 bg-green-500'
                            : selectedOption === index
                            ? 'border-red-500 bg-red-500'
                            : 'border-gray-500'
                          : 'border-gray-500'
                      }`}>
                        {showResult && index === challenges[selectedChallenge].correct && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                        {showResult && selectedOption === index && index !== challenges[selectedChallenge].correct && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {showResult && (
                <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-600">
                  <h4 className="text-lg font-semibold text-white mb-3">
                    {selectedOption === challenges[selectedChallenge].correct ? '✅ Correct!' : '❌ Not quite right'}
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{challenges[selectedChallenge].explanation}</p>
                  <button
                    onClick={resetChallenge}
                    className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors duration-200"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Progress tracking */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Track Your Progress</h3>
            <p className="text-gray-300 mb-6">
              Complete challenges to unlock new modules and earn achievements
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">0/4</div>
                <div className="text-gray-400">Challenges Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">0</div>
                <div className="text-gray-400">Badges Earned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">0</div>
                <div className="text-gray-400">Points Scored</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">0%</div>
                <div className="text-gray-400">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Challenges

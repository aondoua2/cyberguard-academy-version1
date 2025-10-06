import React, { useState } from 'react'

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      icon: '🎮',
      title: 'Interactive Games',
      description: 'Learn through engaging mini-games that simulate real-world cybersecurity scenarios',
      details: [
        'Phishing detection challenges',
        'Password strength competitions',
        'Network security simulations',
        'Social engineering awareness tests'
      ],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: '🏆',
      title: 'Achievement System',
      description: 'Earn badges, points, and unlock new content as you progress through your cybersecurity journey',
      details: [
        'Skill-based progression',
        'Leaderboards and competitions',
        'Certification pathways',
        'Real-world application tracking'
      ],
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: '👥',
      title: 'Team Challenges',
      description: 'Collaborate with classmates or colleagues in group exercises and real-world simulations',
      details: [
        'Multiplayer scenarios',
        'Team-based problem solving',
        'Peer learning opportunities',
        'Corporate training modules'
      ],
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Track your progress with detailed analytics and personalized learning recommendations',
      details: [
        'Performance dashboards',
        'Weakness identification',
        'Personalized learning paths',
        'Progress tracking across modules'
      ],
      color: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Game-Based Learning
            </span>
            <br />
            <span className="text-white">That Actually Works</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform essential cybersecurity lessons into engaging challenges, scenarios, and rewards. 
            Our interactive approach keeps users motivated while acquiring practical skills.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Feature cards */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeFeature === index
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/10'
                    : 'bg-slate-800/50 border border-slate-700 hover:bg-slate-800/70 hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-300">{feature.description}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 ${
                    activeFeature === index ? 'border-cyan-400 bg-cyan-400' : 'border-gray-500'
                  }`}>
                    {activeFeature === index && (
                      <div className="w-full h-full rounded-full bg-cyan-400 animate-pulse"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active feature details */}
          <div className="lg:pl-12">
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${features[activeFeature].color} flex items-center justify-center text-2xl shadow-lg`}>
                  {features[activeFeature].icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{features[activeFeature].title}</h3>
                  <p className="text-cyan-400 font-medium">Interactive Learning Module</p>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6">
                {features[activeFeature].description}
              </p>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white mb-4">What you'll learn:</h4>
                {features[activeFeature].details.map((detail, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <span className="text-gray-300">{detail}</span>
                  </div>
                ))}
              </div>

              <button className={`mt-8 px-6 py-3 bg-gradient-to-r ${features[activeFeature].color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                Try This Module
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Cybersecurity Journey?
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of students and professionals who are already building their digital defense skills
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-2xl shadow-cyan-500/25">
              Get Started Free
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
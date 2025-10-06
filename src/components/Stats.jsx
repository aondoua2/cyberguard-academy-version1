import React, { useState, useEffect } from 'react'

const Stats = () => {
  const [animatedStats, setAnimatedStats] = useState({
    cybercrimeCost: 0,
    attacksPerDay: 0,
    dataBreaches: 0,
    usersProtected: 0
  })

  const stats = [
    {
      value: '$10.5T',
      label: 'Global Cybercrime Costs by 2025',
      description: 'Projected annual cost of cybercrime worldwide',
      icon: '💰',
      color: 'from-red-500 to-pink-600',
      trend: '+15%',
      trendDirection: 'up'
    },
    {
      value: '2,200',
      label: 'Cyber Attacks Per Day',
      description: 'Average number of cyber attacks targeting organizations daily',
      icon: '⚡',
      color: 'from-orange-500 to-red-600',
      trend: '+12%',
      trendDirection: 'up'
    },
    {
      value: '4,100',
      label: 'Data Breaches in 2023',
      description: 'Number of publicly disclosed data breaches last year',
      icon: '🔓',
      color: 'from-yellow-500 to-orange-600',
      trend: '+8%',
      trendDirection: 'up'
    },
    {
      value: '95%',
      label: 'Human Error Factor',
      description: 'Percentage of cybersecurity breaches caused by human error',
      icon: '👤',
      color: 'from-purple-500 to-pink-600',
      trend: 'Stable',
      trendDirection: 'stable'
    }
  ]

  const impactStats = [
    {
      value: '10,000+',
      label: 'Students Trained',
      description: 'Students who have completed our cybersecurity courses',
      icon: '🎓',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      value: '500+',
      label: 'Organizations Protected',
      description: 'Companies using our training programs for employee security awareness',
      icon: '🏢',
      color: 'from-green-500 to-emerald-600'
    },
    {
      value: '85%',
      label: 'Risk Reduction',
      description: 'Average reduction in security incidents after completing our training',
      icon: '🛡️',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      value: '4.8/5',
      label: 'User Rating',
      description: 'Average rating from users who completed our cybersecurity modules',
      icon: '⭐',
      color: 'from-yellow-500 to-orange-600'
    }
  ]

  const threats = [
    { name: 'Phishing', percentage: 35, color: 'bg-red-500' },
    { name: 'Ransomware', percentage: 25, color: 'bg-orange-500' },
    { name: 'Data Breaches', percentage: 20, color: 'bg-yellow-500' },
    { name: 'Social Engineering', percentage: 15, color: 'bg-purple-500' },
    { name: 'Other', percentage: 5, color: 'bg-gray-500' }
  ]

  useEffect(() => {
    const animateNumbers = () => {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let step = 0
      const interval = setInterval(() => {
        step++
        const progress = step / steps

        setAnimatedStats({
          cybercrimeCost: Math.floor(10500 * progress),
          attacksPerDay: Math.floor(2200 * progress),
          dataBreaches: Math.floor(4100 * progress),
          usersProtected: Math.floor(10000 * progress)
        })

        if (step >= steps) {
          clearInterval(interval)
        }
      }, stepDuration)
    }

    animateNumbers()
  }, [])

  return (
    <section id="stats" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              The Cybersecurity Crisis
            </span>
            <br />
            <span className="text-white">By the Numbers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The threat landscape is evolving rapidly. These statistics highlight why cybersecurity education 
            is more critical than ever for individuals and organizations worldwide.
          </p>
        </div>

        {/* Main threat statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-300 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-400 mb-3">{stat.description}</div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  stat.trendDirection === 'up' ? 'bg-red-500/20 text-red-400' :
                  stat.trendDirection === 'down' ? 'bg-green-500/20 text-green-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {stat.trendDirection === 'up' && '↗️ '}
                  {stat.trendDirection === 'down' && '↘️ '}
                  {stat.trend}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Threat breakdown */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">Most Common Attack Types</h3>
            <div className="space-y-4">
              {threats.map((threat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{threat.name}</span>
                    <span className="text-white font-bold">{threat.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${threat.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${threat.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">Our Impact</h3>
            <div className="space-y-6">
              {impactStats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-xl`}>
                    {stat.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-gray-300 font-medium">{stat.label}</div>
                    <div className="text-sm text-gray-400">{stat.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-12 border border-cyan-500/20">
            <h3 className="text-3xl font-bold text-white mb-6">
              Don't Become a Statistic
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              With cybercrime costs projected to reach trillions, strengthening digital resilience 
              through approachable education is more important than ever. Start your cybersecurity 
              journey today and protect yourself with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-2xl shadow-cyan-500/25">
                Start Learning Now
              </button>
              <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 rounded-xl font-semibold text-lg hover:bg-cyan-400/10 transition-all duration-300">
                View Case Studies
              </button>
            </div>
          </div>
        </div>

        {/* Additional resources */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">
              📚
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Free Resources</h4>
            <p className="text-gray-300">Access our library of free cybersecurity guides and checklists</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">
              🎯
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Custom Training</h4>
            <p className="text-gray-300">Tailored programs for your organization's specific needs</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">
              🏆
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Certifications</h4>
            <p className="text-gray-300">Industry-recognized certificates upon course completion</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats

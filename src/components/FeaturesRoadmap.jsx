import React from 'react'

const FeaturesRoadmap = () => {
  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Features & Roadmap</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">What’s live and what’s coming soon to improve matching, trust, and engagement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Profile & Matching */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Profile & Matching</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><span className="font-medium">Profile Customization</span>: interests, goals, study styles (quiet, collaborative, problem-solving).</li>
              <li><span className="font-medium">Visual Match Preview</span>: profile cards showing name, major, availability.</li>
              <li><span className="font-medium">Saved Matches / Favorites</span>: bookmark or re-connect with partners you like.</li>
              <li><span className="font-medium">Icebreaker Questions</span>: prompts to start conversations quickly.</li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust & Safety</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><span className="font-medium">Verified School Email Login</span>: ensure only real students join.</li>
              <li><span className="font-medium">Rating & Feedback</span>: reliability and helpfulness after sessions.</li>
              <li><span className="font-medium">Safety Guidelines</span>: best practices for online or in-person meetups.</li>
            </ul>
          </div>

          {/* Scheduling & Productivity */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Scheduling & Productivity</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><span className="font-medium">Calendar Integration</span>: sync with Google Calendar or iCal.</li>
              <li><span className="font-medium">Study Group Mode</span>: form small groups, not just pairs.</li>
              <li><span className="font-medium">Interactive Demo</span>: short animation or walkthrough of matching.</li>
            </ul>
          </div>

          {/* Growth & Engagement */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Growth & Engagement</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><span className="font-medium">Gamification</span>: badges for consistency (e.g., “3 Weeks in a Row”, “Night Owl”).</li>
              <li><span className="font-medium">Referral Program</span>: perks for inviting friends (priority matches, badges).</li>
              <li><span className="font-medium">Testimonials</span>: real student stories to showcase impact.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesRoadmap










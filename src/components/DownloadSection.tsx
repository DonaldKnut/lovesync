export default function DownloadSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Download LoveSync Today
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Join thousands of Christian singles who have found meaningful
            connections through our faith-based dating app. Available on iOS and
            Android.
          </p>
            </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Faith-Based Matching
            </h3>
            <p className="text-purple-100 text-sm">
              Connect with Christian singles who share your spiritual journey
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Safe & Secure
            </h3>
            <p className="text-purple-100 text-sm">
              Your privacy and safety are our top priorities
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Community Focused
            </h3>
            <p className="text-purple-100 text-sm">
              Join faith-based groups and events
            </p>
        </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Quality Connections
            </h3>
            <p className="text-purple-100 text-sm">
              Advanced algorithms ensure meaningful compatibility
            </p>
          </div>
        </div>

        {/* Download Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3">
            <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
            Download for iOS
          </button>

          <button className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3">
            <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
            Download for Android
          </button>
            </div>

        {/* Coming Soon Notice */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Coming Soon!</h3>
          <p className="text-purple-100 mb-6">
            We're working hard to bring LoveSync to your device. Join our
            waitlist to be notified when the app launches and get early access
            to exclusive features.
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
            Join the Waitlist
          </button>
        </div>
      </div>
    </section>
  );
}



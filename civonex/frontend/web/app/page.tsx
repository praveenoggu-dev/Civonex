export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Civonex
          <span className="block text-blue-600">Making Government Transparent</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Empower your voice. Report grievances, track progress, and drive change through
          transparent public complaint management.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="/submit"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Raise a Complaint
          </a>
          <a
            href="/complaints"
            className="px-8 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            View Complaints
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">📝</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Easy Reporting</h3>
          <p className="text-gray-600">
            Submit complaints easily with detailed descriptions and supporting information.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">👁️</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Full Transparency</h3>
          <p className="text-gray-600">
            Track your complaint status in real-time and see exactly where it stands.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">🤖</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
          <p className="text-gray-600">
            Intelligent categorization and duplicate detection for efficient resolution.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white rounded-lg p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Your complaint matters. Join thousands of citizens holding government accountable.
        </p>
        <a
          href="/sign-up"
          className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
        >
          Get Started Today
        </a>
      </section>
    </div>
  )
}

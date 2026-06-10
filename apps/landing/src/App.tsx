function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <header className="p-6 border-b">
        <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">SlotBoard</h1>
            <div className="space-x-4">
                <a href="/#features" className="hover:underline">Features</a>
                <a href="/#pricing" className="hover:underline">Pricing</a>
            </div>
        </nav>
      </header>
      <main className="container mx-auto p-6">
        <section className="py-20 text-center">
             <h2 className="text-5xl font-bold mb-4">Appointment Booking for Micro-Businesses</h2>
             <p className="text-xl text-gray-600 mb-8">Simple, fast, and integrated with Telegram & WhatsApp.</p>
        </section>
      </main>
    </div>
  )
}

export default App


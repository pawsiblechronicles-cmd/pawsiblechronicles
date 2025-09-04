export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="text-xl sm:text-2xl font-extrabold text-green-700">
            Pawsible Animal Rescue & Care Trust 🐾
          </a>
          <nav className="hidden sm:flex gap-6 text-sm">
            <a href="#about" className="hover:text-green-700">About</a>
            <a href="#chronicles" className="hover:text-green-700">Chronicles</a>
            <a href="#help" className="hover:text-green-700">Get Involved</a>
            <a href="#donate" className="hover:text-green-700">Donate</a>
            <a href="#contact" className="hover:text-green-700">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-green-800">
          Every Paw Deserves Care
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          We rescue, feed, and treat 150+ stray animals across Delhi—dogs, cats, cows and more.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#donate"
             className="rounded-xl px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700">
            Donate Now
          </a>
          <a href="#help"
             className="rounded-xl px-6 py-3 border border-green-600 text-green-700 font-semibold hover:bg-green-50">
            Volunteer
          </a>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-6">
          <Card title="Rescue" text="Rapid response for injured and abandoned animals." />
          <Card title="Care" text="Daily feeding, medical treatment, and rehabilitation." />
          <Card title="Adoption" text="Finding loving homes for our rescues." />
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-green-800">About Pawsible</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Pawsible Animal Rescue & Care Trust is a volunteer-driven NGO in Delhi.
              We ensure the well-being of strays by feeding over 150 animals daily,
              funding treatments, organizing sterilization drives, and enabling adoptions.
            </p>
            <ul className="mt-6 space-y-2 text-slate-700">
              <li>• 150+ animals supported every day</li>
              <li>• Emergency rescue & treatment</li>
              <li>• Sterilization & vaccination drives</li>
            </ul>
          </div>
          <div className="rounded-2xl h-64 md:h-80 bg-green-100 border grid place-items-center">
            <span className="text-green-700 font-semibold">Photo area</span>
          </div>
        </div>
      </section>

      {/* Chronicles */}
      <section id="chronicles" className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-green-800 text-center">Rescue Chronicles</h2>
          <p className="mt-3 text-center text-slate-700">Stories of hope and recovery.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Bruno's Recovery", text: "Hit-and-run survivor, now thriving after surgery." },
              { title: "Momo Finds Home", text: "Indie pup adopted by a loving family." },
              { title: "Street Cow Treated", text: "Infected wound cleaned and dressed daily till healed." },
            ].map((s, i) => (
              <article key={i} className="rounded-2xl border bg-green-50 p-5">
                <h3 className="font-bold text-green-800">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-700">{s.text}</p>
                <a href="#" className="mt-3 inline-block text-sm font-semibold text-green-700 hover:underline">
                  Read more →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to help */}
      <section id="help" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-green-800 text-center">How You Can Help</h2>
        <div className="mt-8 grid sm:grid-cols-3 gap-6">
          <Action title="Donate" text="Support food, medicine, and surgeries." cta="Donate" href="#donate" />
          <Action title="Volunteer" text="Join feeding, rescue, and awareness drives." cta="Sign up" href="#contact" />
          <Action title="Foster/Adopt" text="Give a safe home to a rescued animal." cta="Apply" href="#contact" />
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-green-800">Donate to Save Lives</h2>
          <p className="mt-3 text-slate-700">
            Your support funds food, treatment, and sterilizations. Every bit helps.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <a className="rounded-xl px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700" href="#">
              Donate via UPI
            </a>
            <a className="rounded-xl px-6 py-3 border border-green-600 text-green-700 font-semibold hover:bg-green-50" href="#">
              Bank Transfer
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-green-800 text-center">Contact Us</h2>
        <p className="mt-3 text-center text-slate-700">
          Email: contact@pawsiblechronicles.com • Delhi, India
        </p>
        <form className="mt-8 max-w-xl mx-auto grid gap-4">
          <input className="rounded-xl border p-3" placeholder="Your name" />
          <input className="rounded-xl border p-3" placeholder="Email or phone" />
          <textarea className="rounded-xl border p-3" rows="4" placeholder="How would you like to help?"></textarea>
          <button className="rounded-xl px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700">
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Pawsible Animal Rescue & Care Trust • pawsiblechronicles.com
      </footer>
    </div>
  )
}

function Card({ title, text }) {
  return (
    <div className="rounded-2xl p-6 border bg-green-50">
      <h3 className="font-bold text-green-800 text-lg">{title}</h3>
      <p className="mt-2 text-sm text-slate-700">{text}</p>
    </div>
  )
}

function Action({ title, text, cta, href }) {
  return (
    <div className="rounded-2xl p-6 border bg-white">
      <h3 className="font-bold text-green-800 text-lg">{title}</h3>
      <p className="mt-2 text-sm text-slate-700">{text}</p>
      <a href={href} className="mt-4 inline-block rounded-xl px-4 py-2 bg-green-600 text-white font-semibold hover:bg-green-700">
        {cta}
      </a>
    </div>
  )
}

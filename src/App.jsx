import React from "react";

const stats = [
  { label: "Shipments Completed", value: "24k+" },
  { label: "Countries Served", value: "68" },
  { label: "Avg Delivery Time", value: "2.3 days" },
];

const services = [
  { title: "Road Freight", desc: "Full truckload & less-than-truckload with GPS-tracked trucks." },
  { title: "Ocean Freight", desc: "Containerized and bulk shipping with reliable partners worldwide." },
  { title: "Air Freight", desc: "Fast global air transport for urgent shipments." },
  { title: "Warehousing", desc: "Secure warehousing and fulfillment with real-time inventory." },
  { title: "Brokering Services", desc: "We connect you with verified carriers and optimize freight contracts." },
  { title: "Box Truck Logistics", desc: "Efficient regional deliveries and urban transport via box trucks." },
  { title: "Cargo Van Deliveries", desc: "Quick, flexible delivery for light shipments and express service." },
  { title: "Last Mile Shipments", desc: "Reliable doorstep deliveries ensuring customer satisfaction." },
  { title: "Customs and Clearing", desc: "End-to-end customs and compliance support for global trade." },
  { title: "White Glove", desc: "High-value or fragile goods handled with special care." }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold">GNS</div>
            <div>
              <h1 className="text-lg font-semibold">Global Nexus Shipping</h1>
              <p className="text-xs text-slate-500">Global freight & logistics</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm text-slate-700">
            <a href="#services" className="hover:text-slate-900">Services</a>
            <a href="#fleet" className="hover:text-slate-900">Fleet</a>
            <a href="#about" className="hover:text-slate-900">About</a>
            <a href="#contact" className="hover:text-slate-900">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-block px-4 py-2 rounded-md border border-slate-200 text-sm">Track Shipment</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">Get a Quote</button>
          </div>
        </div>
      </header>

      <main>
        <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm uppercase tracking-wide text-cyan-600 font-medium">Global Logistics</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">We move what matters — on time, every time.</h2>
            <p className="mt-6 text-slate-600 max-w-xl">End-to-end freight solutions across road, sea and air. Real-time tracking, competitive rates, and a network that shortens distance through smarter routes.</p>

            <div className="mt-8 flex gap-4">
              <button className="bg-blue-600 text-white px-5 py-3 rounded-md font-semibold">Request Quote</button>
              <button className="px-5 py-3 rounded-md border border-slate-200">Explore Services</button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold mt-2">On Time</h3>
                <p className="text-sm text-slate-500 mt-1">Optimized routes & proactive ETAs to keep deliveries punctual.</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold mt-2">Reliable</h3>
                <p className="text-sm text-slate-500 mt-1">Trusted partners and audited carriers for secure handling.</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold mt-2">Shorter Distances</h3>
                <p className="text-sm text-slate-500 mt-1">Smart consolidation & multimodal routing that reduces transit time.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-80 md:h-[420px] rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-slate-200 to-white flex items-center justify-center">
              <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1400&auto=format&fit=crop" alt="trucks and containers" className="w-full h-full object-cover" />
            </div>

            <div className="absolute bottom-4 left-4 bg-white rounded-xl p-4 shadow-md w-[85%] md:w-3/4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Live Tracking</p>
                  <p className="font-medium">NYC — Rotterdam</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">In Transit</p>
                  <p className="text-xs text-slate-500">Arriving in 2 days</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-6 items-center justify-between">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-extrabold">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="max-w-7xl mx-auto px-6 py-16">
          <h3 className="text-lg text-cyan-600 font-medium">What we do</h3>
          <h2 className="mt-2 text-3xl font-bold">Comprehensive logistics services</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">From single pallets to full supply chain management — we build a plan that fits your cargo, timeline and budget.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((sv) => (
              <div key={sv.title} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
                <h4 className="font-semibold">{sv.title}</h4>
                <p className="mt-2 text-sm text-slate-500">{sv.desc}</p>
                <div className="mt-4">
                  <button className="text-sm underline">Learn more</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="fleet" className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-lg text-cyan-600 font-medium">Our Fleet</h3>
            <h2 className="mt-2 text-2xl font-bold">Modern, tracked and compliant</h2>
            <p className="mt-3 text-slate-600">Temperature-controlled trailers, heavy-haul rigs, and intermodal assets — all GPS enabled and inspected to the highest safety standards.</p>

            <ul className="mt-6 space-y-3">
              <li className="bg-white p-4 rounded-lg shadow-sm">Semi Truck Trailers</li>
              <li className="bg-white p-4 rounded-lg shadow-sm">Box Trucks with Lift Gate (26ft)</li>
              <li className="bg-white p-4 rounded-lg shadow-sm">Cargo Vans</li>
              <li className="bg-white p-4 rounded-lg shadow-sm">Shipping Containers for Ocean Freight</li>
              <li className="bg-white p-4 rounded-lg shadow-sm">Last Mile Delivery Vehicles</li>
            </ul>
          </div>

          <div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">What customers say</h4>
              <blockquote className="mt-4 text-slate-600 italic">"Global Nexus Shipping cut our transit times by 28% and their support team is always available."</blockquote>
              <p className="mt-3 text-sm text-slate-500">— Jamie L., Supply Chain Manager</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <img src="https://images.unsplash.com/photo-1542223616-2b6f1f3e1b24?q=80&w=800&auto=format&fit=crop" alt="truck" className="w-full h-32 object-cover rounded-md shadow" />
              <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800&auto=format&fit=crop" alt="port" className="w-full h-32 object-cover rounded-md shadow" />
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-7xl mx-auto px-6 py-16">
          <div className="bg-white p-8 rounded-lg shadow-sm grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg text-cyan-600 font-medium">Get in touch</h3>
              <h2 className="mt-2 text-2xl font-bold">Request a quote or ask a question</h2>
              <p className="mt-3 text-slate-600">Fill the form and our logistics advisor will contact you within one business day.</p>

              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div><strong>Phone:</strong> Global Shipping Services Helpline: 206-476-2905</div>
                <div><strong>Email:</strong> globalnexusshipping@gmail.com</div>
                <div><strong>Address:</strong> 120 Harbor Rd, Seattle, WA</div>
              </div>
            </div>

            <form className="p-2" action="#" method="POST">
              <div className="grid gap-3">
                <input name="name" aria-label="Full name" className="border border-slate-200 rounded-md px-3 py-2" placeholder="Full name" />
                <input name="company" aria-label="Company" className="border border-slate-200 rounded-md px-3 py-2" placeholder="Company" />
                <input name="email" type="email" aria-label="Email" className="border border-slate-200 rounded-md px-3 py-2" placeholder="Email" />
                <select name="service" aria-label="Service interested in" className="border border-slate-200 rounded-md px-3 py-2">
                  <option>Service interested in</option>
                  <option>Road Freight</option>
                  <option>Ocean Freight</option>
                  <option>Air Freight</option>
                </select>
                <textarea name="message" aria-label="Shipment details" className="border border-slate-200 rounded-md px-3 py-2" rows={4} placeholder="Tell us about your shipment (dimensions, weight, origin, destination)"></textarea>
                <div className="flex gap-3">
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md">Send</button>
                  <button type="button" className="px-4 py-2 rounded-md border">Call Us</button>
                </div>
              </div>
            </form>
          </div>
        </section>

        <section id="deployment-guide" className="max-w-7xl mx-auto px-6 py-16 bg-slate-100 rounded-lg mt-16">
          <h3 className="text-lg text-cyan-600 font-medium">Beginner-friendly Vercel Deployment Guide</h3>
          <h2 className="mt-2 text-3xl font-bold">Step-by-Step Instructions</h2>

          <ol className="mt-4 list-decimal list-inside text-slate-700 space-y-3">
            <li><strong>Step 1:</strong> Install Git on your computer and create a GitHub account.</li>

            <li><strong>Step 2:</strong> Open your React project folder, right-click inside it and select “Open Terminal” or “Open in Git Bash.” Then type these commands one by one:<div className="bg-slate-900 text-green-400 text-sm font-mono p-3 rounded-md mt-2"><pre>{`git init\n# initializes Git inside your folder\n\ngit add .\n# stages all files to be tracked by Git\n\ngit commit -m "first commit"\n# saves your current project snapshot`}</pre></div><p className="text-slate-600 mt-2">This creates a local repository, meaning Git now tracks all changes in your project folder.</p></li>

          </ol>

        </section>
      </main>
    </div>
  );
}
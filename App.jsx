function App() {
  const collections = [
    {
      name: "Silk Sarees",
      price: "Starting from ₹1,499",
      description: "Traditional elegance for special moments.",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    },
    {
      name: "Cotton Sarees",
      price: "Starting from ₹799",
      description: "Light, comfortable styles for everyday wear.",
      image:
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
    },
    {
      name: "Bridal Sarees",
      price: "Starting from ₹2,999",
      description: "Beautiful designs for unforgettable occasions.",
      image:
        "https://images.unsplash.com/photo-1583391733956-6c78276477e4?auto=format&fit=crop&w=900&q=85",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffaf5] text-stone-800">
      <header className="border-b border-rose-100 bg-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <a href="#home" className="text-2xl font-bold tracking-wide text-rose-800">
            ShopEase<span className="text-amber-600">.</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a className="hover:text-rose-700" href="#home">Home</a>
            <a className="hover:text-rose-700" href="#collections">Collections</a>
            <a className="hover:text-rose-700" href="#offers">Offers</a>
            <a className="hover:text-rose-700" href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-rose-700">
              The saree collection
            </p>
            <h1 className="max-w-xl text-4xl font-bold leading-tight text-stone-900 md:text-5xl">
              Discover the beauty of traditional style.
            </h1>
            <p className="mt-5 max-w-lg leading-7 text-stone-600">
              Explore elegant sarees for celebrations, everyday moments and
              everything in between.
            </p>
            <a
              href="#collections"
              className="mt-7 inline-block rounded-full bg-rose-800 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-rose-900"
            >
              Explore Collections
            </a>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-rose-100 via-amber-50 to-orange-100 p-8 shadow-inner">
            <div className="rounded-2xl border border-white/80 bg-white/70 p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-rose-700">
                ShopEase
              </p>
              <p className="mt-4 text-3xl font-semibold text-stone-800">
                Timeless
                <br />
                Saree Stories
              </p>
              <p className="mt-3 text-stone-600">Tradition meets elegance</p>
            </div>
          </div>
        </section>

        <section id="collections" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-9 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-700">
                Find your style
              </p>
              <h2 className="mt-2 text-3xl font-bold text-stone-900">
                Our Collections
              </h2>
              <p className="mt-3 text-stone-600">
                Choose a collection made for your special moments.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((item) => (
                <article
                  key={item.name}
                  className="overflow-hidden rounded-2xl border border-rose-100 bg-[#fffaf7] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-64 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-stone-900">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {item.description}
                    </p>
                    <p className="mt-3 font-semibold text-rose-800">
                      {item.price}
                    </p>
                    <button
                      type="button"
                      className="mt-5 w-full rounded-lg bg-rose-800 px-4 py-3 font-semibold text-white transition hover:bg-rose-900"
                    >
                      View Collection
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="offers" className="mx-auto max-w-6xl px-5 py-14">
          <div className="rounded-3xl bg-rose-900 px-6 py-10 text-center text-white md:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">
              Special collection
            </p>
            <h2 className="mt-3 text-3xl font-bold">A little elegance for every day</h2>
            <p className="mx-auto mt-3 max-w-xl text-rose-100">
              Browse beautiful styles and find a saree that feels just right.
            </p>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-rose-100 bg-white px-5 py-7 text-center">
        <p className="font-bold text-rose-800">ShopEase.</p>
        <p className="mt-2 text-sm text-stone-500">
          Saree collections | Contact: hello@shopease.example
        </p>
      </footer>
    </div>
  );
}

export default App;

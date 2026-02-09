export default function Home() {

  const gallery = [

    // 🌿 NATURE
    {
      img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80",
      title:"Endless Nature View",
      text:"A peaceful natural landscape creating calm emotional connection and visual depth."
    },

    // 👗 FASHION / CLOTHES
    {
      img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
      title:"Boutique Fashion Style",
      text:"Elegant fashion styling showing modern boutique trends and soft aesthetic beauty."
    },

    {
      img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
      title:"Luxury Clothing Collection",
      text:"Beautiful fabric textures and stylish outfits representing creativity and modern design."
    },

    // 🏡 HOME / INTERIOR
    {
      img:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&q=80",
      title:"Modern Dream Home",
      text:"Minimal modern interior creating calm luxury lifestyle atmosphere."
    },

    {
      img:"https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1600&q=80",
      title:"Elegant Living Space",
      text:"Soft lighting and beautiful design showing premium home aesthetics."
    },

    // 🚗 CARS
    {
      img:"https://images.unsplash.com/photo-1493238792000-8113da705763?w=1600&q=80",
      title:"Luxury Car Vision",
      text:"Modern vehicle design representing speed, elegance and innovation."
    },

    {
      img:"https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&q=80",
      title:"Performance Drive",
      text:"Powerful automotive design creating strong visual impact."
    },

    // 🌊 EXTRA BEAUTIFUL
    {
      img:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1600&q=80",
      title:"Ocean Dreamscape",
      text:"Endless ocean view creating peaceful and cinematic visual story."
    }

  ];

  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="text-center py-16 px-6">
        <h1 className="text-6xl font-bold text-emerald-400">
          Visual Inspiration Gallery
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg">
          A long visual portfolio combining fashion, lifestyle, nature,
          luxury homes and modern design experiences. Each section creates
          strong emotional impact and attractive storytelling.
        </p>
      </section>

      {/* GALLERY */}
      <div className="space-y-24 px-6 pb-20">
        {gallery.map((item,index)=>(
          <section key={index} className="space-y-6">

            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[900px] object-cover rounded-3xl shadow-2xl"
            />

            <div className="max-w-4xl">
              <h2 className="text-3xl font-semibold text-emerald-300">
                {item.title}
              </h2>

              <p className="mt-4 text-gray-300 text-lg leading-relaxed">
                {item.text}
              </p>

              <p className="mt-4 text-gray-400">
                This visual section highlights creativity, beauty and modern
                aesthetic storytelling. Long scrolling design creates premium
                portfolio experience that leaves strong impression on viewers.
              </p>

            </div>

          </section>
        ))}
      </div>

    </main>
  );
}

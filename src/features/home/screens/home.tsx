export function Home() {
  return (
    <main>
      <section className="lg:flex lg:flex-col lg:justify-center lg:items-center md:flex md:flex-col md:justify-center md:items-center">
        <div className="flex overflow-hidden w-full p-5 justify-center items-center md:w-1/2 lg:h-60 lg:w-1/2 xl:w-1/3">
          <img src="src\assets\bleach-images\bleach-title.jpg" className="dark:invert object-contain md:object-cover"/>
        </div>

        <div className="flex justify-center items-center w-full">
          <div className="flex relative justify-center gap-10 items-center w-full md:ml-0">
            <h2 className=" px-6 text-bold text-5xl font-black mb-5 text-center tracking-tighter lg:text-6xl xl:text-7xl hover:text-orange-400 text-black dark:text-white">FAN PAGE</h2>
          </div>
        </div>

        <div className="flex justify-center">
          <img src="src\assets\bleach-images\main_10.jpg" className="object-cover md:w-3/4 lg:w-5/8 xl:w-1/2"/>
        </div>

        <div className="md:flex md:left-3 md:w-full">
          <h1 className="font-['Anton'] text-bold text-2xl font-black tracking-tighter hover:text-orange-400 lg:text-3xl xl:text-4xl text-black dark:text-white">INTRODUCTION</h1>
        </div>

        <div>
          <p className="font-['Zen_Kaku_Gothic_New'] space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed xl:text-2xl font-bold ">
            Bleach is one of the most iconic and influential shōnen anime series
            of the 21st century. Known for its intense action, memorable
            characters, and rich supernatural lore, the series blends fantasy,
            drama, and philosophy into a compelling narrative that has
            captivated audiences worldwide since its debut. The story follows
            Ichigo Kurosaki, a teenager with the unusual ability to see spirits.<br /><br />
            His life takes a dramatic turn when he encounters Rukia Kuchiki, a
            Shinigami (Soul Reaper) tasked with guiding souls to the afterlife
            and protecting the living world from dangerous corrupted spirits
            known as Hollows. After an unexpected battle, Ichigo inherits
            Rukia’s powers and becomes a substitute Soul Reaper, taking on the
            responsibility of defending both the human world and the balance
            between life and death. One of Bleach’s greatest strengths lies in
            its expansive spiritual universe.<br /><br /> Beyond the world of the living
            exists the Soul Society, a highly structured realm governed by
            traditions, laws, and military divisions. Rather than presenting a
            simple good-versus-evil narrative, the series explores moral
            ambiguity, internal conflict, and the consequences of absolute
            authority. These elements give the story depth and allow it to
            evolve far beyond a typical action-focused anime. Character
            development plays a central role throughout the series. Ichigo is
            driven not by ambition or glory, but by an unwavering desire to
            protect those he cares about.<br /><br /> Alongside him are a diverse cast of
            allies and rivals, each with their own motivations, struggles, and
            personal growth. The Soul Reapers themselves stand out as complex
            individuals, often torn between duty and personal belief. Visually,
            Bleach is recognized for its distinctive style, combining sharp
            character designs with a modern, minimalist aesthetic. The battles
            are dynamic and strategic, centered around Zanpakutō—spiritual
            swords that reflect the soul of their wielder. <br /><br />Each weapon is
            unique, turning every fight into both a physical and emotional
            confrontation. More than just an anime about supernatural battles,
            Bleach delves into themes of identity, sacrifice, and the meaning of
            duty. Its exploration of life, death, and inner conflict resonates
            deeply with viewers, making it a timeless series that continues to
            inspire new generations of fans.
          </p>
        </div>
      </section>
    </main>
  );
}

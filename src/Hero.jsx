import heroImg from "./assets/hero.svg"

const Hero = () => {
  return (
    <section>
      <div className='hero'>
        <div className='hero-center'>
          <div className='hero-title'>
            <h1>Contentfull CMS</h1>
            <p>
              I'm baby poke flexitarian marxism echo park, enamel pin big mood
              ethical lyft austin squid DSA. Subway tile succulents blackbird
              spyplane mustache messenger bag everyday carry. Photo booth
              affogato PBR&B twee roof party meh mumblecore. Blog raw denim
              tacos praxis pop-up sartorial. Brunch chillwave try-hard mustache
              PBR&B, yr humblebrag truffaut vexillologist vibecession.
            </p>
          </div>
          <div className='img-container'>
            <img src={heroImg} alt='woman and browser' className='img' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

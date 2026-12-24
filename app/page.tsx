import Link from 'next/link';
import Carousel from '@/components/Carousel';
import Crafts from '@/components/Crafts';
import Lines from '@/components/Lines';
import Values from '@/components/Motifs';
import Photo from '@/components/Photo';
import Shades from '@/components/Shades';
import Collections from '@/components/Collections';
import { photo } from '@/lib/site';
import PhoneSlider from '@/components/PhoneSlider';

const trio = [
  [photo.trio1, 'Close view of a dark patterned jacket and rings'],
  [photo.trio2, 'Man in a pink patterned jacket outdoors'],
  [photo.trio3, 'Woman in a pale printed jacket beside tall crops'],
];
const stages = [
  [photo.stage1, 'Earth', 'Printer pressing a wooden block onto cloth'], [photo.stage2, 'Water', 'A large vat heating over a wood fire'],
  [photo.stage3, 'Fire', 'Man rinsing dyed cloth in a pool of water'], [photo.stage4, 'Air', 'Cloth spread out under a workshop roof'],
  [photo.stage5, 'Ether', 'Woman in a patterned jacket under a tree'],
];

export default function Home() {
  return (<>
    <section className="hero">
      <Photo src={photo.hero} alt="Printer in glasses leaning across a long table of cloth" eager parallax />
      <div className="hero-text">
        <Lines as="h1" lines={['A New Expression', ' of Craft.']} />
        <Link className="arrow" href="/catalogue">Explore the Collection<span aria-hidden="true">→</span></Link>
      </div>
    </section>

    <div className="ticker" aria-label="Stamped, dipped, knotted and stitched">
      {/* <div aria-hidden="true">{[0, 1].map((k) => <p key={k}>Stamped <i /> Dipped <i /> Knotted <i /> Stitched <i /> Taken outside <i /></p>)}</div> */}
      <h1>Indian Craft, Reimagined</h1>
    </div>

    <section className="intro">
      <Photo className="intro-a" src={photo.introLarge} alt="Three people looking over a length of printed cloth" sizes="(max-width: 760px) 100vw, 55vw" reveal parallax />
      <div className="intro-b">
        <div data-reveal="up"><h2>The skill already exists.</h2>
          <p>SWAY exists to bridge that gap. We work with artisans across India to make pieces that honour where they come from and belong where you are.</p></div>
        <Photo src={photo.introSmall} alt="Printer pressing a wooden block onto cloth" sizes="(max-width: 760px) 100vw, 32vw" reveal parallax />
      </div>
    </section>

    {/* <Link href="/catalogue" className="trio" aria-label="Browse all jackets">
      {trio.map(([src, alt]) => <Photo key={src} src={src} alt={alt} sizes="(max-width: 760px) 100vw, 34vw" />)}
      <span className="trio-label"><b>Jackets</b><span>Explore</span></span>
    </Link> */}

    <Collections />

    <section className="story">
      <Photo src={photo.story1} alt="Older printer in a cap stamping cloth by hand" sizes="(max-width: 760px) 100vw, 45vw" reveal parallax />
      <div data-reveal="up"><h2>It begins with a pattern.</h2>
        <p>Sometimes, it’s a familiar motif that catches our eye. Other times, it’s the way a pattern repeats or the little spaces in between.</p> <br />
        <p>At SWAY, we enjoy exploring these details, finding new ways to work with traditional textiles while keeping their original character intact.</p>
      </div>
    </section>
    <section className="story flip">
      <div data-reveal="up"><h2>Finding the right shades.</h2>
        <p>Colour is a wonderful part of working with textiles. From soft, understated tones to unexpected combinations, we explore how different shades complement the fabric and its patterns.</p> <br />
        <p>The beauty lies in the little variations that emerge through the process, making each piece a little different from the next.</p>  
      </div>
      <Photo src={photo.story2} alt="Red patterned jacket with stitched seams" sizes="(max-width: 760px) 100vw, 45vw" reveal parallax />
    </section>

    {/* <section className="story colour">
      <Photo src={photo.story3} alt="Man rinsing dyed cloth in a pool of water" sizes="(max-width: 760px) 100vw, 45vw" reveal parallax />
      <div><div data-reveal="up"><h2>Colour, borrowed from lunch.</h2>
        <p>Our palette starts with things you can point at: a spice tin, a wall, a stained thumb.</p></div>
        <Shades /></div>
    </section> */}

    <section className="banner">
      <Photo src={photo.banner} alt="Printers gathered around a long table in the workshop" parallax />
      <Lines lines={['Block printing, one', ' impression at a time']} />
    </section>

    <section className="section">
      <Lines className="title" lines={['A Language of Craft']} />
      <Crafts />
    </section>

    <section className="section stages-wrap">
      <Lines className="title" lines={['From the Workshop']} />
      <PhoneSlider className="stages">{stages.map(([src, name, alt], i) => (
        <li key={name} data-reveal="up" style={{ transitionDelay: `${i * 80}ms` }}><Photo src={src} alt={alt} sizes="(max-width: 760px) 74vw, 20vw" /><h3>{name}</h3></li>
      ))}</PhoneSlider>
    </section>

    <section className="section">
      <Lines className="title" lines={['What we believe']} />
      <Values />
    </section>

    <Carousel />
  </>);
}

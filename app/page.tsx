import Image from "next/image";
import Link from "next/link";
import { HexDump, PhonesArt, ShopArt } from "@/components/art";
import { Avatar } from "@/components/avatar";
import { Brand, Line } from "@/components/icons";
import { Nav } from "@/components/nav";
import { email, github, linkedin, mailto, name } from "@/lib/site";
import sky from "./sky.jpg";

export default function Home() {
  return (
    <div className="home">
      <div className="sky">
        <Image src={sky} alt="" fill preload sizes="100vw" placeholder="blur" />
      </div>

      <Nav />

      <main>
        <p className="glass-pill enter"><i className="dot" />Graduating June 2027</p>
        <h1 className="enter">
          <Avatar />
          {name}.
        </h1>
        <p className="home-tag enter">Security tester who knows how apps are built.</p>
        <div className="home-cta enter">
          <a className="btn btn-white" href={mailto}>Get in touch</a>
          <p>There are two sides to my work: security and app development.</p>
        </div>

        <div className="home-cards enter">
          <Link href="/work#investigation" className="glass-card">
            <span className="chip">Security</span>
            <h2>Penetration testing and memory forensics.</h2>
            <span className="more">See the investigation <Line icon="chevron" /></span>
            <div className="shot art-memory" aria-hidden="true"><HexDump rows={9} /></div>
          </Link>
          <Link href="/work#apps" className="glass-card">
            <span className="chip">Development</span>
            <h2>Web and mobile apps with React and Node.js.</h2>
            <span className="more">See the apps <Line icon="chevron" /></span>
            <div className="shot shot-pair" aria-hidden="true">
              <div className="art-shop"><ShopArt /></div>
              <div className="art-phones"><PhonesArt /></div>
            </div>
          </Link>
        </div>
      </main>

      <footer className="home-foot">
        <a href={mailto}>{email}</a>
        <a className="glass-dot" href={linkedin} aria-label="LinkedIn"><Brand icon="linkedin" /></a>
        <a className="glass-dot" href={github} aria-label="GitHub"><Brand icon="github" /></a>
      </footer>
    </div>
  );
}

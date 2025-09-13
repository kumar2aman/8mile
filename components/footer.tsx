import Link from "next/link";
import { Instagram, Twitter, Youtube, Facebook, AlignJustify as Spotify, AppleIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tighter">
              <span className="text-primary">E</span>MINEM
            </h3>
            <p className="text-muted-foreground text-sm">
              The official fan page for the Rap God himself. Keep up with Eminem's music, news, and more.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary text-sm transition">Home</Link></li>
              <li><Link href="/biography" className="text-muted-foreground hover:text-primary text-sm transition">Biography</Link></li>
              <li><Link href="/discography" className="text-muted-foreground hover:text-primary text-sm transition">Discography</Link></li>
              <li><Link href="/news" className="text-muted-foreground hover:text-primary text-sm transition">News</Link></li>
              <li><Link href="/gallery" className="text-muted-foreground hover:text-primary text-sm transition">Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider uppercase">Fan Resources</h4>
            <ul className="space-y-2">
              <li><a href="https://www.eminem.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary text-sm transition">Official Website</a></li>
              <li><a href="https://store.eminem.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary text-sm transition">Merchandise</a></li>
              <li><a href="https://www.youtube.com/user/EminemMusic" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary text-sm transition">Official Videos</a></li>
              <li><a href="https://www.shadyrecords.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary text-sm transition">Shady Records</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider uppercase">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://instagram.com/eminem" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com/eminem" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://youtube.com/eminem" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="https://facebook.com/eminem" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://open.spotify.com/artist/7dGJo4pcD2V6oG8kP0tJRR" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="Spotify">
                <Spotify size={20} />
              </a>
              <a href="https://music.apple.com/us/artist/eminem/111051" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition" aria-label="Apple Music">
                <AppleIcon size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Eminem Fan Page. This is an unofficial fan site.
          </p>
          <p className="text-xs text-muted-foreground mt-2 md:mt-0">
            Eminem is a trademark of Aftermath Entertainment/Interscope Records
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
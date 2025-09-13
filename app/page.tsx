"use client"

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Headphones } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion"; // Import motion

export default function Home() {
  // Define animation variants for the hero section
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg"
            alt="Eminem concert background"
            fill
            priority
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background" />
        </div>

        {/* Hero Content */}
        <motion.div
          className="container mx-auto px-4 z-10 mt-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-2xl space-y-6">
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
              variants={textVariants}
            >
              MARSHALL <span className="text-primary">MATHERS</span>
            </motion.h1>
            <motion.h2
              className="text-3xl md:text-5xl font-bold tracking-tight"
              variants={textVariants}
            >
              The Rap God
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground"
              variants={textVariants}
            >
              Explore the life, music, and legacy of one of hip-hop's most influential artists
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={textVariants} // Apply textVariants to buttons as well
            >
              <Button asChild size="lg">
                <Link href="/biography">
                  Explore Biography <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                <Link href="/discography">
                  View Discography <Headphones className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 1.5,
            ease: "easeInOut",
          }}
        >
          <div className="w-8 h-12 rounded-full border-2 border-primary flex items-center justify-center">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* Biography Preview */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              className="md:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="aspect-[3/4] relative rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://i.pinimg.com/736x/26/61/bd/2661bd5098d4c0ba47056aa3dd12c4dc.jpg"
                  alt="Eminem portrait"
                  fill
                  className="object-cover transition-all duration-500 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-background bg-primary rounded-lg" />
            </motion.div>
            <motion.div
              className="md:w-1/2 space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <div>
                <h2 className="text-sm font-medium tracking-wider uppercase text-muted-foreground">About the Artist</h2>
                <h3 className="text-3xl md:text-4xl font-bold mt-2">The Story of Slim Shady</h3>
              </div>
              <Separator className="bg-primary/30" />
              <p className="text-lg text-muted-foreground">
                From humble beginnings in Detroit to becoming one of the best-selling music artists of all time, Eminem's journey is one of perseverance, controversy, and undeniable talent.
              </p>
              <p className="text-muted-foreground">
                Born Marshall Bruce Mathers III, Eminem emerged from Detroit's hip-hop scene in the late 1990s, capturing worldwide attention with his alter ego Slim Shady and his unique lyrical ability that combines technical prowess with emotional depth.
              </p>
              <Button asChild variant="outline" className="group">
                <Link href="/biography">
                  Read Full Biography
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Albums */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-sm font-medium tracking-wider uppercase text-muted-foreground">Discography Highlights</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Iconic Albums</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the albums that defined generations and solidified Eminem's place in hip-hop history.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {featuredAlbums.map((album) => (
              <motion.div key={album.id} variants={cardVariants}>
                <Card className="group overflow-hidden border-none bg-card hover:shadow-lg transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={album.cover}
                      alt={album.title}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button size="icon" variant="ghost" className="rounded-full bg-white/20 backdrop-blur-sm">
                        <Play className="h-6 w-6 text-white" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <h4 className="font-bold text-xl group-hover:text-primary transition-colors">{album.title}</h4>
                      <p className="text-sm text-muted-foreground">{album.year}</p>
                      <Separator className="bg-primary/30" />
                      <p className="text-sm text-muted-foreground line-clamp-2">{album.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 text-center">
            <Button asChild size="lg">
              <Link href="/discography">
                View Complete Discography <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="space-y-2">
              <h2 className="text-sm font-medium tracking-wider uppercase text-muted-foreground">Stay Updated</h2>
              <h3 className="text-3xl md:text-4xl font-bold">Latest News</h3>
              <p className="text-lg text-muted-foreground max-w-xl">
                Keep up with the most recent news, releases, and events from Eminem's world.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-4 md:mt-0">
              <Link href="/news">
                View All News <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {latestNews.map((news) => (
              <motion.div key={news.id} variants={cardVariants}>
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <div className="aspect-video relative">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">{news.date}</p>
                    <h4 className="font-bold text-xl mb-3 line-clamp-2 hover:text-primary transition-colors">
                      <Link href={`/news/${news.id}`}>{news.title}</Link>
                    </h4>
                    <p className="text-muted-foreground line-clamp-3 mb-4">{news.excerpt}</p>
                    <Button asChild variant="ghost" className="p-0 h-auto font-medium text-primary hover:text-primary/80">
                      <Link href={`/news/${news.id}`}>
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
            alt="Concert background"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
        </div>

        <motion.div
          className="container mx-auto px-4 relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Join the Stan Army</h2>
            <p className="text-lg text-muted-foreground">
              Subscribe to our newsletter to get the latest updates on Eminem's music, tours, and exclusive content.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 mt-8 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to receive emails from us. You can unsubscribe at any time.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

// Sample data for featured albums (remains unchanged)
const featuredAlbums = [
  {
    id: 1,
    title: "The Slim Shady LP",
    year: "1999",
    cover: "https://i.pinimg.com/736x/88/a5/d8/88a5d8876af3a71a1f26be423377f81f.jpg",
    description: "Eminem's major-label debut that introduced the world to Slim Shady and earned him his first Grammy Award.",
  },
  {
    id: 2,
    title: "The Marshall Mathers LP",
    year: "2000",
    cover: "https://i.pinimg.com/736x/9e/1e/2e/9e1e2e051715699e1248e95a3943b9fa.jpg",
    description: "One of the fastest-selling albums in history, featuring iconic tracks like 'Stan' and 'The Real Slim Shady'.",
  },
  {
    id: 3,
    title: "The Eminem Show",
    year: "2002",
    cover: "https://i.pinimg.com/736x/e0/5c/6f/e05c6ffa20db79669640dc33b41ec193.jpg",
    description: "A more mature and personal album that showcased Eminem's growth as an artist and as a person.",
  },
];

// Sample data for latest news (remains unchanged)
const latestNews = [
  {
    id: 1,
    title: "Eminem Announces New Album 'The Death of Slim Shady'",
    date: "June 10, 2024",
    image: "https://i.pinimg.com/736x/4d/ee/89/4dee89f1045b83143fe1def1d8090572.jpg",
    excerpt: "After months of speculation, Eminem has officially announced his new album 'The Death of Slim Shady' set to release next month.",
  },
  {
    id: 2,
    title: "25th Anniversary of 'The Slim Shady LP' - Special Edition Release",
    date: "May 28, 2024",
    image: "https://i.pinimg.com/736x/bf/2f/2d/bf2f2dc6cf8a5d3c7b9895a0109cbf56.jpg",
    excerpt: "To celebrate the 25th anniversary of his breakthrough album, Eminem is releasing a special edition of 'The Slim Shady LP' with unreleased tracks.",
  },
  {
    id: 3,
    title: "Eminem to Headline Lollapalooza 2024",
    date: "April 15, 2024",
    image: "https://i.pinimg.com/736x/fc/b7/ad/fcb7adab63fa8f56b2be1a3dbda750a4.jpg",
    excerpt: "Festival organizers have announced Eminem as one of the headliners for this year's Lollapalooza, marking his return to the festival circuit.",
  },
];
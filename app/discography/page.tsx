// components/discography-client.tsx
"use client"; // This directive marks this component as a client component

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion"; // Import motion

// Sample data for studio albums (moved here or passed as props)
const studioAlbums = [
  {
    id: 1,
    title: "Infinite",
    year: "1996",
    cover: "https://i.pinimg.com/736x/89/d4/d3/89d4d398f4ed065ea838d08ff74fa014.jpg",
    labels: ["Web Records"],
    description: "Eminem's debut studio album, released independently before his mainstream success.",
    notableTracks: ["Infinite", "Tonight", "Backstabber"],
  },
  {
    id: 2,
    title: "The Slim Shady LP",
    year: "1999",
    cover: "https://i.pinimg.com/736x/88/a5/d8/88a5d8876af3a71a1f26be423377f81f.jpg",
    labels: ["Aftermath", "Interscope"],
    description: "Eminem's major-label debut that introduced his alter ego Slim Shady to the world.",
    notableTracks: ["My Name Is", "Guilty Conscience", "Role Model"],
  },
  {
    id: 3,
    title: "The Marshall Mathers LP",
    year: "2000",
    cover: "https://i.pinimg.com/736x/9e/1e/2e/9e1e2e051715699e1248e95a3943b9fa.jpg",
    labels: ["Aftermath", "Interscope"],
    description: "One of the fastest-selling hip hop albums in the United States.",
    notableTracks: ["Stan", "The Real Slim Shady", "The Way I Am"],
  },
  {
    id: 4,
    title: "The Eminem Show",
    year: "2002",
    cover: "https://i.pinimg.com/736x/e0/5c/6f/e05c6ffa20db79669640dc33b41ec193.jpg",
    labels: ["Aftermath", "Interscope", "Shady"],
    description: "Eminem's third major-label album that explored themes of his newfound fame.",
    notableTracks: ["Without Me", "Cleaning Out My Closet", "Sing for the Moment"],
  },
];

// Album Card Component (remains the same, but now it's inside a client component)
function AlbumCard({ album }: any) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div variants={cardVariants}>
      <Card className="overflow-hidden group transition-all duration-300 hover:shadow-lg">
        <div className="aspect-square relative">
          <Image
            src={album.cover}
            alt={album.title}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="rounded-full bg-white/20 backdrop-blur-sm p-3">
              <Play className="h-8 w-8 text-white" />
            </div>
          </div>
          {album.isCertified && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-primary text-primary-foreground">Certified {album.certification}</Badge>
            </div>
          )}
        </div>
        <CardContent className="p-6">
          <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{album.title}</h3>
          <p className="text-sm text-muted-foreground mb-2">{album.year}</p>
          <Separator className="my-3 bg-primary/30" />
          <div className="flex flex-wrap gap-2 mb-3">
            {album.labels.map((label: any, index: any) => (
              <Badge key={index} variant="outline">{label}</Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{album.description}</p>
          <p className="text-sm font-medium">Notable tracks:</p>
          <p className="text-sm text-muted-foreground">{album.notableTracks.join(", ")}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}


export default function DiscographyClient() {
  // Define animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const milestoneItem = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg"
            alt="Eminem concert"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        </div>

        <motion.div
          className="container mx-auto px-4 z-10 relative"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <div className="max-w-3xl space-y-6">
            <motion.h1
              className="text-4xl md:text-6xl font-bold tracking-tight"
              variants={fadeIn}
            >
              The Discography
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground"
              variants={fadeIn}
            >
              Explore Eminem's complete music catalog, from his underground beginnings to his chart-topping hits.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="studio" className="w-full">
            <div className="mb-8 border-b">
              <TabsList className="w-full justify-start h-auto p-0 bg-transparent">
                <TabsTrigger value="studio" className="py-3 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Albums
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Studio Albums */}
            <TabsContent value="studio" className="mt-6">
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer} // stagger the album cards
              >
                {studioAlbums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Career Milestones</h2>
            <p className="text-muted-foreground text-lg mt-2">Significant achievements throughout Eminem's musical journey</p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div variants={milestoneItem} className="bg-background p-6 rounded-lg shadow-sm text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">15</h3>
              <p className="text-muted-foreground">Grammy Awards</p>
            </motion.div>

            <motion.div variants={milestoneItem} className="bg-background p-6 rounded-lg shadow-sm text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">220+</h3>
              <p className="text-muted-foreground">Million Records Sold</p>
            </motion.div>

            <motion.div variants={milestoneItem} className="bg-background p-6 rounded-lg shadow-sm text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">10</h3>
              <p className="text-muted-foreground">No. 1 Albums on Billboard</p>
            </motion.div>

            <motion.div variants={milestoneItem} className="bg-background p-6 rounded-lg shadow-sm text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">1</h3>
              <p className="text-muted-foreground">Academy Award</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Top Tracks */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mt-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn}
          >
            <a
              href="https://open.spotify.com/artist/7dGJo4pcD2V6oG8kP0tJRR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              View full discography on Spotify
              <ExternalLink className="h-4 w-4 ml-1" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
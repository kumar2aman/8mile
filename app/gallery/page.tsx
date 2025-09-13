// components/gallery-client.tsx
"use client"; // This directive marks this component as a client component

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion"; // Import motion for animations

// Sample data for performance images
const performanceImages = [
  {
    id: 1,
    url: "https://i.pinimg.com/736x/ae/38/b5/ae38b561ba80180b75126b80423f0c0d.jpg",
    caption: "Eminem at Coachella",
    year: "2018",
    location: "Indio, California",
    tags: ["Live", "Festival", "Coachella"]
  },
  {
    id: 2,
    url: "https://i.pinimg.com/736x/17/d0/af/17d0af5e269c9c14b157748c0d4de416.jpg",
    caption: "The Monster Tour with Rihanna",
    year: "2014",
    location: "Rose Bowl, Pasadena",
    tags: ["Concert", "Tour", "Collaboration"]
  },
  {
    id: 3,
    url: "https://i.pinimg.com/736x/a1/58/79/a15879cc9633d39b650fb73f978364c1.jpg",
    caption: "Grammy Awards Performance",
    year: "2020",
    location: "Los Angeles, CA",
    tags: ["Awards Show", "Grammy", "Surprise Performance"]
  },

];

// Sample data for video highlights
const videoHighlights = [
  {
    id: 1,
    title: "Lose Yourself - 8 Mile Movie Performance",
    year: "2002",
    thumbnail: "https://i.pinimg.com/736x/f0/1a/15/f01a15cb0c80110de7562afbaf770fb0.jpg",
  },

  {
    id: 3,
    title: "Rap God - Official Music Video",
    year: "2013",
    thumbnail: "https://i.pinimg.com/736x/76/7b/6d/767b6d790e807c46169e02e25d74e035.jpg",
  },
  {
    id: 4,
    title: "Stan (feat. Elton John) - Grammy Performance",
    year: "2001",
    thumbnail: "https://i.pinimg.com/736x/fe/0a/cf/fe0acf7debfc2615726d8a23a54a0d85.jpg",
  },
  {
    id: 5,
    title: "Without Me - Official Music Video",
    year: "2002",
    thumbnail: "https://i.pinimg.com/736x/0b/58/de/0b58de8d51eefedec2d2c179ce7be6aa.jpg",
  },
  {
    id: 6,
    title: "Godzilla (feat. Juice WRLD) - Official Music Video",
    year: "2020",
    thumbnail: "https://i.pinimg.com/736x/8b/02/f9/8b02f935e649f1ba51c7ba38f9b130a8.jpg",
  },
];

// Gallery Card Component
function GalleryCard({ image }: any) {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={cardVariants}
      className="group relative overflow-hidden rounded-lg"
    >
      <div className="aspect-square relative">
        <Image
          src={image.url}
          alt={image.caption}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white font-medium">{image.caption}</p>
            <p className="text-white/70 text-sm">{image.year}</p>
            {image.location && (
              <p className="text-white/70 text-sm">{image.location}</p>
            )}
            <div className="flex flex-wrap gap-2 mt-2">
              {image.tags && image.tags.map((tag: any, index: any) => (
                <Badge key={index} variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function GalleryClient() {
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

  const videoCardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
            alt="Concert crowd"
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
              Gallery
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground"
              variants={fadeIn}
            >
              A visual journey through Eminem's career, performances, and iconic moments.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Gallery Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="performances" className="w-full">
            <div className="mb-8 border-b">
              <TabsList className="w-full justify-start h-auto p-0 bg-transparent">
                <TabsTrigger value="performances" className="py-3 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                  Performances
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Performances Tab */}
            <TabsContent value="performances" className="mt-6">
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
              >
                {performanceImages.map((image) => (
                  <GalleryCard key={image.id} image={image} />
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Video Highlights */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold">Video Highlights</h2>
            <p className="text-muted-foreground text-lg mt-2">Iconic performances and music videos from throughout Eminem's career</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {videoHighlights.map((video) => (
              <motion.div key={video.id} variants={videoCardVariants}>
                <Card className="overflow-hidden">
                  <div className="aspect-video relative">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* Using a div for the play icon to avoid potential Link issues,
                          or wrap it in an actual Link if it navigates to video */}
                      <div className="w-0 h-0 border-y-8 border-y-transparent border-l-14 border-l-white translate-x-1" />
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.year}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
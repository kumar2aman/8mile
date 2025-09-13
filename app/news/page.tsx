// components/news-client.tsx
"use client"; // This directive marks this component as a client component

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion"; // Import motion

// Sample data for news articles (moved here or passed as props)
const newsArticles = [
  {
    id: 1,
    title: "Eminem Announces New Album 'The Death of Slim Shady' with Cryptic Teaser",
    date: "June 10, 2024",
    image: "https://i.pinimg.com/736x/4d/ee/89/4dee89f1045b83143fe1def1d8090572.jpg",
    excerpt: "After months of speculation, Eminem has officially announced his new album 'The Death of Slim Shady' with a cryptic teaser trailer. The announcement came through his social media channels, featuring a mock crime scene investigation that hints at the potential end of his alter ego, Slim Shady. Fans are speculating whether this means Eminem is retiring the character that launched his career over 25 years ago.",
  },
  {
    id: 2,
    title: "25th Anniversary of 'The Slim Shady LP' - Special Edition Release and Documentary",
    date: "May 28, 2024",
    image: "https://i.pinimg.com/736x/bf/2f/2d/bf2f2dc6cf8a5d3c7b9895a0109cbf56.jpg",
    excerpt: "To celebrate the 25th anniversary of his breakthrough album, Eminem is releasing a special edition of 'The Slim Shady LP' featuring previously unreleased tracks, demos, and remixes. Accompanying the release is a documentary titled 'Slim Shady: The Birth of an Icon' featuring interviews with Dr. Dre, Jimmy Iovine, and other key figures from that era of Eminem's career. The documentary will explore how the album changed hip-hop and launched Eminem into superstardom.",
  },
  {
    id: 3,
    title: "Eminem to Headline Lollapalooza 2024 in Rare Festival Appearance",
    date: "April 15, 2024",
    image: "https://i.pinimg.com/736x/fc/b7/ad/fcb7adab63fa8f56b2be1a3dbda750a4.jpg",
    excerpt: "Festival organizers have announced Eminem as one of the headliners for this year's Lollapalooza, marking his return to the festival circuit after a long hiatus. The performance is expected to feature material from his rumored upcoming album as well as classics from throughout his career. This rare festival appearance has already caused a surge in ticket sales, with organizers reporting the fastest sell-out in the event's history.",
  },
];

// Sample data for recent posts
const recentPosts = [
  {
    id: 6,
    title: "Eminem and Snoop Dogg Announce Joint Tour for 2025",
    date: "June 5, 2024",
    image: "https://images.pexels.com/photos/2531728/pexels-photo-2531728.jpeg",
  },
  {
    id: 7,
    title: "Hailie Jade Launches Podcast Featuring Surprise Appearance from Dad Eminem",
    date: "May 21, 2024",
    image: "https://images.pexels.com/photos/5273612/pexels-photo-5273612.jpeg",
  },
  {
    id: 8,
    title: "Eminem's 'The Real Slim Shady' Enters Spotify's Billions Club",
    date: "May 12, 2024",
    image: "https://images.pexels.com/photos/3944104/pexels-photo-3944104.jpeg",
  },
  {
    id: 9,
    title: "New Eminem Documentary Set to Release on Netflix This Fall",
    date: "April 30, 2024",
    image: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
  },
];

// Sample data for categories
const categories = [
  { id: 1, name: "Album Releases", slug: "album-releases", count: 12 },
  { id: 2, name: "Concerts & Tours", slug: "concerts-tours", count: 8 },
  { id: 3, name: "Interviews", slug: "interviews", count: 15 },
  { id: 4, name: "Awards & Achievements", slug: "awards-achievements", count: 10 },
  { id: 5, name: "Collaborations", slug: "collaborations", count: 7 },
  { id: 6, name: "Personal Life", slug: "personal-life", count: 5 },
];

// Sample data for archives
const archives = [
  { id: 1, period: "June 2024", slug: "2024-06", count: 5 },
  { id: 2, period: "May 2024", slug: "2024-05", count: 8 },
  { id: 3, period: "April 2024", slug: "2024-04", count: 6 },
  { id: 4, period: "March 2024", slug: "2024-03", count: 4 },
  { id: 5, period: "February 2024", slug: "2024-02", count: 7 },
  { id: 6, period: "January 2024", slug: "2024-01", count: 3 },
];

export default function NewsClient() {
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

  const cardSlideIn = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const sidebarCardSlideIn = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/2240771/pexels-photo-2240771.jpeg"
            alt="News background"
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
              Latest News
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground"
              variants={fadeIn}
            >
              Stay updated with the latest news, announcements, and events from Eminem's world.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* News Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main News Articles */}
            <motion.div
              className="lg:col-span-2 space-y-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {newsArticles.map((article) => (
                <motion.div key={article.id} variants={cardSlideIn}>
                  <Card className="overflow-hidden border-none shadow-md">
                    <div className="aspect-video relative">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-8">
                      <p className="text-sm text-muted-foreground mb-3">{article.date}</p>
                      <h2 className="text-2xl font-bold mb-4 hover:text-primary transition-colors">
                        <Link href={`/news/${article.id}`}>{article.title}</Link>
                      </h2>
                      <Separator className="my-4 bg-primary/30" />
                      <p className="text-muted-foreground mb-6">{article.excerpt}</p>
                      <Link
                        href={`/news/${article.id}`}
                        className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors"
                      >
                        Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {/* Recent Posts */}
              <motion.div variants={sidebarCardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Recent Posts</h3>
                    <Separator className="bg-primary/30" />

                    <div className="space-y-6">
                      {recentPosts.map((post) => (
                        <div key={post.id} className="flex gap-4 group">
                          <div className="w-20 h-20 relative flex-shrink-0">
                            <Image
                              src={post.image}
                              alt={post.title}
                              fill
                              className="object-cover rounded-md"
                            />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">{post.date}</p>
                            <h4 className="font-medium group-hover:text-primary transition-colors">
                              <Link href={`/news/${post.id}`}>{post.title}</Link>
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Categories */}
              <motion.div variants={sidebarCardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Categories</h3>
                    <Separator className="bg-primary/30" />

                    <div className="space-y-2">
                      {categories.map((category) => (
                        <div key={category.id} className="flex justify-between items-center py-2 border-b border-border">
                          <Link
                            href={`/news/category/${category.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {category.name}
                          </Link>
                          <span className="text-sm text-muted-foreground">{category.count}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Archive */}
              <motion.div variants={sidebarCardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Archive</h3>
                    <Separator className="bg-primary/30" />

                    <div className="space-y-2">
                      {archives.map((archive) => (
                        <div key={archive.id} className="flex justify-between items-center py-2 border-b border-border">
                          <Link
                            href={`/news/archive/${archive.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {archive.period}
                          </Link>
                          <span className="text-sm text-muted-foreground">{archive.count}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Newsletter */}
              <motion.div variants={sidebarCardSlideIn}>
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Newsletter</h3>
                    <p className="text-muted-foreground">Subscribe to get the latest news directly to your inbox.</p>

                    <form className="space-y-4">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                      >
                        Subscribe
                      </button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
// components/biography-client.tsx
"use client"; // This directive marks this component as a client component

import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion"; // Import motion

// Timeline events data (moved here or passed as props from server component)
const timelineEvents = [
  {
    year: "1972",
    title: "Birth",
    description: "Marshall Bruce Mathers III is born on October 17 in St. Joseph, Missouri."
  },
  {
    year: "1996",
    title: "First Album: Infinite",
    description: "Releases his first independent album which fails commercially but showcases his technical rapping abilities."
  },
  {
    year: "1997",
    title: "The Slim Shady EP",
    description: "Creates his alter ego Slim Shady and releases the EP that catches Dr. Dre's attention."
  },
  {
    year: "1999",
    title: "The Slim Shady LP",
    description: "Major-label debut under Aftermath/Interscope. Wins Grammy for Best Rap Album."
  },
  {
    year: "2000",
    title: "The Marshall Mathers LP",
    description: "Breaks records as the fastest-selling hip-hop album of all time and introduces the iconic song 'Stan'."
  },
  {
    year: "2002",
    title: "The Eminem Show & 8 Mile",
    description: "Releases his third major album and stars in the semi-autobiographical film '8 Mile'."
  },
  {
    year: "2003",
    title: "Oscar Win",
    description: "'Lose Yourself' becomes the first rap song to win an Academy Award for Best Original Song."
  },
  {
    year: "2004-2008",
    title: "Hiatus and Struggles",
    description: "Releases 'Encore' followed by a period of drug addiction and near-fatal overdose in 2007."
  },
  {
    year: "2009-2010",
    title: "Comeback",
    description: "Returns with 'Relapse' and 'Recovery', documenting his battle with addiction and path to sobriety."
  },
  {
    year: "2013-2020",
    title: "Continued Innovation",
    description: "Releases multiple albums including 'The Marshall Mathers LP 2', 'Revival', 'Kamikaze', and 'Music To Be Murdered By'."
  },
  {
    year: "2022",
    title: "Rock Hall of Fame",
    description: "Inducted into the Rock and Roll Hall of Fame in his first year of eligibility."
  },
  {
    year: "2024", // Updated based on current date
    title: "The Death of Slim Shady",
    description: "Announces new album potentially ending the Slim Shady era."
  }
];


export default function BiographyClient() {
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

  const timelineItem = {
    hidden: { opacity: 0, x: -100 }, // For left-aligned items
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    hiddenRight: { opacity: 0, x: 100 }, // For right-aligned items
    visibleRight: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://i.pinimg.com/736x/4e/61/80/4e61801ecc8553bb9bb8f3f5975ea036.jpg"
            alt="Eminem portrait"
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
              The Biography
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground"
              variants={fadeIn}
            >
              From 8 Mile to worldwide fame, the story of Marshall Mathers is one of resilience,
              raw talent, and cultural impact that changed hip-hop forever.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* Main Biography Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <motion.div
              className="lg:col-span-1 space-y-8 order-2 lg:order-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              {/* Quick Facts */}
              <motion.div variants={cardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Quick Facts</h3>
                    <Separator className="bg-primary/30" />

                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Birth Name</p>
                        <p>Marshall Bruce Mathers III</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Born</p>
                        <p>October 17, 1972</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Birthplace</p>
                        <p>St. Joseph, Missouri, USA</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Alter Egos</p>
                        <p>Slim Shady, B-Rabbit</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Label</p>
                        <p>Aftermath, Shady Records, Interscope</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Grammy Awards</p>
                        <p>15</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Academy Awards</p>
                        <p>1 (Best Original Song - "Lose Yourself")</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Achievements */}
              <motion.div variants={cardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Achievements</h3>
                    <Separator className="bg-primary/30" />

                    <div className="flex flex-wrap gap-2">
                      <Badge>15 Grammy Awards</Badge>
                      <Badge>Academy Award Winner</Badge>
                      <Badge>220+ Million Records Sold</Badge>
                      <Badge>Billboard Artist of the Decade</Badge>
                      <Badge>Rock and Roll Hall of Fame</Badge>
                      <Badge>11 #1 Albums</Badge>
                      <Badge>5 Diamond Certified Singles</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Related Artists */}
              <motion.div variants={cardSlideIn}>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold">Associated Artists</h3>
                    <Separator className="bg-primary/30" />

                    <div className="space-y-3">
                      <p>Dr. Dre</p>
                      <p>50 Cent</p>
                      <p>D12</p>
                      <p>Royce Da 5'9"</p>
                      <p>Snoop Dogg</p>
                      <p>Rihanna</p>
                      <p>Skylar Grey</p>
                      <p>Juice WRLD</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12 order-1 lg:order-2">
              {[
                {
                  title: "Early Life",
                  image: "https://i.pinimg.com/736x/3e/a8/8e/3ea88ecdc9d9becddf209c8241882142.jpg",
                  paragraphs: [
                    "Marshall Bruce Mathers III was born on October 17, 1972, in St. Joseph, Missouri. His life began with struggle—abandoned by his father as an infant, Eminem and his mother Debbie moved frequently between Missouri and Detroit, Michigan, rarely settling in one place for more than a year or two.",
                    "Growing up in predominantly Black neighborhoods in Detroit, young Marshall was often targeted as an outsider. The constant bullying and difficult home life would later fuel much of his lyrical content. As a child, he found escape in comic books and television, developing an interest in storytelling that would eventually translate to his music.",
                    "Marshall dropped out of Lincoln High School at 17 after failing the ninth grade three times. Despite his academic struggles, he showed a remarkable aptitude for language, constantly studying dictionaries and developing the vocabulary that would later distinguish his rap style."
                  ]
                },
                {
                  title: "The Birth of Slim Shady",
                  image: "https://images.pexels.com/photos/534283/pexels-photo-534283.jpeg",
                  paragraphs: [
                    "Eminem began rapping at the age of 14, adopting the stage name \"M&M\" (a play on his initials), which later evolved into \"Eminem.\" In his early days, he participated in underground rap battles across Detroit, gradually building a reputation for his rapid-fire delivery and razor-sharp lyrics.",
                    "In 1996, Eminem released his first independent album, \"Infinite.\" While the album didn't achieve commercial success, it showcased his technical rapping abilities. However, critics suggested he sounded too similar to other artists like Nas and AZ.",
                    "It was during this period of personal hardship—struggling to provide for his daughter Hailie, dealing with his troubled relationship with Kim, and battling substance abuse—that Eminem created his alter ego, Slim Shady. This persona allowed him to express his darkest thoughts and employ the shocking, violent, and controversial lyrical content that would become his trademark.",
                    "The release of \"The Slim Shady EP\" in 1997 caught the attention of Dr. Dre, co-founder of Aftermath Entertainment. Dre was so impressed by Eminem's demo that he immediately called him in for a collaboration, marking the beginning of one of hip-hop's most successful partnerships."
                  ]
                },
                {
                  title: "Rise to Fame",
                  image: "https://images.pexels.com/photos/144429/pexels-photo-144429.jpeg",
                  paragraphs: [
                    "With Dr. Dre's guidance, Eminem released \"The Slim Shady LP\" in February 1999. The album was an instant commercial and critical success, going triple platinum and winning a Grammy Award for Best Rap Album. Singles like \"My Name Is\" introduced Eminem's humorous and controversial style to a mainstream audience.",
                    "His follow-up album, \"The Marshall Mathers LP\" (2000), further cemented his status in the music industry. It sold 1.76 million copies in its first week, setting a record for the fastest-selling hip-hop album of all time. The album featured hits like \"The Real Slim Shady\" and the deeply personal \"Stan,\" which is now considered one of the greatest hip-hop songs ever recorded.",
                    "\"The Eminem Show\" (2002) continued his streak of success, exploring themes of fame, family, and the pressures of celebrity. This period also saw Eminem branch into acting with the semi-autobiographical film \"8 Mile\" (2002), which was both a commercial and critical success. The film's lead single, \"Lose Yourself,\" became the first rap song to win an Academy Award for Best Original Song."
                  ]
                },
                {
                  title: "Personal Struggles and Recovery",
                  image: "https://images.pexels.com/photos/5483071/pexels-photo-5483071.jpeg",
                  paragraphs: [
                    "Eminem's rise to fame was accompanied by personal turmoil. His troubled relationship with his ex-wife Kim, battles with prescription drug addiction, and complex relationship with his mother were all publicly documented and explored in his music.",
                    "After the release of \"Encore\" (2004) and a greatest hits compilation in 2005, Eminem's output slowed. He fell into a severe prescription drug addiction, consuming up to 20 pills a day at his lowest point. In December 2007, he overdosed on methadone and nearly died, later revealing he was two hours from death.",
                    "This near-death experience became a turning point. Eminem checked himself into rehabilitation in early 2008 and has maintained sobriety since April 20, 2008. His comeback album, \"Relapse\" (2009), dealt heavily with his addiction and recovery. The follow-up, \"Recovery\" (2010), marked a new chapter in his career and became the best-selling album of 2010 worldwide."
                  ]
                },
                {
                  title: "Legacy and Influence",
                  image: "https://images.pexels.com/photos/164693/pexels-photo-164693.jpeg",
                  paragraphs: [
                    "Eminem's impact on hip-hop and popular culture is immeasurable. He broke barriers as one of the most successful white artists in a predominantly Black genre, while consistently acknowledging hip-hop's Black origins and his position as a guest in the culture.",
                    "His technical abilities—complex rhyme schemes, rapid-fire delivery, and masterful storytelling—have influenced countless artists. As a wordsmith, Eminem is renowned for his clever wordplay, use of multiple entendres, and expansive vocabulary.",
                    "Beyond music, Eminem founded Shady Records in 1999 with his manager Paul Rosenberg, helping launch the careers of artists like 50 Cent, D12, and Obie Trice. His semi-autobiographical film \"8 Mile\" brought hip-hop culture to mainstream cinema in an authentic way.",
                    "Despite being in the industry for over two decades, Eminem continues to innovate and challenge himself. Albums like \"The Marshall Mathers LP 2\" (2013), \"Revival\" (2017), \"Kamikaze\" (2018), \"Music To Be Murdered By\" (2020), and his rumored upcoming \"The Death of Slim Shady\" (2024) demonstrate his ongoing relevance and evolution as an artist.",
                    "Beyond his commercial success—over 220 million records sold worldwide, 15 Grammy Awards, and an Academy Award—Eminem's greatest achievement may be his resilience. From poverty and addiction to becoming one of the most respected voices in music, his story remains an inspiration to fans worldwide."
                  ]
                },
              ].map((section, index) => (
                <motion.div
                  key={index}
                  className="space-y-6"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeIn}
                >
                  <h2 className="text-3xl font-bold">{section.title}</h2>
                  <div className="relative h-72 rounded-lg overflow-hidden">
                    <Image
                      src={section.image}
                      alt={section.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-lg leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Career Timeline</h2>
            <p className="text-muted-foreground text-lg mt-2">Key moments in Eminem's journey through hip-hop</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-border" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                  initial={index % 2 === 0 ? "hidden" : "hiddenRight"}
                  whileInView={index % 2 === 0 ? "visible" : "visibleRight"}
                  viewport={{ once: true, amount: 0.5 }}
                  variants={timelineItem}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary" />

                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-background p-6 rounded-lg shadow-md">
                      <p className="text-primary font-semibold">{event.year}</p>
                      <h3 className="text-xl font-bold mt-1">{event.title}</h3>
                      <p className="text-muted-foreground mt-2">{event.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
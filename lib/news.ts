export type NewsCategory = "admissions" | "event" | "sports" | "notice" | "achievement";

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  /** date chip */
  day: string;
  month: string;
  image: { src: string; alt: string } | null;
};

export type SchoolEvent = {
  id: string;
  title: string;
  day: string;
  month: string;
  time: string;
  place: string;
  category: NewsCategory;
};

/** Tag dot / badge colours per category (design tokens). */
export const categoryColor: Record<NewsCategory, string> = {
  admissions: "var(--color-magenta)",
  event: "var(--color-sky)",
  sports: "var(--color-green)",
  notice: "var(--color-saffron-deep)",
  achievement: "var(--color-green)",
};

export const categoryLabel: Record<NewsCategory, string> = {
  admissions: "Admissions",
  event: "Event",
  sports: "Sports",
  notice: "Notice",
  achievement: "Achievement",
};

/**
 * News from the school (source: efapublicschool.com → News & Updates).
 * Swap for a CMS/DB later — the components only consume this module.
 */
const news: NewsItem[] = [
  {
    id: "n1",
    slug: "admissions-open",
    title: "Admissions are open",
    excerpt: "Limited seats per section — enquire early to reserve your child's place.",
    category: "admissions",
    day: "01",
    month: "Now",
    image: { src: "/images/event-fair.jpg", alt: "Admissions desk at E.F.A. Public School" },
  },
  {
    id: "n2",
    slug: "national-science-olympiad",
    title: "National Science Olympiad",
    excerpt: "EFA students make their mark at the National Science Olympiad — proud coverage in the local press.",
    category: "achievement",
    day: "22",
    month: "Dec",
    image: { src: "/images/newspaper-olympiad.jpg", alt: "Newspaper coverage of EFA student's Science Olympiad achievement" },
  },
  {
    id: "n3",
    slug: "efa-kabaddi-champions",
    title: "Congratulations EFA Kabaddi Team",
    excerpt: "Our kabaddi team brought home the championship — celebrated across the district press.",
    category: "sports",
    day: "14",
    month: "Nov",
    image: { src: "/images/newspaper-kabaddi.jpg", alt: "Newspaper coverage of the EFA kabaddi team's championship win" },
  },
  {
    id: "n4",
    slug: "childrens-day",
    title: "Children's Day",
    excerpt: "Songs, performances and celebrations for our youngest stars across every class.",
    category: "event",
    day: "14",
    month: "Nov",
    image: { src: "/images/singing-duo.jpg", alt: "EFA students performing a song on Children's Day" },
  },
  {
    id: "n5",
    slug: "online-classes",
    title: "Online Classes",
    excerpt: "Virtual classrooms keep learning going — live lessons, assignments and PTMs online.",
    category: "notice",
    day: "01",
    month: "Jul",
    image: { src: "/images/online-class.jpg", alt: "EFA students attending an online class" },
  },
];

/** Events (source: efapublicschool.com → Our Events). */
const events: SchoolEvent[] = [
  { id: "e1", title: "Independence Day Celebration", day: "15", month: "Aug", time: "7:00 AM", place: "School Grounds", category: "event" },
  { id: "e2", title: "Teachers Day Celebration", day: "05", month: "Sep", time: "9:00 AM", place: "Assembly Area", category: "event" },
  { id: "e3", title: "Children's Day Programme", day: "14", month: "Nov", time: "9:00 AM", place: "School Halls", category: "notice" },
];

export async function getLatestNews(count = 3): Promise<NewsItem[]> {
  return news.slice(0, count);
}

export async function getAllNews(): Promise<NewsItem[]> {
  return news;
}

export async function getUpcomingEvents(): Promise<SchoolEvent[]> {
  return events;
}

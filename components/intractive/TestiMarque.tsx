import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";

const reviews = [
  {
    name: "Ibrahim",
    username: "@ibrahim",
    rating: 5,
    title: "Best Sunscreen",
    body: "This sunscreen is the best. Very lightweight and no whitening at all.",
    date: "2025-08-09",
    location: "United Arab Emirates",
    verifiedPurchase: true,
    helpfulVotes: 1,
    img: "https://avatar.vercel.sh/ibrahim",
  },
  {
    name: "Mohammed Sadique",
    username: "@mohammedsadique",
    rating: 5,
    title: "Great product for a good price",
    body: "The product is very lightweight and absorbs well into the skin. Feels cool and soothing. Great product for a good price, especially in hot and humid weather.",
    date: "2025-08-09",
    location: "United Arab Emirates",
    verifiedPurchase: true,
    helpfulVotes: 1,
    img: "https://avatar.vercel.sh/mohammedsadique",
  },
  {
    name: "Amazon Customer",
    username: "@amazoncustomer",
    rating: 5,
    title: "Loving It So Far!",
    body: "I am just starting this product. It’s really nice! The texture feels so good. I love it.",
    date: "2025-08-10",
    location: "United Arab Emirates",
    verifiedPurchase: true,
    helpfulVotes: 1,
    img: "https://avatar.vercel.sh/amazoncustomer",
  },
  {
    name: "Irshad Bin Khalid",
    username: "@irshadbinkhalid",
    rating: 5,
    title: "Perfect for daily use…",
    body: "This sunscreen truly lives up to its branding. It’s very light on the skin, smooth in texture and completely fragrance-free. Perfect for daily use without feeling greasy or heavy. Highly recommend…",
    date: "2025-08-06",
    location: "United Arab Emirates",
    verifiedPurchase: true,
    helpfulVotes: 2,
    img: "https://avatar.vercel.sh/irshadbinkhalid",
  },
  {
    name: "Sufail",
    username: "@sufail",
    rating: 5,
    title: "Nice",
    body: "Nice product",
    date: "2025-08-04",
    location: "United Arab Emirates",
    verifiedPurchase: true,
    helpfulVotes: 2,
    img: "https://avatar.vercel.sh/sufail",
  },
  {
    name: "Elizaveta",
    username: "@elizaveta",
    rating: 5,
    title: "Great product !",
    body: "I use it daily for sun protection in Dubai. Very nice smell and texture, recommend to try.",
    date: "2025-08-06",
    location: "United Arab Emirates",
    verifiedPurchase: false,
    helpfulVotes: 2,
    img: "https://avatar.vercel.sh/elizaveta",
  },
  {
    name: "Shabeer Jamal",
    username: "@shabeerjamal",
    rating: 5,
    title: "Very effective in summer season 👍 Recommended product",
    body: "Nice product, very effective in summer season, recommended",
    date: "2025-08-05",
    location: "United Arab Emirates",
    verifiedPurchase: false,
    helpfulVotes: 2,
    img: "https://avatar.vercel.sh/shabeerjamal",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);
type ReviewCardProps = {
  name: string;
  username: string;
  title: string;
  body: string;
  date: string;
  location: string;
  rating: number;
};

const ReviewCard = ({
  name,
  username,
  title,
  body,
  date,
  location,
  rating,
}: ReviewCardProps) => {
  const initial = name.charAt(0).toUpperCase();

  return (
    <figure
      className={cn(
        "relative h-full w-72 rounded-xl border p-4",
        "border-gray-200 bg-white hover:bg-gray-50",
        "dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 aspect-square relative flex items-center justify-center rounded-full text-sm font-bold text-white"
          style={{
            background: `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`,
          }}
        >
          {initial}
        </div>
        <div className="flex flex-col">
          <figcaption className="text-sm font-semibold text-gray-900 dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {username} · {location}
          </p>
        </div>
      </div>

      <h3 className="mt-2 text-sm font-semibold text-gray-800 dark:text-white">
        {title}
      </h3>

      <blockquote className="mt-1 text-sm text-gray-700 dark:text-gray-200">
        {body}
      </blockquote>

      <div className="flex items-center mt-3">
        <div className=" text-yellow-500 text-sm">
          {"★".repeat(rating)}
          {"☆".repeat(5 - rating)}
        </div>
        <p className=" text-[10px] text-gray-400 dark:text-gray-500">
          {new Date(date).toLocaleDateString()}
        </p>
      </div>
    </figure>
  );
};

export function TestiMarque() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}

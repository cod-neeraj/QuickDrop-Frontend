import React from "react";
import type { FC, ReactNode } from "react";
import { Star, ThumbsUp, ThumbsDown } from "lucide-react";

// --- Utility UI Components ---

interface BasicProps {
  children: ReactNode;
  className?: string;
}

const Card: FC<BasicProps> = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader: FC<BasicProps> = ({ children, className = "" }) => (
  <div className={`p-4 border-b border-gray-100 ${className}`}>{children}</div>
);

const CardContent: FC<BasicProps> = ({ children, className = "" }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
}

const Button: FC<ButtonProps> = ({
  children,
  variant = "default",
  size = "md",
  className = "",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all focus:outline-none";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
    ghost: "text-gray-500 hover:text-gray-900 hover:bg-gray-100",
  };
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface AvatarProps {
  src?: string;
  alt: string;
  fallback?: string;
}

const Avatar: FC<AvatarProps> = ({ src, alt, fallback }) => (
  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
    {src ? (
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    ) : (
      <span className="text-gray-500 font-medium">{fallback}</span>
    )}
  </div>
);

// --- Main Component ---

const CustomerReviews: FC = () => {
  const reviews = [
    {
      id: 1,
      author: "Sarah M.",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "2 days ago",
      title: "Exceptional sound quality!",
      content:
        "These headphones exceeded my expectations. The noise cancellation is incredible, and the battery life is exactly as advertised. Perfect for long flights and daily commutes.",
      helpful: 24,
      notHelpful: 2,
      verified: true,
    },
    {
      id: 2,
      author: "Mike D.",
      avatar: "/placeholder.svg",
      rating: 4,
      date: "1 week ago",
      title: "Great value for money",
      content:
        "Really impressed with the build quality and comfort. Only minor issue is they can get a bit warm during extended use, but overall fantastic headphones.",
      helpful: 18,
      notHelpful: 1,
      verified: true,
    },
    {
      id: 3,
      author: "Jessica L.",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "2 weeks ago",
      title: "Perfect for work from home",
      content:
        "The microphone quality is excellent for video calls. Colleagues always comment on how clear my voice sounds. The ANC helps me focus in noisy environments.",
      helpful: 31,
      notHelpful: 0,
      verified: true,
    },
  ];

  const ratingDistribution = [
    { stars: 5, count: 1847, percentage: 65 },
    { stars: 4, count: 623, percentage: 22 },
    { stars: 3, count: 285, percentage: 10 },
    { stars: 2, count: 57, percentage: 2 },
    { stars: 1, count: 35, percentage: 1 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>

      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-900">4.5</span>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-500">Based on 2,847 reviews</p>
            </div>

            <div className="space-y-2 flex-1 max-w-xs ml-8">
              {ratingDistribution.map((rating) => (
                <div key={rating.stars} className="flex items-center gap-2 text-sm">
                  <span className="w-8 text-gray-500">{rating.stars}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all duration-300"
                      style={{ width: `${rating.percentage}%` }}
                    />
                  </div>
                  <span className="w-12 text-gray-500 text-right">{rating.count}</span>
                </div>
              ))}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Avatar src={review.avatar} alt={review.author} fallback={review.author[0]} />

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">{review.author}</span>
                        {review.verified && (
                          <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{review.content}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm">
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      Helpful ({review.helpful})
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ThumbsDown className="w-4 h-4 mr-1" />
                      Not helpful ({review.notHelpful})
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Reviews
        </Button>
      </div>
    </div>
  );
};

export default CustomerReviews;

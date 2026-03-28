import React from "react";

const CustomerReviews = () => {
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

  const renderStars = (count:any) => {
    return "★".repeat(count) + "☆".repeat(5 - count);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Customer Reviews</h2>

      {/* Rating Summary */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          marginTop: "16px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "24px", fontWeight: "bold" }}>4.5</span>
              <span>{renderStars(4)}</span>
            </div>
            <p style={{ color: "#666" }}>Based on 2,847 reviews</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {ratingDistribution.map((r) => (
              <div
                key={r.stars}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                }}
              >
                <span style={{ width: "24px" }}>{r.stars}★</span>
                <div
                  style={{
                    flex: 1,
                    height: "8px",
                    background: "#eee",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${r.percentage}%`,
                      height: "100%",
                      background: "#f5b800",
                    }}
                  ></div>
                </div>
                <span style={{ width: "40px", textAlign: "right" }}>{r.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Individual Reviews */}
      <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "16px" }}>
              <img
                src={review.avatar}
                alt={review.author}
                style={{ width: "48px", height: "48px", borderRadius: "50%" }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <span style={{ fontWeight: "bold" }}>{review.author}</span>{" "}
                    {review.verified && (
                      <span
                        style={{
                          fontSize: "12px",
                          background: "#ddd",
                          padding: "2px 6px",
                          borderRadius: "4px",
                          marginLeft: "4px",
                        }}
                      >
                        Verified
                      </span>
                    )}
                    <div style={{ fontSize: "14px", color: "#666" }}>
                      {renderStars(review.rating)} - {review.date}
                    </div>
                  </div>
                </div>
                <h4 style={{ fontWeight: "bold", margin: "8px 0" }}>{review.title}</h4>
                <p style={{ color: "#666" }}>{review.content}</p>
                <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
                  <button>
                    👍 Helpful ({review.helpful})
                  </button>
                  <button>
                    👎 Not helpful ({review.notHelpful})
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "16px" }}>
        <button style={{ padding: "8px 16px" }}>Load More Reviews</button>
      </div>
    </div>
  );
};

export default CustomerReviews;

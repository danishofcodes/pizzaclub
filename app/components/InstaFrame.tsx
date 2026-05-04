interface InstagramCardProps {
  username?: string;
  avatarUrl?: string;
  imageUrl?: string;
  likes?: number;
  caption?: string;
  timeAgo?: string;
}

export default function InstagramCard({
  username = "username",
  avatarUrl,
  imageUrl,
  likes = 128,
  caption = "your caption goes here ✨",
  timeAgo = "2 hours ago",
}: InstagramCardProps) {
  return (
    <div
      style={{
        width: 340,
        background: "#fff",
        borderRadius: 12,
        border: "0.5px solid #e0e0e0",
        overflow: "hidden",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Gradient ring avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              padding: 2,
              background:
                "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                border: "2px solid #fff",
                overflow: "hidden",
                background: "#f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={username}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#aaa">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              )}
            </div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>
            {username}
          </span>
        </div>

        {/* Three dots */}
        <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: "#111",
                display: "block",
              }}
            />
          ))}
        </div>
      </div>

      {/* Post image */}
      <div
        style={{
          width: "100%",
          aspectRatio: "1 / 1",
          background: "#f0f0f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Post"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="#ccc">
            <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z" />
          </svg>
        )}
      </div>

      {/* Action icons */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px 14px 8px",
          gap: 14,
        }}
      >
        {/* Heart */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ed4956">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>

        {/* Comment */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>

        {/* Send / Share */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>

        {/* Carousel dots */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 5,
          }}
        >
          {/* <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#3897f0", display: "block" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c4c4c4", display: "block" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c4c4c4", display: "block" }} />
        </div> */}
        </div>

        {/* Bookmark */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </div>

      {/* Likes & caption */}
      <div style={{ padding: "0 14px 14px" }}>
        {/* <p style={{ fontSize: 13, fontWeight: 600, color: "#111", margin: "0 0 4px" }}>
          {likes.toLocaleString()} likes
        </p> */}
        {/* <p style={{ fontSize: 13, color: "#111", margin: "0 0 4px" }}>
          <span style={{ fontWeight: 600 }}>{username}</span> {caption}
        </p>
        <p style={{ fontSize: 12, color: "#8e8e8e", margin: 0 }}>{timeAgo}</p> */}
      </div>
    </div>
  );
}
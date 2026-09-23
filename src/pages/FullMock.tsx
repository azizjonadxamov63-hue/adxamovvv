const FullMock = () => {
  return (
    <div className="w-full" style={{ height: "100vh" }}>
      <iframe
        src="/full-mock-1.html"
        title="IELTS Full Mock — Listening, Reading & Writing"
        className="w-full h-full border-0"
        style={{ minHeight: "100vh" }}
        allow="autoplay"
      />
    </div>
  );
};

export default FullMock;

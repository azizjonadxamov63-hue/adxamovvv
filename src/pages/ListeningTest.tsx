const ListeningTest = () => {
  return (
    <div className="w-full" style={{ height: "100vh" }}>
      <iframe
        src="/listening-test.html"
        title="IELTS Listening Test"
        className="w-full h-full border-0"
        style={{ minHeight: "100vh" }}
        allow="autoplay"
      />
    </div>
  );
};

export default ListeningTest;

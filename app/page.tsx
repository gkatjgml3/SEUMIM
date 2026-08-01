export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <section style={{ textAlign: "center", maxWidth: 420 }}>
        <p style={{ color: "#6f7d69", fontSize: 13, letterSpacing: "0.12em" }}>SEUMIM · 스밈</p>
        <h1 style={{ margin: "12px 0", fontSize: 32 }}>프로젝트 준비 완료</h1>
        <p style={{ color: "#62645f", lineHeight: 1.7 }}>
          Figma 화면을 가져오면 그 디자인을 기준으로 구현을 시작합니다.
        </p>
      </section>
    </main>
  );
}

import RailPreviewSection from "@/components/RailPreviewSection";
export const metadata = { title: "Preview", robots: { index: false, follow: false } };
export default function Preview() {
  return (
    <main style={{ background: '#fff', minHeight: '100vh', paddingTop: '10rem' }}>
      <RailPreviewSection />
    </main>
  );
}

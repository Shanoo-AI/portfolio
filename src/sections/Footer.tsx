export default function Footer() {
  return (
    <footer
      className="w-full px-[5vw] py-10"
      style={{ borderTop: '1px solid rgba(124, 252, 160, 0.08)' }}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-[12px] text-[#6B6B78]">
          © 2025 Muhammad Soban Bashir. All rights reserved.
        </p>
        <p className="font-body text-[12px] text-[#6B6B78]">
          Designed with particles & passion
        </p>
      </div>
    </footer>
  );
}

export default function PromoStrip() {
  return (
    <div className="hidden desktop:block bg-[#4a4f56] text-white">
      <div className="mx-auto flex h-[50px] max-w-[1400px] items-center justify-center px-6 lg:px-8">
        <div className="text-center text-[14px] font-medium">
          🌿 E10 Spring Sale: 0% APR for 18 months & Free Gift Up to $3,299.
          <a className="ml-2 font-bold underline cursor-pointer">
            Shop Now &gt;&gt;
          </a>
        </div>
      </div>
    </div>
  );
}
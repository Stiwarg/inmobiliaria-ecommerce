import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

interface HeroTextProps {
  title: string;
  subtitle: unknown;
}

export const HeroText = ({ title, subtitle }: HeroTextProps) => {
  return (
    <>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-4">
        {title}
      </h1>
      {subtitle && (
        <div className="font-family-body text-lg sm:text-xl max-w-3xl mx-auto mb-8 text-white/90">
          <BlocksRenderer content={subtitle as any} />
        </div>
      )}
    </>
  );
};

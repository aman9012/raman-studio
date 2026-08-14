import Eyebrow from "../typography/Eyebrow";
import Heading from "../typography/Heading";
import Text from "../typography/Text";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl"
      }
    >
      {eyebrow && (
        <Eyebrow>
          {eyebrow}
        </Eyebrow>
      )}

      <Heading
        as="h2"
        className="mt-4"
      >
        {title}
      </Heading>

      {description && (
        <Text className="mt-6">
          {description}
        </Text>
      )}
    </div>
  );
}
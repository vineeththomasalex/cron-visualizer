interface HumanReadableProps {
  description: string;
  isValid: boolean;
}

export default function HumanReadable({ description, isValid }: HumanReadableProps) {
  if (!isValid) return null;

  return (
    <div className="human-readable">
      <h3>📝 Plain English</h3>
      <div className="description-box">
        {description}
      </div>
    </div>
  );
}

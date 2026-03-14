export interface JsonBlockProps {
  data: unknown;
}

export function JsonBlock({ data }: JsonBlockProps) {
  const json = JSON.stringify(data, null, 2);

  return (
    <pre className="overflow-x-auto bg-gray-900 text-green-400 text-xs font-mono p-4 rounded-md leading-relaxed whitespace-pre">
      {json}
    </pre>
  );
}

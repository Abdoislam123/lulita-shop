type Props = { label: string; title: string; text?: string };

export default function PageHeader({ label, title, text }: Props) {
  return (
    <section className="bg-brand/50">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center md:px-8 md:py-16">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-600">
          {label}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
          {title}
        </h1>
        {text && (
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">{text}</p>
        )}
      </div>
    </section>
  );
}
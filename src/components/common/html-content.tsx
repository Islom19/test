export default function HtmlContent({ content }: { content?: string }) {
  return (
    <div className="prose prose-lg max-w-none text-gray-700 html_content">
      <div
        // className="text-base md:text-lg "
        dangerouslySetInnerHTML={{
          __html: content || ' ',
        }}
      />
    </div>
  );
}

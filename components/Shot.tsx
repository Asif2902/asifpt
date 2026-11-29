export function Shot({
  src,
  alt,
  url,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  url: string;
  caption?: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="shot">
      <div className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <img src={src} alt={alt} width={width} height={height} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

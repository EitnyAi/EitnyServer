/** The Eitny "e": a solid left half and a lighter right half, in the colour of the text around it. */
export function EitnyMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="110 116 420 408" aria-hidden="true" focusable="false">
      <path d="M302.5 136A184 184 0 1 0 354 500A122.5 122.5 0 0 1 302.5 400Z" fill="currentColor" />
      <path
        d="M303 136A184 184 0 0 1 504 319.2V343.8L303 341.8A121.6 121.6 0 0 0 303 136Z"
        fill="currentColor"
        opacity="0.72"
      />
    </svg>
  )
}

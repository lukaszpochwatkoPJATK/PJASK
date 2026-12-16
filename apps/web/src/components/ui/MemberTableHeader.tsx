const heading = 'text-caption-medium tracking-wide text-text-secondary uppercase'

export function MemberTableHeader() {
  return (
    <div className='flex w-full items-center gap-4 border-b border-border-default py-2 pl-14'>
      <span className={`flex-1 ${heading}`}>Osoba</span>
      <span className={`w-50 ${heading}`}>Postęp</span>
      <span className={`w-35 ${heading}`}>Status</span>
      <span className={`w-30.5 text-right ${heading}`}>Akcja</span>
    </div>
  )
}

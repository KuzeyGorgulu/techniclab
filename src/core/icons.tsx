const paths: Record<string, string> = {
  differential: 'M2 9v6m2-7v8m0-4h5m11 0h-5m5-4v8m2-7v6 M9 8l3-2 3 2v8l-3 2-3-2z M12 18v3 M8 12l4-2 4 2-4 2z',
  engine: 'M3 9h3l2-3h7l2 3h2v8h-3l-2 2H8l-3-3H3z M8 3h7m-3.5 0v3 M1 11v4m18-4h3v5h-3 M9 10l2 5 2-5',
  steering:
    'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 11q10-5 20 0 M2 12q9 1 9 10 M22 12q-9 1-9 10 M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  suspension: 'M8 5h8M12 5V2m0 20v-3m-4 0h8 M7 8l10-2M7 11l10-2M7 14l10-2M7 17l10-2 M12 18V7',
  drivetrain:
    'M2 7v10m3-9v8m14-8v8m3-9v10 M5 12h3m11 0h-3 M8 10h2v4H8zm6 0h2v4h-2z M10 11h4m0 2h-4M12 4v5m-2-5h4',
  wing: 'M2 7l17-3 3 1v3L6 11 2 10zM9 11v6m7-8v6M6 19l14-3 M4 5v6m15-7v5',
  chassis: 'M4 5l6-3 10 5v12l-6 3-10-5z M4 5l10 5 6-3m-6 3v12 M4 11l10 5 6-3M9 8v6',
}
export function Icon({ id }: { id: string }) {
  return (
    <svg
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d={paths[id] ?? paths.chassis} />
    </svg>
  )
}
